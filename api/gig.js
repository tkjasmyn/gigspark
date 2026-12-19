// GigSpark Vercel serverless proxy.
// The Groq API key lives ONLY in Vercel environment variables
// (Project Settings -> Environment Variables -> GROQ_API_KEY).
// It is never sent to the browser and never appears in the page.

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_MODEL = "openai/gpt-oss-20b";
const MAX_SYSTEM_PROMPT_CHARS = 24000;
const MAX_USER_MESSAGE_CHARS = 4000;

// Best-effort in-memory rate limit. Serverless instances are ephemeral,
// so this is a speed bump against abuse, not a hard guarantee.
const RATE_LIMIT = 200; // requests
const RATE_WINDOW_MS = 10 * 60 * 1000; // per 10 minutes per IP
const hits = new Map();

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");
}

function rateLimited(ip) {
  const now = Date.now();
  const entry = hits.get(ip) || { count: 0, resetAt: now + RATE_WINDOW_MS };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + RATE_WINDOW_MS;
  }
  entry.count += 1;
  hits.set(ip, entry);
  return entry.count > RATE_LIMIT;
}

export default async function handler(req, res) {
  setCors(res);

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error:
        "Server is not configured yet. Add GROQ_API_KEY in Vercel Project Settings -> Environment Variables, then redeploy.",
    });
  }
  const model = process.env.GROQ_MODEL || DEFAULT_MODEL;

  const ip =
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "unknown";
  if (rateLimited(ip)) {
    return res
      .status(429)
      .json({
        error: "Too many requests. Please wait a few minutes and try again.",
      });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res
        .status(400)
        .json({ error: "Request body must be valid JSON." });
    }
  }

  const systemPrompt = body?.systemPrompt;
  const userMessage = body?.userMessage;

  if (
    typeof systemPrompt !== "string" ||
    !systemPrompt.startsWith("You are GigSpark") ||
    systemPrompt.length > MAX_SYSTEM_PROMPT_CHARS
  ) {
    return res.status(400).json({ error: "Invalid system prompt." });
  }
  if (
    typeof userMessage !== "string" ||
    userMessage.trim().length === 0 ||
    userMessage.length > MAX_USER_MESSAGE_CHARS
  ) {
    return res.status(400).json({ error: "Invalid user message." });
  }

  let upstream;
  try {
    upstream = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 2200,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
      }),
    });
  } catch {
    return res
      .status(502)
      .json({
        error: "Could not reach Groq from the server. Please try again.",
      });
  }

  const text = await upstream.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!upstream.ok) {
    const message =
      data?.error?.message || `Groq returned HTTP ${upstream.status}.`;
    return res.status(upstream.status).json({ error: message });
  }

  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || content.trim().length === 0) {
    return res
      .status(502)
      .json({ error: "Groq returned an unexpected response shape." });
  }

  return res.status(200).json({ content });
}
