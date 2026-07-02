import React, { useState } from "react";
import "../styles/CardCoverflow.css";

// ---- Sample card data (swap title/accent, and set your own image in the
// commented <img> tag inside each card below) ----
const CARDS = [
  {
    id: 1,
    img: "./images/card1.png",
    title: "이미지1",
  },
  {
    id: 2,
    img: "./images/card2.png",
    title: "이미지2",
  },
  {
    id: 3,
    img: "./images/card3.png",
    title: "이미지3",
  },
];

// how each card is styled based on its distance from the active (center) card
function getCardStyle(offset) {
  const abs = Math.abs(offset);

  // cards more than 2 away from center are fully hidden
  if (abs > 2) {
    return { opacity: 0, pointerEvents: "none" };
  }

  const translateX = offset * 128; // horizontal spacing between cards
  const scale = 1 - abs * 0.2; // center = 1, each step out shrinks
  const blur = abs * 2.5; // center = sharp, each step out blurs more
  const opacity = 1 - abs * 0.35;
  const zIndex = 10 - abs;

  return {
    transform: `translateX(${translateX}px) scale(${scale})`,
    filter: `blur(${blur}px)`,
    opacity,
    zIndex,
    pointerEvents: offset === 0 ? "auto" : "none",
  };
}

export default function CardCoverflow() {
  const [active, setActive] = useState(0);

  const goPrev = () => setActive((i) => Math.max(0, i - 1));
  const goNext = () => setActive((i) => Math.min(CARDS.length - 1, i + 1));
  return (
    <div className="cf-wrap">
      {/* Background Objects */}
      <div className="cf-bg">
        <div className="cf-glow cf-glow-br"></div>

        <div className="cf-star cf-star1"></div>
        <div className="cf-star cf-star2"></div>
        <div className="cf-star cf-star3"></div>
        <div className="cf-star cf-star4"></div>
        <div className="cf-star cf-star5"></div>

        <div className="cf-meteor cf-meteor1"></div>
        <div className="cf-meteor cf-meteor2"></div>

        <div className="cf-purple-glow"></div>
        <div className="cf-purple-planet"></div>

        <div className="cf-purple-star ps1"></div>
        <div className="cf-purple-star ps2"></div>
        <div className="cf-purple-star ps3"></div>

        <div className="cf-purple-meteor"></div>
      </div>

      <div className="inner">
        <div className="cf-header">
          <h1 className="cf-title">Cards</h1>
          <div className="cf-header-line" />
        </div>

        <div className="cf-stage">
          <button
            type="button"
            className="cf-nav cf-nav-prev"
            onClick={goPrev}
            disabled={active === 0}
            aria-label="이전 카드"
          >
            &#8249;
          </button>

          <div className="cf-track">
            {CARDS.map((card, i) => {
              const offset = i - active;

              return (
                <div
                  key={card.id}
                  className={
                    "cf-card" + (offset === 0 ? " cf-card-active" : "")
                  }
                  style={getCardStyle(offset)}
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    className="cf-card-img"
                  />
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="cf-nav cf-nav-next"
            onClick={goNext}
            disabled={active === CARDS.length - 1}
            aria-label="다음 카드"
          >
            &#8250;
          </button>
        </div>

        <div className="cf-dots">
          {CARDS.map((card, i) => (
            <button
              key={card.id}
              className={"cf-dot" + (i === active ? " cf-dot-active" : "")}
              onClick={() => setActive(i)}
              aria-label={`${i + 1}번 카드로 이동`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
