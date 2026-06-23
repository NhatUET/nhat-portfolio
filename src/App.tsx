import { Helmet } from "react-helmet-async";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Header from "./components/Header";
import Hero from "./components/Hero";
import NeuralCanvas from "./components/NeuralCanvas";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { useLanguage } from "./context/LanguageContext";
import { copy, personalInfo } from "./data";

export default function App() {
  const { language } = useLanguage();

  return (
    <>
      <Helmet>
        <html lang={language} />
        <title>{copy.seo.title[language]}</title>
        <meta name="description" content={copy.seo.description[language]} />
        <meta property="og:title" content={`${personalInfo.name} Portfolio`} />
        <meta property="og:type" content="website" />
      </Helmet>
      <NeuralCanvas />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
