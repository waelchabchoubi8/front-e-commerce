"use client";
import React, { useEffect, useRef, useState } from "react";

const languageOptions = [
  { id: "fr", label: "Français" },
  { id: "en", label: "English" },
  { id: "ar", label: "العربية" },
];

export default function LanguageSelect({
  parentClassName = "image-select center style-default type-languages",
  topStart = false,
}) {
  const [selected, setSelected] = useState(languageOptions[0]);
  const [isDDOpen, setIsDDOpen] = useState(false);
  const languageSelect = useRef();

  useEffect(() => {
    // Initialiser le choix de langue visuel selon le cookie actif
    const match = document.cookie.match(new RegExp('(^| )googtrans=([^;]+)'));
    if (match) {
      const targetLang = match[2].split('/')[2];
      const foundLang = languageOptions.find(l => l.id === targetLang);
      if (foundLang) setSelected(foundLang);
    }

    // Injection robuste du CSS anti-bannière dans le <head>
    const styleId = "google-translate-override";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.innerHTML = `
        body { top: 0px !important; position: static !important; }
        .goog-te-banner-frame { display: none !important; visibility: hidden !important; }
        iframe.goog-te-banner-frame { display: none !important; }
        .goog-te-balloon-frame { display: none !important; }
        #goog-gt-tt { display: none !important; }
        .goog-text-highlight { background: none !important; box-shadow: none !important; }
        .VIpgJd-ZVi9od-aZ2wEe-wOHMyf { display: none !important; }
        #google_translate_element { display: none !important; }
      `;
      document.head.appendChild(style);
    }

    // Intervalle pour contrer les modifications CSS inline (top: 40px) faites par Google
    const antiBannerInterval = setInterval(() => {
      const banners = document.querySelectorAll('.goog-te-banner-frame, .VIpgJd-ZVi9od-aZ2wEe-wOHMyf');
      banners.forEach(b => { b.style.display = 'none'; });
      if (document.body.style.top !== '0px' && document.body.style.top !== '') {
        document.body.style.top = '0px';
      }
    }, 500);

    // Script d'intégration Google Translate
    if (!window.googleTranslateElementInit) {
      const addScript = document.createElement("script");
      addScript.setAttribute(
        "src",
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
      );
      document.body.appendChild(addScript);
      window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "fr",
            includedLanguages: "fr,en,ar",
            autoDisplay: false,
          },
          "google_translate_element"
        );
      };
    }

    const handleClickOutside = (event) => {
      if (
        languageSelect.current &&
        !languageSelect.current.contains(event.target)
      ) {
        setIsDDOpen(false); // Close the dropdown if click is outside
      }
    };
    // Add the event listener when the component mounts
    document.addEventListener("click", handleClickOutside);

    // Cleanup the event listener when the component unmounts
    return () => {
      document.removeEventListener("click", handleClickOutside);
      clearInterval(antiBannerInterval);
    };
  }, []);

  const handleLanguageChange = (elm) => {
    setSelected(elm);
    setIsDDOpen(false);
    
    // Déclenchement direct de la traduction sans rechargement
    const googleSelect = document.querySelector(".goog-te-combo");
    if (googleSelect) {
      googleSelect.value = elm.id;
      googleSelect.dispatchEvent(new Event("change"));
    }
  };

  return (
    <>
      <div id="google_translate_element" style={{ display: "none" }}></div>
      <div
        className={`dropdown bootstrap-select ${parentClassName} dropup`}
        ref={languageSelect}
      >
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setIsDDOpen((pre) => !pre)}
          className={`btn dropdown-toggle btn-light ${isDDOpen ? "show" : ""}`}
        >
          <div className="filter-option">
            <div className="filter-option-inner">
              <div className="filter-option-inner-inner">{selected.label}</div>
            </div>
          </div>
        </button>
        <div
          className={`dropdown-menu ${isDDOpen ? "show" : ""} `}
          style={{
            maxHeight: "899.688px",
            overflow: "hidden",
            minHeight: 142,
            position: "absolute",
            inset: "auto auto 0px 0px",
            margin: 0,
            transform: `translate(0px, ${topStart ? 22 : -20}px)`,
          }}
          data-popper-placement={`${!topStart ? "top" : "bottom"}-start`}
        >
          <div
            className="inner show"
            style={{
              maxHeight: "869.688px",
              overflowY: "auto",
              minHeight: 112,
            }}
          >
            <ul
              className="dropdown-menu inner show"
              role="presentation"
              style={{ marginTop: 0, marginBottom: 0 }}
            >
              {languageOptions.map((elm, i) => (
                <li
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLanguageChange(elm);
                  }}
                  className={`selected ${selected.id == elm.id ? "active" : ""}`}
                >
                  <a
                    className={`dropdown-item ${
                      selected.id == elm.id ? "active selected" : ""
                    }`}
                  >
                    <span className="text">{elm.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {/* La feuille de style anti-bannière est maintenant injectée directement dans le <head> via JS */}
    </>
  );
}
