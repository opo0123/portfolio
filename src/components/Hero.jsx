import "../styles/Hero.css";
function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-background">
          <p className="name">LEE AYEONG</p>

          <div className="maintxt">
            <h1>PORTFOLIO</h1>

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
    </>
  );
}
export default Hero;
