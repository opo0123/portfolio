import { useEffect } from "react";
import worksData from "../data/worksData";
import "../styles/Works.css";
import WorkCard from "./WorkCard";

function Works() {
  useEffect(() => {
    const items = document.querySelectorAll(".slide-up");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      {
        threshold: 0.15,
      },
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="uxui-works">
        {/* Background Objects */}
        <div className="works-bg">
          <div className="planet"></div>

          <div className="star star1"></div>
          <div className="star star2"></div>
          <div className="star star3"></div>
          <div className="star star4"></div>

          <div className="radar"></div>

          <div className="meteor meteor1"></div>
          <div className="meteor meteor2"></div>

          <div className="glow glow1"></div>
          <div className="glow glow2"></div>

          {/* 오른쪽 아래 오브제 */}
          <div className="meteor meteor-br1"></div>
          <div className="meteor meteor-br2"></div>

          <div className="glow glow-br"></div>

          <div className="star star-br1"></div>
          <div className="star star-br2"></div>

          <div className="planet-small"></div>
        </div>

        <div className="inner">
          <h1 className="slide-up">▶ UX/UI</h1>

          <div className="card-wrap">
            {worksData.map((item, index) => (
              <WorkCard
                key={item.id}
                className="slide-up"
                delay={index * 0.15}
                title={item.title}
                image={item.image}
                category={item.category}
                desc={item.desc}
                period={item.period}
                a={item.a}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Works;
