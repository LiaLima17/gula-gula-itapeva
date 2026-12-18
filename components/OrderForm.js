"use client";
import { useMemo, useState } from "react";
import { waLink } from "@/lib/site";
export default function OrderForm() {
  const [form, setForm] = useState({ nome: "", tipo: "Bolo de festa", quantidade: "", tamanhoSabor: "", data: "", horario: "", preferencia: "Retirada na loja", detalhe: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const href = useMemo(() => {
    const lines = ["oi, tudo bem? queria fazer uma encomenda na Gula Gula.", `Produto: ${form.tipo}`];
    if (form.nome) lines.push(`Nome: ${form.nome}`);
    if (form.quantidade) lines.push(`Quantidade: ${form.quantidade}`);
    if (form.tamanhoSabor) lines.push(`Tamanho / sabor: ${form.tamanhoSabor}`);
    if (form.data) lines.push(`Data desejada: ${form.data.split("-").reverse().join("/")}`);
    if (form.horario) lines.push(`Horário desejado: ${form.horario}`);
    lines.push(`Preferência: ${form.preferencia}${form.preferencia.includes("Entrega") ? " (a confirmar se vocês entregam)" : ""}`);
    if (form.detalhe) lines.push(`Observações: ${form.detalhe}`);
    lines.push("pode confirmar valor, prazo e disponibilidade, por favor?");
    return waLink(lines.join("\n"));
  }, [form]);
  return (
    <form className="order-form" onSubmit={(e) => e.preventDefault()}>
      <label>Seu nome<input name="nome" value={form.nome} onChange={set("nome")} placeholder="Como a loja te chama?" /></label>
      <label>Produto
        <select name="produto" value={form.tipo} onChange={set("tipo")}>
          <option>Bolo de festa</option><option>Bolo no pote</option><option>Caseirinho</option>
          <option>Docinhos</option><option>Cento de salgadinhos</option>
          <option>Esfiha de frango com catupiry</option><option>Outro item do cardápio</option>
        </select>
      </label>
      <label>Quantidade<input name="quantidade" value={form.quantidade} onChange={set("quantidade")} placeholder="Ex.: 1 bolo, 50 docinhos" /></label>
      <label>Tamanho / sabor<input name="tamanhoSabor" value={form.tamanhoSabor} onChange={set("tamanhoSabor")} placeholder="Ex.: para 20 pessoas, brigadeiro" /></label>
      <label>Data desejada<input name="data" type="date" value={form.data} onChange={set("data")} /></label>
      <label>Horário desejado<input name="horario" type="time" value={form.horario} onChange={set("horario")} /></label>
      <label className="wide">Retirada ou entrega?
        <select name="preferencia" value={form.preferencia} onChange={set("preferencia")}>
          <option>Retirada na loja</option>
          <option>Entrega, se vocês fizerem</option>
          <option>Tanto faz, me orientem</option>
        </select>
      </label>
      <label className="wide">Observações<textarea name="observacoes" rows="3" value={form.detalhe} onChange={set("detalhe")} placeholder="Tema, recado no bolo, alergias..." /></label>
      <a className="btn wide" data-testid="wa-submit" href={href} target="_blank" rel="noreferrer">Enviar encomenda pelo WhatsApp</a>
      <p className="form-note">O botão abre o WhatsApp da loja com a mensagem pronta para você conferir. Nada é enviado sem você apertar enviar lá.</p>
    </form>
  );
}
