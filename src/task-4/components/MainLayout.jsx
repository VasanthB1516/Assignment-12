import { useEffect } from "react";
import "../utils/polyfills";
import DebounceInput from "./DebounceInput";
import ThrottleScroll from "./ThrottleScroll";
import { User } from "../utils/User";

function MainLayout() {
  useEffect(() => {
    const numbers = [10, 20, 30];
    const multiplied = numbers.myMap((num) => num * 2);
    console.log(multiplied);

    const dev = new User("Sanjay");
    console.log(dev.greet());
  }, []);

  return (
    <div className="container">
      <DebounceInput />
      <ThrottleScroll />

      <div className="console-section">
        <h2>Part 3 & 4: Console Output</h2>
        <p>
          Check the browser console to see the custom myMap and User prototype
          logs.
        </p>
      </div>
    </div>
  );
}

export default MainLayout;
