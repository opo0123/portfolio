import About from "./components/About";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Design from "./components/Design.jsx";
import Works from "./components/Works.jsx";
import CardCoverflow from "./components/CardCoverflow.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <>
      {/* 상단 */}
      <Header />
      {/* 비주얼 */}
      <Hero />
      {/* 소개 */}
      <About />
      {/* 작업 영역 */}
      <Works />
      {/* 작업 영역 */}
      <Design />
      {/* 카드뉴스 */}
      <CardCoverflow />
      {/* 하단 */}
      <Footer />
    </>
  );
}
export default App;
