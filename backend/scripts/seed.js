// Seeds example reviews for local development so the Reviews section can be designed with
// content in it. They are stored with `sample: true`, shown with a "Sample" tag, and the API
// never returns them in production. Running this again replaces the old samples.
import { createStore } from "../src/store.js";

if (process.env.NODE_ENV === "production") {
  console.error("Refusing to seed sample reviews in production. Real reviews only.");
  process.exit(1);
}

const SAMPLES = [
  {
    name: "Sample reviewer",
    role: "Agency owner",
    rating: 5,
    quote: "Example review: the GoHighLevel marketplace app was delivered on time, with clear updates throughout.",
  },
  {
    name: "Sample reviewer",
    role: "Startup founder",
    rating: 5,
    quote: "Example review: our MERN dashboard went from rough idea to deployed product, and the code was easy for our team to pick up.",
  },
  {
    name: "Sample reviewer",
    role: "Marketing lead",
    rating: 4,
    quote: "Example review: the automation workflows removed most of our manual follow-ups in GHL.",
  },
  {
    name: "Sample reviewer",
    role: "E-commerce store owner",
    rating: 5,
    quote: "Example review: the Shopify theme changes were fast, careful and exactly what we asked for.",
  },
];

const store = await createStore();
await store.replaceSamples(SAMPLES);
console.log(`Seeded ${SAMPLES.length} sample reviews into ${store.kind} storage.`);
await store.close();
