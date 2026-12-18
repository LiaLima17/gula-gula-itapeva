import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WhatsIcon } from "@/components/Art";
import { waOrder } from "@/lib/site";
import "@/styles/globals.css";
export const metadata = { title: "Gula Gula Confeitaria Artesanal | Prévia", description: "Prévia conceitual do site da Gula Gula Confeitaria Artesanal de Itapeva/SP. Cardápio, encomendas e WhatsApp." };
export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR"><body>
      <Header /><main>{children}</main><Footer />
      <a className="wa-float" href={waOrder} target="_blank" rel="noreferrer" aria-label="Pedir pelo WhatsApp da Gula Gula"><WhatsIcon /></a>
    </body></html>
  );
}
