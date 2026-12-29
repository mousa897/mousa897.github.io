import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Hero />
      <main>
        <Projects />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </>
  );
}

export default App;
