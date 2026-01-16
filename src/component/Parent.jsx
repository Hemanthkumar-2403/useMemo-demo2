import React, { useState, useMemo } from "react";
import Child from "./Child";

function Parent() {
  const [count, setCount] = useState(0);

  const config = useMemo(function () {
    return {
      theme: "dark",
    };
  }, []); // 👈 object created ONCE

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={handleClick}>+</button>
      <Child config={config} />
    </>
  );
}

export default Parent;
