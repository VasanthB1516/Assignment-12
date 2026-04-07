import { useState, useEffect } from "react";
import { throttle } from "../utils/helpers";

export default function ThrottleScroll() {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = throttle(() => {
      console.log(window.scrollY);
      setScrollPosition(window.scrollY);
    }, 1000);

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="scroll-section">
      <h2>Part 2: Throttle Scroll</h2>
      <p>Scroll down the page. Current Y position: {scrollPosition}px</p>
    </div>
  );
}
