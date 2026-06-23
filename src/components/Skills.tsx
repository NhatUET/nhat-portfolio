import { memo } from "react";
import Section from "./Section";
import { useLanguage } from "../context/LanguageContext";
import { copy, skillGroups } from "../data";

function Skills() {
  const { language } = useLanguage();

  return (
    <Section id="skills" eyebrow={copy.skills.eyebrow[language]} title={copy.skills.title[language]}>
      <div className="skillsGrid">
        {skillGroups.map((group) => (
          <section className="skillGroup" key={group.title.en}>
            <h3>{group.title[language]}</h3>
            <div className="skillTags">
              {group.items.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}

export default memo(Skills);
