
import { useEffect, useState } from "react";
import "../styles/CookieConsent.css";

const KEY = "algorithm_cookie_consent_v1";
const COUNTER = 107728044;

function startMetrika() {
  if (window.algorithmMetrikaStarted) return;
  window.algorithmMetrikaStarted = true;
  window[`disableYaCounter${COUNTER}`] = false;

  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = Date.now();

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://mc.yandex.ru/metrika/tag.js?id=${COUNTER}`;
  document.head.appendChild(script);

  window.ym(COUNTER, "init", {
    ssr: true,
    webvisor: true,
    clickmap: true,
    ecommerce: "dataLayer",
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true,
  });
}

export default function CookieConsent() {
  const [choice, setChoice] = useState(() =>
    localStorage.getItem(KEY)
  );
  const [open, setOpen] = useState(!choice);

  useEffect(() => {
    if (choice === "all") startMetrika();
  }, [choice]);

  function save(value) {
    localStorage.setItem(KEY, value);

    if (choice === "all" && value === "necessary") {
      window[`disableYaCounter${COUNTER}`] = true;
      window.ym?.(COUNTER, "destruct");
      window.location.reload();
      return;
    }

    setChoice(value);
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        className="cookieSettings"
        onClick={() => setOpen(true)}
      >
        Настройки Cookie
      </button>

      {open && (
        <aside className="cookieBanner"
          aria-label="Использование Cookie">
          <strong>Использование Cookie</strong>

          <p>
            Мы используем локальное хранилище для работы
            сайта, а с вашего согласия — файлы Cookie,
            Яндекс Метрику и Вебвизор для анализа
            посещаемости и улучшения сайта.
          </p>

          <div className="cookieActions">
            <button
              type="button"
              className="btn btnGhost"
              onClick={() => save("necessary")}
            >
              Только необходимые
            </button>

            <button
              type="button"
              className="btn btnPrimary"
              onClick={() => save("all")}
            >
              Принять все
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
