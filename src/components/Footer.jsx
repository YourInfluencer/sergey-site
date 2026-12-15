import { Link } from "react-router-dom";
import CookieConsent from "./CookieConsent.jsx";

function digitsPhone(phone) {
  return String(phone || "").replace(/[^\d+]/g, "");
}

export default function Footer({ phone, tg, wa, max }) {
  return (
    <footer className="footer footerBar" role="contentinfo">
      <div className="wrap footerBarInner">
        {/* слева: как работаем */}
        <div className="footerLeft">
          <Link className="footerLink" to="/reviews">
            Отзывы
          </Link>
        </div>

        {/* центр: контакты */}
        <div className="footerCenter" aria-label="Контакты">
          <div className="footerCenterTitle">Контакты:</div>
          <div className="footerCenterLinks">
            <a className="footerLink" href={`tel:${digitsPhone(phone)}`}>{phone}</a>
            <span className="sep" aria-hidden="true" />
            <a className="footerLink" href={tg} target="_blank" rel="noreferrer">Telegram</a>
            <span className="sep" aria-hidden="true" />
            <a className="footerLink" href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
            <span className="sep" aria-hidden="true" />
<a className="footerLink" href={max} target="_blank" rel="noreferrer">MAX</a>
          </div>
        </div>

        <div className="footerLegal">
          <a
          className="cookieSettings"
          href="/legal/privacy.html"
          target="_blank"
          rel="noopener noreferrer"
          >
          Политика конфиденциальности
          </a>
          <CookieConsent />
        </div>

        {/* справа: копирайт */}
        <div className="footerRight muted">
          © 2016 Алгоритм - сервис
        </div>
      </div>
    </footer>
  );
}