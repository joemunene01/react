import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      const isNearBottom = scrollTop + windowHeight >= docHeight - 100; // 100px buffer

      if (scrollTop > 400 && !isNearBottom) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // native smooth > custom animation
  };

  return (
    <button
      className={`scroll-to-top ${show ? "show" : ""}`}
      onClick={scrollToTop}
    >
      <i className="fas fa-angle-up"></i>
    </button>
  );
}