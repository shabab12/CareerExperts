import SmoothScroll from "./components/SmoothScroll";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Partner from "./components/Partner";
import Statement from "./components/Statement";
import Insights from "./components/Insights";
import Leadership from "./components/Leadership";
import About from "./components/About";
import Stats from "./components/Stats";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <SmoothScroll>
      <Header />
      <main>
        <Hero />
        <Partner />
        <Statement />
        <Insights />
        <Leadership />
        <About />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
