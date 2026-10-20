// Talks to the reviews API in /backend. Locally, Vite proxies /api to it (see vite.config.js), so
// VITE_API_URL can stay empty; in production set it to the deployed API's URL.
const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export async function fetchReviews() {
  const res = await fetch(`${API_URL}/api/reviews`);
  if (!res.ok) throw new Error(`Couldn't load reviews (${res.status}).`);
  return res.json();
}

// Resolves with the saved review. Rejects with the API's own message (validation, rate limit)
// so the form can show the reader exactly what to fix.
export async function createReview(input) {
  let res;
  try {
    res = await fetch(`${API_URL}/api/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
  } catch {
    throw new Error("Your review couldn't be sent. Check your connection and try again.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Your review couldn't be saved. Try again in a few minutes.");
  return data;
}
