import { useId } from "react";
import "../styles/PersonalDataConsent.css";

export const CONSENT_VERSION = "2026-12-15-v1";

export function readConsent(form) {
  return {
    consentAccepted: new FormData(form).get("personalDataConsent") === "yes",
    consentVersion: CONSENT_VERSION,
  };
}

export default function PersonalDataConsent() {
  const id = useId();

  return (
    <div className="personalDataConsent">
      <input
        id={id}
        type="checkbox"
        name="personalDataConsent"
        value="yes"
        aria-label="Я даю согласие на обработку персональных данных"
        required
      />
      <span>
        <label htmlFor={id}>Я даю </label>
        <a
          href="/legal/consent.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          согласие на обработку персональных данных
        </a>.
      </span>
    </div>
  );
}