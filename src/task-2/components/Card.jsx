import React from "react";
import "./Card.css";

/**
 * Card Component
 *
 * Props:
 *  - image       {string}  Image URL
 *  - badge       {string}  Top-left badge label  (optional)
 *  - category    {string}  Small category label
 *  - title       {string}  Card heading
 *  - description {string}  Body text
 *  - price       {string}  Price / CTA value
 *  - priceSub    {string}  Sub-label under price  (optional)
 *  - rating      {number}  Star rating 0–5        (optional)
 *  - btnLabel    {string}  Secondary button text  (optional, default "Learn more")
 *  - btnPrimary  {string}  Primary button text    (optional, default "Get started")
 *  - onBtnClick  {fn}      Secondary button click handler
 *  - onPrimaryClick {fn}   Primary button click handler
 *  - index       {number}  Stagger index for entry/float offset
 */
export default function Card({
  image,
  badge,
  category = "Collection",
  title = "Untitled",
  description = "",
  price,
  priceSub,
  rating,
  btnLabel = "Learn more",
  btnPrimary = "Get started",
  onBtnClick = () => {},
  onPrimaryClick = () => {},
  index = 0,
}) {
  /* Render ★ stars */
  const renderStars = (n) => {
    const full = Math.floor(n);
    const half = n - full >= 0.5;
    return (
      <span className="card__rating" aria-label={`Rating: ${n} out of 5`}>
        {Array.from({ length: 5 }, (_, i) => {
          if (i < full) return <span key={i}>★</span>;
          if (i === full && half)
            return (
              <span key={i} style={{ opacity: 0.5 }}>
                ★
              </span>
            );
          return (
            <span key={i} style={{ opacity: 0.2 }}>
              ★
            </span>
          );
        })}
        <span
          style={{
            fontSize: "11px",
            color: "var(--text-muted)",
            marginLeft: "2px",
          }}
        >
          {n}
        </span>
      </span>
    );
  };

  return (
    /* --index drives stagger delay in CSS */
    <article className="card" style={{ "--index": index }} aria-label={title}>
      {/* ── IMAGE ──────────────────────────────────── */}
      <div className="card__image-wrap">
        <img
          src={image}
          alt={title}
          className="card__image"
          loading="lazy"
          draggable={false}
        />
        <div className="card__image-fade" />
        {badge && <span className="card__badge">{badge}</span>}
      </div>

      {/* ── BODY ───────────────────────────────────── */}
      <div className="card__body">
        <div className="card__meta">
          <span className="card__category">{category}</span>
          {typeof rating === "number" && renderStars(rating)}
        </div>

        {/* ✅ REQ: Title */}
        <h2 className="card__title">{title}</h2>

        {description && <p className="card__desc">{description}</p>}

        <div className="card__divider" />

        <div className="card__footer">
          {price && (
            <div>
              <span className="card__price">{price}</span>
              {priceSub && <span className="card__price-sub">{priceSub}</span>}
            </div>
          )}

          {/* ✅ REQ: Buttons with hover animation */}
          <div
            style={{
              display: "flex",
              gap: "8px",
              marginLeft: price ? "0" : "auto",
            }}
          >
            {btnLabel && (
              <button className="card__btn" onClick={onBtnClick} type="button">
                {btnLabel}
              </button>
            )}
            <button
              className="card__btn card__btn--primary"
              onClick={onPrimaryClick}
              type="button"
            >
              {btnPrimary}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
