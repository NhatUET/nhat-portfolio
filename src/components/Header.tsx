import { Brain, Menu, Moon, Sun, X } from "lucide-react";
import { memo, useCallback, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { copy, navItems, personalInfo } from "../data";

function Header() {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  return (
    <header className="siteHeader">
      <a className="brand" href="#top" aria-label={copy.header.homeLabel[language]}>
        <span className="brandMark">
          <Brain size={20} />
        </span>
        <span>{personalInfo.name}</span>
      </a>

      <nav className={`navLinks ${isOpen ? "isOpen" : ""}`} aria-label={copy.header.navLabel[language]}>
        {navItems.map((item) => (
          <a href={item.href} key={item.href} onClick={closeMenu}>
            {item.label[language]}
          </a>
        ))}
      </nav>

      <div className="headerActions">
        <button
          className="languageSwitch"
          type="button"
          onClick={toggleLanguage}
          aria-label={copy.header.languageLabel[language]}
          title={copy.header.languageLabel[language]}
        >
          {language === "vi" ? "EN" : "VI"}
        </button>
        <button
          className="iconButton"
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Chuyen sang light mode" : "Chuyen sang dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          className="iconButton menuButton"
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-label={copy.header.menuLabel[language]}
          title="Menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

export default memo(Header);
