// import "../styles/Hero.css";
// function Hero() {
//   return (
//     <>
//       <section className="hero">
//         <div className="hero-background">
//           <p className="name">LEE AYEONG</p>

//           <div className="maintxt">
//             <h1>PORTFOLIO</h1>

//             <div className="job">
//               <p>[UX/UI Designer]</p>
//               <p>[Web Publisher]</p>
//             </div>
//           </div>

//           <p className="scroll">
//             SCROLL <i className="fa-solid fa-arrow-right"></i>
//           </p>
//         </div>
//       </section>
//     </>
//   );
// }
// export default Hero;
import "../styles/Hero.css";

function Hero() {
  const smallStars = Array.from({ length: 45 });
  const bigStars = Array.from({ length: 8 });

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="nebula"></div>

        <div className="space-objects">
          {smallStars.map((_, i) => (
            <span key={i} className={`small-star small-star${i + 1}`}></span>
          ))}

          {bigStars.map((_, i) => (
            <span key={i} className={`big-star big-star${i + 1}`}></span>
          ))}

<div className="planet planet1">
    <span className="ring-back"></span>

    <span className="planet-body"></span>

    <span className="ring-front"></span>
</div>
<div className="planet planet2">
    <span className="ring-back"></span>

    <span className="planet-body"></span>

    <span className="ring-front"></span>
</div>
<div className="planet planet3">
    <span className="ring-back"></span>

    <span className="planet-body"></span>

    <span className="ring-front"></span>
</div>

          <span className="meteor meteor1"></span>
          <span className="meteor meteor2"></span>
        </div>

        <p className="name">LEE AYEONG</p>

        <div className="maintxt">
          <h1>
            {"PORTFOLIO".split("").map((txt, i) => (
              <span key={i} style={{ animationDelay: `${i * 0.12}s` }}>
                {txt}
              </span>
            ))}
          </h1>

          <div className="job">
            <p>[UX/UI Designer]</p>
            <p>[Web Publisher]</p>
          </div>
        </div>

        <p className="scroll">
          SCROLL <i className="fa-solid fa-arrow-right"></i>
        </p>
      </div>
    </section>
  );
}

export default Hero;