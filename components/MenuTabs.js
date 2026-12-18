"use client";
import { useState } from "react";
import Image from "next/image";
import { menu, waLink } from "@/lib/site";
export default function MenuTabs() {
  const [active, setActive] = useState(menu[0].id);
  const group = menu.find((g) => g.id === active);
  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Categorias do cardápio">
        {menu.map((g) => (
          <button key={g.id} role="tab" aria-selected={active === g.id} className={active === g.id ? "tab active" : "tab"} onClick={() => setActive(g.id)}>{g.label}</button>
        ))}
      </div>
      <figure className="menu-banner">
        <Image src={group.image} alt={group.imageAlt} width={1080} height={1200} sizes="(max-width: 860px) 92vw, 1180px" loading="eager" style={{ objectPosition: group.imagePos }} />
      </figure>
      <p className="menu-note">{group.note}</p>
      <div className="cards">
        {group.items.map((item) => (
          <article className="card" key={item.name}>
            <span className="tag">{item.tag}</span>
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <div className="card-foot"><span className="menu-price">Valor no WhatsApp</span><a href={waLink(`oi, tudo bem? queria saber o valor e a disponibilidade de ${item.name.toLowerCase()} na Gula Gula.`)} target="_blank" rel="noreferrer">Perguntar no WhatsApp</a></div>
          </article>
        ))}
      </div>
    </div>
  );
}
