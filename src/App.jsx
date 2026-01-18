import React from "react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import Autora from "./sections/Autora"; 
import Metodologia from "./sections/Metodologia";
import Expertise from "./sections/Expertise"
import AquienAcompano from "./sections/AquienAcompano"
import Sinopsis from "./sections/Sinopsis";
import Contacto from "./sections/Contacto";
import Footer from "./sections/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      {/* Las iremos activando una a una cuando creemos los archivos */}
      {<Autora />}
      {<Metodologia />}
      {<Expertise />}
      {<AquienAcompano />}
      {<Sinopsis />}
      {<Contacto />}
      {<Footer />}
    </div>
  );
}

export default App;