import Section from "./Section";
import { useLanguage } from "../context/LanguageContext";
import { copy, experiences } from "../data";

export default function Experience() {
  const { language } = useLanguage();

  return (
    <Section
      id="experience"
      eyebrow={copy.experience.eyebrow[language]}
      title={copy.experience.title[language]}
    >
      <div className="timeline">
        {experiences.map((item) => (
          <article className="timelineItem" key={`${item.year.en}-${item.title.en}`}>
            <time>{item.year[language]}</time>
            <div>
              <h3>{item.title[language]}</h3>
              <strong>{item.company[language]}</strong>
              <p>{item.description[language]}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
