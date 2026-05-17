import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import MenuSection from "./components/MenuSection";
import LocationSection from "./components/LocationSection";

import "./App.css";

function App() {
  return (
    <main className="app">
      <Navbar />
      <Hero />
      <AboutSection />
      <MenuSection />
      <LocationSection />
    </main>
  );
}

export default App;
