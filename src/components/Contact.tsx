import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import Section from "./Section";
import { useLanguage } from "../context/LanguageContext";
import { copy, personalInfo } from "../data";

export default function Contact() {
  const { language } = useLanguage();

  return (
    <Section
      id="contact"
      eyebrow={copy.contact.eyebrow[language]}
      title={copy.contact.title[language]}
    >
      <div className="contactGrid">
        <div className="contactPanel">
          <p>{copy.contact.description[language]}</p>
          <div className="socialLinks">
            <a href={`mailto:${personalInfo.email}`}>
              <Mail size={18} />
              Email
            </a>
            <a href={`tel:${personalInfo.phone.replaceAll(".", "")}`}>
              <Phone size={18} />
              {personalInfo.phone}
            </a>
            <a href="#contact" aria-label={personalInfo.location[language]}>
              <MapPin size={18} />
              {personalInfo.location[language]}
            </a>
            <a href={personalInfo.github}>
              <Github size={18} />
              GitHub
            </a>
            <a href={personalInfo.linkedin}>
              <Linkedin size={18} />
              LinkedIn
            </a>
          </div>
        </div>
        <form className="contactForm" action={`mailto:${personalInfo.email}`} method="post">
          <label>
            {copy.contact.nameLabel[language]}
            <input name="name" type="text" placeholder={copy.contact.namePlaceholder[language]} required />
          </label>
          <label>
            {copy.contact.emailLabel[language]}
            <input name="email" type="email" placeholder="you@example.com" required />
          </label>
          <label>
            {copy.contact.messageLabel[language]}
            <textarea
              name="message"
              placeholder={copy.contact.messagePlaceholder[language]}
              rows={5}
              required
            />
          </label>
          <button className="primaryButton" type="submit">
            {copy.contact.submit[language]}
            <Send size={18} />
          </button>
        </form>
      </div>
    </Section>
  );
}
