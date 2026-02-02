import { useState } from "react";

export default function UseStateExample() {
  const [count, setCount] = useState<number>(0);

  const Increase = () => {
    setCount(count + 1); // V1 = ?
    setCount(count + 1); // V2 = ?
    console.log("Current count State:", count); // console log =
  };
  const Decrease = () => {
    setCount(count - 1); // V1 = ?
    // setCount(count - 1); // V2 = ?
    console.log("Current count State:", count); // console log =
  };

  return (
    <div>
      <p>Current Count: {count}</p>
      <button onClick={Increase}>Increase</button>
      <button onClick={Decrease}>Decrease</button>
    </div>
  );
}
