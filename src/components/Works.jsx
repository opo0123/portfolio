import worksData from "../data/worksData";
import "../styles/Works.css";
import WorkCard from "./WorkCard";

function Works() {
  return (
    <>
      <section id="uxui-works">
        <div className="inner">
          <h1>▶ UX/UI</h1>

          <div className="card-wrap">
            {worksData.map((item) => (
              <WorkCard
                key={item.id}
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
