import { useTranslation } from "react-i18next";

const LANGUAGES = ["en", "hi", "te"];

export function LanguageSelector() {
  const { t, i18n } = useTranslation();
  const currentLanguage = LANGUAGES.includes(i18n.resolvedLanguage) ? i18n.resolvedLanguage : "en";

  function handleChange(event) {
    const nextLanguage = event.target.value;
    window.localStorage.setItem("i18nextLng", nextLanguage);
    i18n.changeLanguage(nextLanguage);
  }

  return (
    <label className="language-selector">
      <span>{t("language.label")}</span>
      <select aria-label={t("language.label")} onChange={handleChange} value={currentLanguage}>
        {LANGUAGES.map((language) => (
          <option key={language} value={language}>
            {t(`language.${language}`)}
          </option>
        ))}
      </select>
    </label>
  );
}
