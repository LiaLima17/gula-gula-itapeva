import OrderForm from "@/components/OrderForm";
import { site } from "@/lib/site";
export const metadata = { title: "Encomendas | Gula Gula (prévia)" };
export default function Encomendas() {
  return (
    <section className="section page-top split">
      <div>
        <p className="eyebrow">Encomendas</p>
        <h1>Conta pra gente <em>o que vai comemorar.</em></h1>
        <p className="lead">Preencha rapidinho e o WhatsApp da loja abre com a mensagem pronta. A Gula Gula confirma sabor, tamanho, valor e prazo com você.</p>
        <ol className="steps">
          <li><strong>Você monta o pedido</strong><span>Tipo, data, quantidade e detalhes.</span></li>
          <li><strong>A loja confirma</strong><span>Valor, prazo de produção e disponibilidade.</span></li>
          <li><strong>Você retira</strong><span>Seg a sex até às 18h, sábado até às 17h, na {site.address}.</span></li>
        </ol>
        <p className="small-note">Prazo mínimo de encomenda e formas de pagamento a loja confirma no WhatsApp.</p>
      </div>
      <OrderForm />
    </section>
  );
}
