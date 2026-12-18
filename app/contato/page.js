import { site, waOrder } from "@/lib/site";
export const metadata = { title: "Contato | Gula Gula (prévia)" };
export default function Contato() {
  return (
    <section className="section page-top">
      <p className="eyebrow">Contato e visita</p>
      <h1>Passa aqui <em>para um docinho.</em></h1>
      <div className="cards contact-cards">
        <article className="card"><h3>Endereço</h3><p>{site.address}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Gula Gula Confeitaria " + site.address)}`} target="_blank" rel="noreferrer">Abrir no mapa</a></article>
        <article className="card"><h3>Horários</h3>{site.hours.map(([d,h])=><p key={d}><strong>{d}:</strong> {h}</p>)}</article>
        <article className="card"><h3>Pedidos</h3><p>WhatsApp {site.whatsappDisplay}</p><p><a href={waOrder} target="_blank" rel="noreferrer">Chamar no WhatsApp</a></p><p><a href={site.instagram} target="_blank" rel="noreferrer">Instagram {site.instagramHandle}</a></p></article>
      </div>
      <p className="small-note">Entrega e área atendida a loja confirma no WhatsApp.</p>
    </section>
  );
}
