import "./App.css";
import About from "./commponents/About";
import Footer from "./commponents/Footer";
import Hero from "./commponents/Hero";
import Navebar from "./commponents/Navebar";

function App() {
  return (
    <>
      <Navebar />
      <Hero />
      <About />
      <h1 className="text-center text-3xl text-amber-900 font-bold pt-30 ">
        Hi this is hasnain from bhakkar
      </h1>
      <Footer />
    </>
  );
}

export default App;
