import React from "react";
import "../styles/Footer.css";

// Swap these with your own info
const PROFILE = {
  name: "이아영",
  role: "UI/UX 웹디자이너",
  intro: "사용자 경험과 구현을 함께 고민하는",
  email: "ayl6n5@gmail.com",
  phone: "010-2070-6722",
  src: "/images/character.png",
};

export default function Footer() {
  return (
    <footer className="ft-wrap">
      <div className="footer-bg">
        <div className="footer-ground"></div>

        <div className="footer-star star1"></div>
        <div className="footer-star star2"></div>
        <div className="footer-star star3"></div>
        <div className="footer-star star4"></div>
      </div>
      <div className="ft-card">
        {/* ---- Character image area — left as is, drop your art in here ----
            No width/height set on the <img> itself; sizing is fully
            controlled by .ft-portrait-img in the CSS so it always fills
            the portrait box. */}
        <div className="ft-portrait">
          <img
            src={PROFILE.src}
            alt={PROFILE.name}
            className="ft-portrait-img"
          />
        </div>

        <div className="ft-content">
          <div className="ft-divider">
            <span className="ft-diamond">&#9670;</span>
            <span className="ft-divider-line" />
            <span className="ft-diamond">&#9670;</span>
          </div>

          <p className="ft-intro">
            {PROFILE.intro}
            <br />
            UI/UX 웹디자이너 <strong>{PROFILE.name}</strong>입니다.
          </p>

          <ul className="ft-contact">
            <li>
              <svg viewBox="0 0 24 24" className="ft-icon" aria-hidden="true">
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  ry="2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M4 6.5L12 13L20 6.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{PROFILE.email}</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" className="ft-icon" aria-hidden="true">
                <path
                  d="M6.6 10.8c1.3 2.6 3.4 4.7 6 6l2-2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V19.5c0 .6-.4 1-1 1C10.6 20.5 3.5 13.4 3.5 4.9c0-.6.4-1 1-1H7.8c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.2 1l-2 2.3z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{PROFILE.phone}</span>
            </li>
          </ul>
        </div>

        {/* Decorative robot mascot, bottom-right corner */}
        {/* <svg viewBox="0 0 48 48" className="ft-mascot" aria-hidden="true">
          <rect
            x="10"
            y="16"
            width="28"
            height="22"
            rx="6"
            fill="#eef1fb"
            stroke="#5a6ac9"
            strokeWidth="2"
          />
          <rect
            x="17"
            y="6"
            width="14"
            height="12"
            rx="4"
            fill="#eef1fb"
            stroke="#5a6ac9"
            strokeWidth="2"
          />
          <circle cx="21.5" cy="12" r="1.6" fill="#5a6ac9" />
          <circle cx="26.5" cy="12" r="1.6" fill="#5a6ac9" />
          <circle cx="18.5" cy="26" r="2.2" fill="#5a6ac9" />
          <circle cx="29.5" cy="26" r="2.2" fill="#5a6ac9" />
          <path
            d="M18 32.5c1.6 1.4 5 1.5 7 .1"
            fill="none"
            stroke="#5a6ac9"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="24"
            y1="2"
            x2="24"
            y2="6"
            stroke="#5a6ac9"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="2" r="1.6" fill="#5a6ac9" />
          <path
            d="M40 30c-3.6 0-6.5 2.6-6.5 5.9 0 3 5.2 7.1 6.2 7.8.2.1.4.1.6 0 1-.7 6.2-4.8 6.2-7.8 0-3.3-2.9-5.9-6.5-5.9z"
            fill="#ff8fb1"
            stroke="#ff8fb1"
          />
        </svg> */}
      </div>

      <div className="ft-thanks">
        <span className="ft-thanks-line" />
        <span className="ft-thanks-text">THANK YOU</span>
        <span className="ft-thanks-line" />
      </div>
    </footer>
  );
}
