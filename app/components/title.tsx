import React from "react";
import { Link } from "react-router";

function Title() {
  return (
    <Link to={"/"} className="text-lg font-bold">
      Nzvimbo<span className="text-red-800 text-4xl">.</span>
    </Link>
  );
}

export default Title;
