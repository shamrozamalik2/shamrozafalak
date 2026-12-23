import express from "express";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import { createStore } from "./src/store.js";
import { validateReview } from "./src/validate.js";

const PORT = Number(process.env.PORT) || 4000;
const isProduction = process.env.NODE_ENV === "production";
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173,http://localhost:5174")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const store = await createStore();
const app = express();

app.set("trust proxy", 1); // Render sits behind a proxy; needed for per-visitor rate limits
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "10kb" }));

// Opening the API's own address in a browser shows what it is instead of "Cannot GET /".
app.get("/", (req, res) =>
  res.json({
    service: "Portfolio reviews API",
    endpoints: ["GET /api/reviews", "POST /api/reviews", "GET /health"],
    website: "This is the API only. Run the site from frontend/my-portfolio with `npm run dev`.",
  })
);

app.get("/health", (req, res) => res.json({ ok: true, store: store.kind }));

app.get("/api/reviews", async (req, res, next) => {
  try {
    res.json(await store.list({ includeSamples: !isProduction }));
  } catch (err) {
    next(err);
  }
});

const submitLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many reviews from this connection. Try again in 15 minutes." },
});

app.post("/api/reviews", submitLimit, async (req, res, next) => {
  try {
    // Honeypot: the form has a hidden "website" field people never see. Bots fill it in;
    // answer as if it worked so they don't learn to skip it, but save nothing.
    if (req.body?.website) return res.status(201).json({ ok: true });

    const { value, error } = validateReview(req.body);
    if (error) return res.status(400).json({ error });

    res.status(201).json(await store.create(value));
  } catch (err) {
    next(err);
  }
});

// Express recognises an error handler by its four arguments, so `next` stays even though it's unused.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Reviews are unavailable right now. Try again in a few minutes." });
});

app.listen(PORT, () => {
  console.log(`Reviews API listening on :${PORT} (${store.kind} storage)`);
});
