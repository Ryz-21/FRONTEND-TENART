import { FiCheck, FiSmartphone } from "react-icons/fi";
import type { Language } from "../i18n";

export function YapePhone({ language }: { language: Language }) {
  const isEs = language === "es";
  return (
    <div className="yape-device" aria-label="Mockup de pago con Yape">
      <div className="yape-speaker" />
      <div className="yape-screen">
        <div className="yape-status">
          <span>9:41</span>
          <span>
            <FiSmartphone /> 100%
          </span>
        </div>
        <div className="yape-illustration">
          <div className="yape-orbit orbit-one" />
          <div className="yape-orbit orbit-two" />
          <div className="yape-hand hand-left" />
          <div className="yape-hand hand-right" />
          <div className="yape-card card-left">
            <span>●</span>
          </div>
          <div className="yape-card card-right">
            <span>●</span>
          </div>
        </div>
        <h3>
          {isEs
            ? "Recibe dinero"
            : language === "en"
              ? "Receive money"
              : "Получайте деньги"}
        </h3>
        <p>
          {isEs
            ? "Recibe pagos de tus clientes de forma rápida y segura"
            : language === "en"
              ? "Receive customer payments quickly and securely"
              : "Получайте оплату быстро и безопасно"}
        </p>
        <div className="yape-actions">
          <button>
            {isEs
              ? "CREAR UNA CUENTA"
              : language === "en"
                ? "CREATE ACCOUNT"
                : "СОЗДАТЬ АККАУНТ"}
          </button>
          <button className="muted">
            {isEs
              ? "YA TENGO UNA CUENTA"
              : language === "en"
                ? "I HAVE AN ACCOUNT"
                : "У МЕНЯ ЕСТЬ АККАУНТ"}
          </button>
        </div>
        <div className="yape-dots">
          <span className="active" />
          <span />
          <span />
        </div>
        <FiCheck className="yape-check" />
      </div>
      <div className="yape-home" />
    </div>
  );
}
