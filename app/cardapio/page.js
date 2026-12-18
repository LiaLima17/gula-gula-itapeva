import MenuTabs from "@/components/MenuTabs";
export const metadata = { title: "Cardápio | Gula Gula (prévia)" };
export default function Cardapio() {
  return (
    <section className="section page-top">
      <p className="eyebrow">Cardápio de encomendas</p>
      <h1>Tudo organizado, <em>sem caçar post antigo.</em></h1>
      <p className="lead narrow">Os itens abaixo são os que a Gula Gula já divulga no Instagram. Sabores do dia, tamanhos e valores a loja confirma rapidinho no WhatsApp.</p>
      <MenuTabs />
    </section>
  );
}
