import { ArrowDown, Download, Github, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { copy, personalInfo } from "../data";
import { useTypingText } from "../hooks";

export default function Hero() {
  const { language } = useLanguage();
  const typedText = useTypingText(copy.hero.typing[language]);

  return (
    <section id="top" className="hero">
      <div className="heroContent">
        <motion.div
          className="heroCopy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="heroBadge">
            <Sparkles size={16} />
            {copy.hero.badge[language]}
          </span>
          <h1>
            <span>{typedText}</span>
            <span className="typingCursor" aria-hidden="true" />
          </h1>
          <p>{copy.hero.description[language]}</p>
          <div className="heroActions">
            <a className="primaryButton" href="#projects">
              {copy.hero.projectsCta[language]}
              <ArrowDown size={18} />
            </a>
            <a className="secondaryButton" href={personalInfo.cv} download>
              {copy.hero.cvCta[language]}
              <Download size={18} />
            </a>
            <a className="iconButton heroIconLink" href={personalInfo.github} aria-label="GitHub">
              <Github size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="profileOrbit"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          aria-label={copy.hero.profileLabel[language]}
        >
          <div className="profileFrame">
            <div className="avatarVisual">
              <span>AI</span>
            </div>
          </div>
          <div className="orbitChip chipVision">CV</div>
          <div className="orbitChip chipNlp">NLP</div>
          <div className="orbitChip chipLlm">LLM</div>
        </motion.div>
      </div>
    </section>
  );
}
