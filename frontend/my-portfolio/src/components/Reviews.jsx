import { useEffect, useState } from "react";
import { MessageSquarePlus, Star } from "lucide-react";
import Reveal from "./Reveal";
import ShareExperienceModal from "./ShareExperienceModal";
import { fetchReviews } from "../lib/reviewsApi";

const MASK_STYLE = {
  maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
  WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
};

function ReviewCard({ review }) {
  return (
    <figure className="review">
      <div className="flex items-center justify-between gap-3">
      <div className="flex gap-1" aria-label={`${review.rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={13} className={i < review.rating ? "fill-lime text-lime" : "text-hair-strong"} />
        ))}
      </div>
        {review.sample && <span className="review-tag">Sample</span>}
      </div>
      <blockquote className="text-[15px] leading-relaxed text-ink">“{review.quote}”</blockquote>
      <figcaption className="mt-auto pt-4 border-t border-hair">
        <span className="block font-display text-lg font-bold tracking-tight">{review.name}</span>
        {review.role && <span className="label">{review.role}</span>}
      </figcaption>
    </figure>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchReviews()
      .then((data) => {
        if (cancelled) return;
        setReviews(data);
        setStatus("ready");
      })
      .catch(() => !cancelled && setStatus("error"));
    return () => {
      cancelled = true;
    };
  }, []);

  // A new review appears straight away for the person who wrote it. The honeypot path returns
  // no id, so nothing is added for bots.
  const addReview = (review) => {
    if (review?.id) setReviews((prev) => [review, ...prev]);
  };

  const loopItems = reviews.length > 0 ? [...reviews, ...reviews] : [];

  return (
    <section id="reviews" className="section" aria-labelledby="reviews-h">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="eyebrow">Reviews</p>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="reviews-h" data-split className="h2 max-w-[18ch]">
              What clients say.
            </h2>
            <button type="button" onClick={() => setModalOpen(true)} className="btn">
              <MessageSquarePlus size={15} className="text-violet" /> Share your experience
            </button>
          </div>
        </Reveal>

        {status === "ready" && reviews.length === 0 && (
          <p className="text-ink-2 border-t border-hair pt-6">
            No reviews yet. Worked with me? Be the first to share how the project went.
          </p>
        )}
        {status === "error" && (
          <p className="text-ink-2 border-t border-hair pt-6">
            Reviews couldn't load right now. Refresh the page to try again.
          </p>
        )}
      </div>

      {reviews.length > 0 && (
        <div className="w-full overflow-hidden" style={MASK_STYLE}>
          <div className="marquee-track gap-5 pr-5">
            {loopItems.map((review, i) => (
              <ReviewCard key={`${review.id}-${i}`} review={review} />
            ))}
          </div>
        </div>
      )}

      <ShareExperienceModal open={modalOpen} onClose={() => setModalOpen(false)} onCreated={addReview} />
    </section>
  );
}
