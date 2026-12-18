export const site = {
  name: "Gula Gula",
  tagline: "Confeitaria Artesanal",
  since: "1996",
  city: "Itapeva/SP",
  address: "Av. Acácio Piedade, 765, Itapeva/SP",
  whatsappDisplay: "(15) 99794-6708",
  whatsapp: "5515997946708",
  instagram: "https://www.instagram.com/gula_gula",
  instagramHandle: "@gula_gula",
  facebook: "https://www.facebook.com/gulagulaitapeva",
  orderLink: "https://gula-gula-2.goomer.app/",
  hours: [
    ["Segunda a sexta", "9h às 19h"],
    ["Sábado", "9h30 às 18h"],
    ["Domingo e feriado", "Fechado"],
  ],
  pickup: [
    ["Segunda a sexta", "até às 18h"],
    ["Sábado", "até às 17h"],
  ],
};
export function waLink(message) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
export const waOrder = waLink("oi, tudo bem? vim pelo site e queria fazer uma encomenda na Gula Gula. pode me passar o cardápio e os valores?");

export const menu = [
  {
    id: "bolos",
    label: "Bolos e tortas",
    image: "/images/torta-oreo.webp",
    imageAlt: "Fatias de torta de Oreo na vitrine da Gula Gula",
    imagePos: "50% 58%",
    note: "Para a vitrine do dia e para encomenda de festa. Sabores e tamanhos a confirmar no WhatsApp.",
    items: [
      { name: "Bolo de festa sob encomenda", desc: "Bolos temáticos e de celebração, montados para a sua data.", tag: "encomenda" },
      { name: "Fatia de bolo da vitrine", desc: "Os sabores do dia, para comer na loja ou levar para casa.", tag: "vitrine" },
      { name: "Caseirinho", desc: "Brigadeiro, dois amores, prestígio, ninho, ninho com Nutella, paçoca, nozes, beijinho e crocante.", tag: "clássico" },
      { name: "Pudim", desc: "O clássico cremoso, com sabor de feito em casa.", tag: "clássico" },
    ],
  },
  {
    id: "doces",
    label: "Doces",
    image: "/images/cannoli.webp",
    imageAlt: "Cannoli de chocolate da Gula Gula",
    imagePos: "50% 72%",
    note: "Docinhos para festa e delícias de balcão. Quantidade mínima e valores a confirmar.",
    items: [
      { name: "Bolo no pote", desc: "Brigadeiro, dois amores, prestígio, crocante, ameixa e doce de leite com abacaxi.", tag: "queridinho" },
      { name: "Brigadeiro e beijinho", desc: "Docinhos de festa, também na versão de 12 g para encomendas.", tag: "festa" },
      { name: "Cannoli", desc: "Crocante por fora, cremoso por dentro.", tag: "balcão" },
      { name: "Copo da Felicidade de brownie", desc: "Camadas de brownie e creme de chocolate, para comer de colher.", tag: "balcão" },
      { name: "Pão de mel", desc: "Também em caixinha presenteável, conforme a época.", tag: "presente" },
    ],
  },
  {
    id: "salgados",
    label: "Salgados",
    image: "/images/torta-frango.webp",
    imageAlt: "Torta de frango em fatias na vitrine da Gula Gula",
    imagePos: "50% 55%",
    note: "Para o lanche do dia e para a mesa da festa. Prazos de encomenda a confirmar.",
    items: [
      { name: "Esfiha de frango com catupiry", desc: "A mais vendida da casa, segundo a própria Gula Gula.", tag: "mais vendida" },
      { name: "Coxinha tradicional", desc: "Clássico de balcão, dourada e bem recheada.", tag: "balcão" },
      { name: "Cento de salgadinhos", desc: "Para confraternizações, reuniões de família e festas. Encomende com antecedência.", tag: "festa" },
    ],
  },
];
