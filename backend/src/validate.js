// Same limits as the review form (and the Mongoose schema), checked again here because the API
// is public and anyone can call it directly.
export function validateReview(body = {}) {
  const name = String(body.name ?? "").trim();
  const role = String(body.role ?? "").trim();
  const quote = String(body.quote ?? "").trim();
  const rating = Number(body.rating);

  if (!name || name.length > 80) return { error: "Add your name (up to 80 characters)." };
  if (role.length > 120) return { error: "Keep your role or company to 120 characters or fewer." };
  if (!quote || quote.length > 500) return { error: "Write your review (up to 500 characters)." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { error: "Choose a rating from 1 to 5 stars." };

  return { value: { name, role: role || null, quote, rating } };
}
