import Link from "next/link";
import { Heart } from "./Art";
import { site, waOrder } from "@/lib/site";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand"><span className="brand-mark"><Heart /></span><div><strong>Gula Gula</strong><p>Tradição e qualidade desde {site.since}, em {site.city}.</p></div></div>
      <div><h3>Visite</h3><p>{site.address}</p><p>Segunda a sexta, 9h às 19h<br/>Sábado, 9h30 às 18h<br/>Domingo e feriado, fechado</p></div>
      <div><h3>Peça</h3><p><a href={waOrder} target="_blank" rel="noreferrer">WhatsApp {site.whatsappDisplay}</a></p><p><a href={site.instagram} target="_blank" rel="noreferrer">Instagram {site.instagramHandle}</a></p><p><Link href="/encomendas">Montar encomenda</Link></p></div>
      <p className="footer-note">Prévia conceitual criada para apresentação. Preços, sabores do dia e prazos são confirmados pela loja no WhatsApp.</p>
    </footer>
  );
}
