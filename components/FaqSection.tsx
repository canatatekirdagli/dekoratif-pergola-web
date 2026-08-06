import { FAQ_ITEMS } from "@/lib/faq";
import { WHATSAPP_URL } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

type FaqSectionProps = {
  title?: string;
  lead?: string;
  headingLevel?: "h1" | "h2";
};

export function FaqSection({
  title = "Sıkça Sorulan Sorular",
  lead = "Pergole sistemleri, montaj ve fiyatlandırma hakkında en çok merak edilenler",
  headingLevel = "h2",
}: FaqSectionProps) {
  const Heading = headingLevel;

  return (
    <section className="section faq-section" id="sss" aria-labelledby="sss-baslik">
      <Heading id="sss-baslik">{title}</Heading>
      <p className="faq-lead">{lead}</p>
      <div className="faq-list">
        {FAQ_ITEMS.map((item) => (
          <details className="faq-item" key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>

      <aside className="faq-whatsapp card">
        <div className="faq-whatsapp-icon" aria-hidden="true">
          <WhatsAppIcon />
        </div>
        <div className="faq-whatsapp-body">
          <h2>Aradığınız cevabı bulamadınız mı?</h2>
          <p>
            Pergole sistemleri, fiyat veya montaj hakkında aklınıza takılan her şeyi bize WhatsApp
            üzerinden hemen sorabilirsiniz.
          </p>
          <a
            className="btn faq-whatsapp-btn"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            WhatsApp’tan Sor
          </a>
        </div>
      </aside>
    </section>
  );
}
