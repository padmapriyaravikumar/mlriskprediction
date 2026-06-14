import { BrowserRouter, Routes, Route } from "react-router-dom";
import Front from "./front";
import Diabetes from "./diabetes";
import Pregnanvy from "./prefnanvy";
const Configuration = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          console.log("still")
          <Route path="/" element={<Front />}></Route>
          <Route path="/diabetes" element={<Diabetes />}></Route>
          <Route path="/pregnancy" element={<Pregnanvy />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default Configuration;

// import React from "react";

// export default function Configuration() {
//   return <h1>Configuration Loaded</h1>;
// }
