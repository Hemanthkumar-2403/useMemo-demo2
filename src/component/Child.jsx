import React from "react";

const Child = React.memo(function Child({ config }) {
  console.log("Child rendered");
  return <h3>Theme: {config.theme}</h3>;
});

export default Child;
