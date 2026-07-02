import { useEffect } from "react";
import "../styles/About.css";

function About() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "JQuery",
    "React",
    "Figma",
    "Photoshop",
    "Illustrator",
    "ChatGPT",
    "Claude",
    "Gemini",
    "Deevid",
  ];

  useEffect(() => {
    const fadeEls = document.querySelectorAll(".fade-up");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 },
    );

    fadeEls.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about">
      <div className="inner">
        <h1 className="fade-up delay-0">▶ PROFILE</h1>

        <div className="profile-wrap">
          <div className="profile-left fade-up delay-1">
            <img src="/images/character.png" alt="profile" />
            <p className="me">
              사용자 경험과 구현을 함께 고민하는 UI/UX 웹디자이너 이아영입니다.
            </p>

            <div className="contact-box">
              <h3>Contact</h3>
              <ul>
                <li>
                  <p>
                    <i className="fa-regular fa-envelope"></i>ayl6n5@gmail.com
                  </p>
                </li>
                <li>
                  <p>
                    <i className="fa-solid fa-mobile-screen-button"></i>
                    010-2070-6722
                  </p>
                </li>
              </ul>
            </div>
          </div>

          <div className="profile-right">
            <ProfileItem title="Education" delay="1">
              <p>
                영진전문대학교 반려동물학과 졸업<span>(2024.03~2026.02)</span>
              </p>
              <p>
                대입 검정고시 고졸 합격<span>(2023.08)</span>
              </p>
            </ProfileItem>

            <ProfileItem title="Experience" delay="2">
              <p>그린컴퓨터아트학원</p>
              <p>
                (디지털디자인) AI 도구 활용 사용자 중심 UI/UX 디자인 및
                프로토타이핑 (FIgma, ChatGPT)
                <span>(2026.03~2026.07)</span>
              </p>

              <p>강남 그린컴퓨터아카데미</p>
              <p>
                ChatGPT·Claude를 활용한 AI 웹 퍼블리싱 입문: HTML/CSS 실전 기초
                <span>(2026.03~2026.04)</span>
              </p>
            </ProfileItem>

            <ProfileItem title="Skills" delay="3">
              <div className="skill-list">
                {skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </ProfileItem>
          </div>
        </div>
        <div className="about-space">
          <span className="planet-sm"></span>
          <span className="moon"></span>

          <span className="cross cross1"></span>
          <span className="cross cross2"></span>
          <span className="cross cross3"></span>
          <span className="cross cross4"></span>

          <span className="meteor-about"></span>
        </div>
      </div>
    </section>
  );
}

function ProfileItem({ title, children, delay }) {
  return (
    <div className={`profile-item fade-up delay-${delay}`}>
      <h3>
        <i className="fa-regular fa-folder-open"></i> {title}
      </h3>
      <div className="profile-content">{children}</div>
    </div>
  );
}

export default About;
