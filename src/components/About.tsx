import { Cpu, DatabaseZap, Network } from "lucide-react";
import Section from "./Section";
import { useLanguage } from "../context/LanguageContext";
import { copy, focusAreas } from "../data";

export default function About() {
  const { language } = useLanguage();
  const icons = [Cpu, DatabaseZap, Network];

  return (
    <Section id="about" eyebrow={copy.about.eyebrow[language]} title={copy.about.title[language]}>
      <div className="aboutGrid">
        <div className="aboutText">
          <p>{copy.about.paragraphOne[language]}</p>
          <p>{copy.about.paragraphTwo[language]}</p>
          <div className="focusTags">
            {focusAreas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </div>
        <div className="aboutStats" aria-label={copy.about.strengthsLabel[language]}>
          {copy.about.stats.map((stat, index) => {
            const Icon = icons[index];

            return (
              <div key={stat.title.en}>
                <Icon size={24} />
                <strong>{stat.title[language]}</strong>
                <span>{stat.description[language]}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
