import Link from "next/link";
import Image from "next/image";
import { Heart } from "@/components/Art";
import HeroCarousel from "@/components/HeroCarousel";
import { site, waLink, waOrder } from "@/lib/site";
const highlights = [
  { title: "Torta de Oreo", desc: "Cremosa e delicada, em fatias na vitrine da loja.", img: "/images/torta-oreo.webp", alt: "Fatias de torta de Oreo na vitrine da Gula Gula", pos: "50% 58%" },
  { title: "Cannoli", desc: "Crocante por fora, cremoso por dentro.", img: "/images/cannoli.webp", alt: "Cannoli de chocolate da Gula Gula em um prato", pos: "50% 72%" },
  { title: "Copo da Felicidade de brownie", desc: "Camadas de brownie e creme, para comer de colher.", img: "/images/copo-brownie.webp", alt: "Copo da Felicidade de brownie da Gula Gula", pos: "50% 58%" },
  { title: "Pudim", desc: "O clássico cremoso, com sabor de feito em casa.", img: "/images/pudim.webp", alt: "Pudim da Gula Gula servido na loja", pos: "50% 62%" },
];
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><Heart /> Itapeva/SP · desde {site.since}</p>
          <h1>Doce com história, <em>feito em família.</em></h1>
          <p className="lead">Há três décadas a Gula Gula adoça aniversários, cafés da tarde e confraternizações de Itapeva, com confeitaria artesanal e aquele cheirinho de bolo saindo do forno.</p>
          <div className="hero-actions">
            <a className="btn" href={waOrder} target="_blank" rel="noreferrer">Encomendar no WhatsApp</a>
            <Link className="btn btn-ghost" href="/cardapio">Ver o cardápio</Link>
          </div>
          <dl className="hero-facts">
            <div><dt>Desde</dt><dd>{site.since}</dd></div>
            <div><dt>Onde</dt><dd>Av. Acácio Piedade, 765</dd></div>
            <div><dt>Hoje</dt><dd>Seg a sex 9h às 19h</dd></div>
          </dl>
        </div>
        <HeroCarousel />
      </section>

      <section className="section">
        <p className="eyebrow">Favoritos da casa</p>
        <h2>Os queridinhos de quem já conhece</h2>
        <div className="cards">
          {highlights.map((item) => (
            <article className="card card-photo" key={item.title}>
              <Image src={item.img} alt={item.alt} width={1080} height={1200} sizes="(max-width: 860px) 184vw, 600px" loading="eager" style={{ objectPosition: item.pos }} />
              <div className="card-body"><h3>{item.title}</h3><p>{item.desc}</p><a className="btn btn-small card-order" href={waLink(`oi, tudo bem? vim pelo site e queria pedir ${item.title.toLowerCase()} na Gula Gula. pode me passar o valor e a disponibilidade?`)} target="_blank" rel="noreferrer">Pedir no WhatsApp</a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section history">
        <div className="history-copy">
          <p className="eyebrow">Nossa história</p>
          <h2>Uma história de família, desde {site.since}</h2>
          <p>A Gula Gula nasceu em {site.since} e segue sendo construída em família, hoje com mãe e filha à frente do sonho. É essa continuidade que aparece em cada bolo de festa, docinho e salgado que sai da cozinha.</p>
          <p>Tradição e qualidade, como a própria casa resume, sem perder o carinho de confeitaria artesanal.</p>
        </div>
        <figure className="history-photo">
          <Image src="/images/mae-filha.webp" alt="Mãe e filha à frente da Gula Gula, em frente à loja" width={1066} height={1421} sizes="(max-width: 860px) 184vw, 1120px" loading="eager" />
        </figure>
        <aside className="info-panel history-info">
          <h3>Horários</h3>
          {site.hours.map(([d, h]) => <p key={d}><span>{d}</span><strong>{h}</strong></p>)}
          <h3>Retirada de encomendas</h3>
          {site.pickup.map(([d, h]) => <p key={d}><span>{d}</span><strong>{h}</strong></p>)}
        </aside>
      </section>

      <section className="cta">
        <h2>Vai ter festa? A gente monta a mesa.</h2>
        <p>Bolo, docinhos e salgadinhos encomendados com antecedência, direto no WhatsApp da loja.</p>
        <Link className="btn btn-light" href="/encomendas">Montar minha encomenda</Link>
      </section>
    </>
  );
}
