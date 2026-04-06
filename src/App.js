import React from "react";
import Cart from "./components/cart.js";

function App() {
  return (
    <div
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(" +
          process.env.PUBLIC_URL +
          "/mybg.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        padding: "30px",

        fontFamily: "'Poppins', sans-serif", // ✅ APPLY FONT HERE
        color: "#ffffff",
        textShadow: "0 0 10px rgba(0,0,0,0.6)",
        letterSpacing: "0.5px"
      }}
    >
      <Cart />
    </div>
  );
}

export default App;