export function Heart({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.6 2.2 5 5.6 5c2 0 3.4 1.1 4.4 2.6l2 3 2-3C15 6.1 16.4 5 18.4 5c3.4 0 5.2 3.6 3.6 6.7C19.5 16.1 12 21 12 21Z" transform="scale(.92) translate(1 0)"/></svg>
  );
}
export function CakeArt() {
  return (
    <svg viewBox="0 0 520 460" role="img" aria-label="Ilustração de bolo de camadas com cereja" className="cake-art">
      <ellipse cx="260" cy="408" rx="205" ry="26" fill="#e9cdb8"/>
      <ellipse cx="260" cy="396" rx="185" ry="22" fill="#fff7ec"/>
      <path d="M105 392v-92c0-14 12-24 26-24h258c14 0 26 10 26 24v92c0 10-8 14-18 14H123c-10 0-18-4-18-14Z" fill="#5a3423"/>
      <path d="M105 318c34 22 52-14 84 4s48-16 80 0 50-18 82-2 44-12 64 4v-24c0-14-12-24-26-24H131c-14 0-26 10-26 24v18Z" fill="#f6dfc9"/>
      <path d="M140 276v-66c0-14 12-24 26-24h188c14 0 26 10 26 24v66c0 10-8 14-18 14H158c-10 0-18-4-18-14Z" fill="#8a4b2e"/>
      <path d="M140 222c28 18 44-12 70 2s42-14 68 0 44-14 70-2 24-8 32 2v-14c0-14-12-24-26-24H166c-14 0-26 10-26 24v12Z" fill="#f9e8d7"/>
      <path d="M178 186v-48c0-14 12-24 26-24h112c14 0 26 10 26 24v48c0 10-8 14-18 14H196c-10 0-18-4-18-14Z" fill="#c49a3f"/>
      <path d="M178 150c24 14 36-10 58 0s38-12 60 0 34-10 46 0v-12c0-14-12-24-26-24H204c-14 0-26 10-26 24v12Z" fill="#fff3e4"/>
      <path d="M260 114c-2-22 8-38 28-48" fill="none" stroke="#5a3423" strokeWidth="7" strokeLinecap="round"/>
      <circle cx="260" cy="104" r="24" fill="#211812"/>
      <circle cx="251" cy="96" r="7" fill="#e7d7ba"/>
      {[150,205,260,315,370].map((x,i)=>(<circle key={x} cx={x} cy={356+(i%2)*10} r="9" fill={i%2?"#f3d9cf":"#d99a63"}/>))}
      {[190,260,330].map((x)=>(<path key={x} d={`M${x} 252c-7-8-20-3-20 6 0 8 11 13 20 20 9-7 20-12 20-20 0-9-13-14-20-6Z`} fill="#f6dfc9"/>))}
    </svg>
  );
}
export function WhatsIcon({ className = "" }) {
  return (<svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1Z"/></svg>);
}
