import Link from "next/link";
import { Heart, WhatsIcon } from "./Art";
import { site, waOrder } from "@/lib/site";
export default function Header() {
  return (
    <>
      <div className="preview-bar">Prévia conceitual, não é o site oficial da Gula Gula</div>
      <header className="header">
        <Link href="/" className="brand" aria-label="Gula Gula, página inicial">
          <span className="brand-mark"><Heart /></span>
          <span><strong>Gula Gula</strong><small>Confeitaria Artesanal · desde {site.since}</small></span>
        </Link>
        <nav aria-label="Navegação principal">
          <Link href="/cardapio">Cardápio</Link>
          <Link href="/encomendas">Encomendas</Link>
          <Link href="/contato">Contato</Link>
        </nav>
        <a className="btn btn-small" href={waOrder} target="_blank" rel="noreferrer"><WhatsIcon /> Pedir no WhatsApp</a>
      </header>
    </>
  );
}
