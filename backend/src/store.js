import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import { Review } from "./models/Review.js";

const LIST_LIMIT = 50;

// Every store returns reviews in the same plain shape, whatever the backing storage.
const toReview = (r) => ({
  id: String(r.id ?? r._id),
  name: r.name,
  role: r.role ?? null,
  quote: r.quote,
  rating: r.rating,
  sample: Boolean(r.sample),
  createdAt: new Date(r.createdAt).toISOString(),
});

async function createMongoStore(uri) {
  await mongoose.connect(uri);
  return {
    kind: "mongodb",
    async list({ includeSamples }) {
      const filter = includeSamples ? {} : { sample: { $ne: true } };
      const docs = await Review.find(filter).sort({ createdAt: -1 }).limit(LIST_LIMIT).lean();
      return docs.map(toReview);
    },
    async create(input) {
      const doc = await Review.create({ ...input, sample: false });
      return toReview(doc.toObject());
    },
    async replaceSamples(samples) {
      await Review.deleteMany({ sample: true });
      await Review.insertMany(samples.map((s) => ({ ...s, sample: true })));
    },
    close: () => mongoose.disconnect(),
  };
}

// Local development only: Render's disk is wiped on every deploy and restart, so a JSON file
// cannot hold real reviews in production.
async function createJsonStore(file) {
  await mkdir(path.dirname(file), { recursive: true });

  const read = async () => {
    try {
      return JSON.parse(await readFile(file, "utf8"));
    } catch (err) {
      if (err.code === "ENOENT") return [];
      throw err;
    }
  };

  // Writes are queued so two submissions at once can't overwrite each other, and each write goes
  // to a temp file first so a crash mid-write never leaves half a JSON file behind.
  let queue = Promise.resolve();
  const update = (fn) => {
    const run = queue.then(async () => {
      const next = fn(await read());
      const tmp = `${file}.tmp`;
      await writeFile(tmp, JSON.stringify(next, null, 2));
      await rename(tmp, file);
      return next;
    });
    queue = run.catch(() => {});
    return run;
  };

  return {
    kind: "json",
    async list({ includeSamples }) {
      const all = await read();
      return all
        .filter((r) => includeSamples || !r.sample)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, LIST_LIMIT)
        .map(toReview);
    },
    async create(input) {
      const review = { id: randomUUID(), ...input, sample: false, createdAt: new Date().toISOString() };
      await update((all) => [...all, review]);
      return toReview(review);
    },
    async replaceSamples(samples) {
      const now = Date.now();
      await update((all) => [
        ...all.filter((r) => !r.sample),
        ...samples.map((s, i) => ({
          id: randomUUID(),
          ...s,
          sample: true,
          createdAt: new Date(now - i * 86_400_000).toISOString(),
        })),
      ]);
    },
    close: async () => {},
  };
}

const DEFAULT_JSON_FILE = fileURLToPath(new URL("../data/reviews.json", import.meta.url));

export async function createStore() {
  if (process.env.MONGODB_URI) return createMongoStore(process.env.MONGODB_URI);
  if (process.env.NODE_ENV === "production") {
    throw new Error("MONGODB_URI is required in production: the JSON file store does not survive restarts on Render.");
  }
  return createJsonStore(process.env.REVIEWS_FILE || DEFAULT_JSON_FILE);
}
