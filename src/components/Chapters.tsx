import { FiCheck } from "react-icons/fi";
import type { Dictionary, Language } from "../i18n";
import { Reveal } from "./Reveal";
import { YapePhone } from "./YapePhone";

export function Chapters({
  copy,
  language,
}: {
  copy: Dictionary;
  language: Language;
}) {
  return (
    <>
      <Reveal>
        <section className="section intro" id="producto">
          <div className="section-label">{copy.chapters.introLabel}</div>
          <div className="intro-content">
            <div className="llama-figure">
              <img src="/llama-full.png" alt="" aria-hidden="true" />
            </div>
            <h2
              dangerouslySetInnerHTML={{ __html: copy.chapters.introTitle }}
            />
            <p>{copy.chapters.introText}</p>
          </div>
        </section>
      </Reveal>
      <Reveal delay={90}>
        <section className="capability-grid">
          {copy.chapters.capabilities.map(([number, title, text]) => (
            <article key={number}>
              <span className="cap-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </section>
      </Reveal>
      <Reveal delay={140}>
        <section className="payment-section" id="pagos">
          <div className="payment-card">
            <p className="kicker">{copy.chapters.paymentKicker}</p>
            <h2
              dangerouslySetInnerHTML={{ __html: copy.chapters.paymentTitle }}
            />
            <p>{copy.chapters.paymentText}</p>
            <div className="payment-badges">
              <span>VISA</span>
              {language === "es" && <span>YAPE</span>}
              <span>PayPal</span>
            </div>
          </div>
          {language === "es" ? (
            <YapePhone language={language} />
          ) : (
            <div className="receipt">
              <div className="receipt-top">
                <span>{copy.chapters.orderConfirmed}</span>
                <strong>
                  <FiCheck />
                </strong>
              </div>
              <div className="receipt-line">
                <span>{copy.chapters.productLine}</span>
                <b>{copy.chapters.currency} 189.00</b>
              </div>
              <div className="receipt-line">
                <span>{copy.chapters.shippingLine}</span>
                <b>{copy.chapters.currency} 12.00</b>
              </div>
              <hr />
              <div className="receipt-total">
                <span>{copy.chapters.totalLabel}</span>
                <b>{copy.chapters.currency} 201.00</b>
              </div>
              <small>
                {copy.chapters.approved}
                <br />
                {copy.chapters.delivery}
              </small>
            </div>
          )}
        </section>
      </Reveal>
      <Reveal delay={190}>
        <section className="section process" id="proceso">
          <div className="section-label">{copy.chapters.processLabel}</div>
          <div className="process-heading">
            <h2
              dangerouslySetInnerHTML={{ __html: copy.chapters.processTitle }}
            />
            <p>{copy.chapters.processText}</p>
          </div>
          <div className="process-line">
            {copy.chapters.process.map(([title, text]) => (
              <div key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </>
  );
}
