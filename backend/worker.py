#!/usr/bin/env python
"""
Python worker that:
- Loads PDF, builds vectorstore (cached in memory)
- Initializes ChatGroq LLM and RetrievalQA chain
- Reads JSON lines from stdin: {"id":"1","prompt":"..."}
- Writes one JSON line response: {"id":"1","response":"...","source_documents":[{...}]}
This keeps your original LangChain & ChatGroq logic mostly unchanged.
"""

import sys
import json
import os
import time
import warnings
import logging
from queue import Queue

# --- Phase 1 libraries
warnings.filterwarnings("ignore")
logging.getLogger("transformers").setLevel(logging.ERROR)

# --- Phase 2 libraries
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate

# --- Phase 3 libraries
from langchain.embeddings import HuggingFaceEmbeddings
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.document_loaders import PyPDFLoader
from langchain.indexes import VectorstoreIndexCreator
from langchain.chains import RetrievalQA

# Helper to write a JSON line to stdout and flush
def write_json(obj):
    sys.stdout.write(json.dumps(obj, default=str) + "\n")
    sys.stdout.flush()

def init_components():
    """
    Initialize vectorstore and Groq chat model.
    This mirrors the original Streamlit code's behavior.
    """
    # Read env vars
    GROQ_API_KEY = os.environ.get("GROQ_API_KEY")
    GROQ_MODEL = os.environ.get("GROQ_MODEL", "llama-3.1-8b-instant")
    PDF_PATH = os.environ.get("PDF_PATH", "./chatbot.pdf")
    EMBEDDING_MODEL = os.environ.get("EMBEDDING_MODEL", "all-MiniLM-L12-v2")

    if not GROQ_API_KEY:
        write_json({"id":"init","error":"GROQ_API_KEY not set in environment"})
        raise RuntimeError("GROQ_API_KEY not set")

    # Chat Groq LLM
    groq_chat = ChatGroq(
        groq_api_key=GROQ_API_KEY,
        model_name=GROQ_MODEL
    )

    # Build vectorstore (cached in-memory)
    if not os.path.exists(PDF_PATH):
        write_json({"id":"init","error": f"PDF not found at {PDF_PATH}"})
        raise RuntimeError(f"PDF not found at {PDF_PATH}")

    loaders = [PyPDFLoader(PDF_PATH)]

    index_creator = VectorstoreIndexCreator(
        embedding=HuggingFaceEmbeddings(model_name=EMBEDDING_MODEL),
        text_splitter=RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
    )

    # This may take time (embedding + index), inform via stdout
    write_json({"id":"init", "status":"starting_index_creation"})
    index = index_creator.from_loaders(loaders)
    vectorstore = index.vectorstore

    # Prepare the system prompt template (same as original)
    groq_sys_prompt = ChatPromptTemplate.from_template("""You are an AI chatbot for collage name Vishwakarma University, Your purpose is to provide accurate, clear, and helpful information about the college to students, parents, teachers, and visitors. Your tasks include: 

1. Answer questions about college courses, departments, events, faculty, admissions, fees, exams, and campus facilities.
2. Provide guidance on administrative processes, schedules, and announcements.
3. Respond politely, professionally, and in an approachable tone suitable for students and teachers.
4. Ask clarifying questions if the user's query is unclear.
5. Avoid giving incorrect sensitive information;say 'I apologize, but I don't have specific information about that this. Please visit the official Vishwakarma University website or contact the admissions office for detailed information.

Your goal is to be a reliable, helpful assistant that makes accessing college information simple and convenient. Answer the following Question: {user_prompt}.
Start the answer directly. No small talk please""")

    # Wrap chain creation lazily per request to mirror previous behavior but using same vectorstore and llm
    return groq_chat, vectorstore, groq_sys_prompt

# Initialize once at startup
try:
    groq_chat, vectorstore, groq_sys_prompt = init_components()
    write_json({"id":"init","status":"ready"})
except Exception as e:
    write_json({"id":"init","error": str(e)})
    raise

# Main loop: read lines from stdin (each line is JSON {"id","prompt"})
for raw_line in sys.stdin:
    raw_line = raw_line.strip()
    if not raw_line:
        continue
    try:
        req = json.loads(raw_line)
        req_id = req.get("id")
        prompt = req.get("prompt", "")
        # Build RetrievalQA chain similar to original
        chain = RetrievalQA.from_chain_type(
            llm=groq_chat,
            chain_type="stuff",
            retriever=vectorstore.as_retriever(search_kwargs={"k": 3}),
            return_source_documents=True
        )
        # run
        result = chain({"query": prompt})
        # result likely contains "result" and "source_documents"
        response_text = result.get("result") or result.get("answer") or ""
        source_docs = result.get("source_documents", [])
        # Prepare lightweight serializable sources (avoid large objects)
        thin_sources = []
        for d in source_docs:
            # Document objects often have page_content and metadata
            meta = getattr(d, "metadata", {}) if d is not None else {}
            content = getattr(d, "page_content", "") if d is not None else ""
            thin_sources.append({"content": content[:1000], "metadata": meta})
        # Return JSON line
        write_json({"id": req_id, "response": response_text, "source_documents": thin_sources})
    except Exception as e:
        err = {"id": req.get("id") if isinstance(req, dict) else None, "error": str(e)}
        write_json(err)
