/**
 * Node.js Express server
 * - Spawns a long-lived python worker (worker.py)
 * - Sends prompts to the worker and returns worker's JSON replies
 *
 * Production-ready notes:
 * - Uses a single python worker process to avoid repeated expensive initialization.
 * - Exposes /api/chat POST { prompt } -> { id, response, sources }
 * - Logs requests (morgan), supports CORS, reads env from .env
 */

const express = require("express");
const { spawn } = require("child_process");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
const morgan = require("morgan");
const path = require("path");

dotenv.config();

const PORT = process.env.PORT || 3000;
const PYTHON_EXEC = process.env.PYTHON_EXEC || "python";
const WORKER_PATH = path.join(__dirname, "worker.py");

// spawn python worker
const worker = spawn(PYTHON_EXEC, [WORKER_PATH], {
  env: { ...process.env },
  stdio: ["pipe", "pipe", "pipe"]
});

worker.on("error", (err) => {
  console.error("Failed to start Python worker:", err);
  process.exit(1);
});

worker.stderr.on("data", (chunk) => {
  // forward python worker stderr to node console
  process.stderr.write(`[worker-stderr] ${chunk}`);
});

let pending = {}; // id -> {resolve, reject, timeout}
let nextId = 1;

// read worker stdout line-by-line and parse JSON messages
const readline = require("readline");
const rl = readline.createInterface({ input: worker.stdout });

rl.on("line", (line) => {
  line = line.trim();
  if (!line) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch (e) {
    console.error("Invalid JSON from worker:", line);
    return;
  }
  const id = msg.id;
  if (id && pending[id]) {
    clearTimeout(pending[id].timeout);
    pending[id].resolve(msg);
    delete pending[id];
  } else {
    console.warn("No pending request for worker response id", id);
  }
});

function askWorker(prompt, timeoutMs = 120000) {
  return new Promise((resolve, reject) => {
    const id = String(nextId++);
    const payload = { id, prompt };
    const json = JSON.stringify(payload);
    // store resolver
    const timeout = setTimeout(() => {
      if (pending[id]) {
        pending[id].reject(new Error("Timeout from Python worker"));
        delete pending[id];
      }
    }, timeoutMs);
    pending[id] = { resolve, reject, timeout };
    // send to worker (single-line JSON protocol)
    worker.stdin.write(json + "\n");
  });
}

// express
const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: "1mb" }));
app.use(morgan("tiny"));

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/api/chat", async (req, res) => {
  try {
    const prompt = req.body.prompt;
    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({ error: "prompt is required" });
    }
    // call python worker
    const reply = await askWorker(prompt);
    // reply will be a JSON object from python: { id, response, source_documents }
    res.json(reply);
  } catch (err) {
    console.error("Error in /api/chat:", err);
    res.status(500).json({ error: err.message || String(err) });
  }
});

// static serve frontend build if present
const FRONTEND_BUILD_PATH = path.join(__dirname, "..", "frontend", "dist");
app.use(express.static(FRONTEND_BUILD_PATH));
app.get("*", (req, res) => {
  res.sendFile(path.join(FRONTEND_BUILD_PATH, "index.html"));
});

const server = app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

// graceful shutdown
function shutdown() {
  console.log("Shutting down...");
  server.close();
  // kill python worker
  worker.kill("SIGTERM");
  process.exit(0);
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
