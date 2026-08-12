import { InstagramIcon } from "@/components/InstagramIcon";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/site";

export function FloatingSocialButtons() {
  return (
    <div className="floating-social" aria-label="Hizli sosyal baglantilar">
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram sayfamizi ac"
        className="floating-social-btn floating-social-btn-instagram"
      >
        <InstagramIcon />
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile iletisime gec"
        className="floating-social-btn floating-social-btn-whatsapp"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
