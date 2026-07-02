// import "../styles/Header.css";
// function Header() {
//   return (
//     <>
//       <header className="header">
//         <div className="inner">
//           <nav>
//             <a href="#">PROFILE</a>
//             <a href="#">UX/UI</a>
//             <a href="#">DESIGN</a>
//             <a href="#">CONTACT</a>
//           </nav>
//         </div>
//       </header>
//     </>
//   );
// }
// export default Header;
import { useEffect, useState } from "react";
import "../styles/Header.css";

function Header() {
  const [isScroll, setIsScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={isScroll ? "header active" : "header"}>
      <nav>
        <a href="#profile">PROFILE</a>
        <a href="#uxui">UX/UI</a>
        <a href="#design">DESIGN</a>
        <a href="#contact">CONTACT</a>
      </nav>
    </header>
  );
}

export default Header;
