import { Hero } from "@/components/sections/Hero";
import { Cartelera } from "@/components/sections/Cartelera";
import { Eventos } from "@/components/sections/Eventos";
import { Cumpleanos } from "@/components/sections/Cumpleanos";
import { Galeria } from "@/components/sections/Galeria";
import { PorQueElegir } from "@/components/sections/PorQueElegir";
import { ArriendoLocal } from "@/components/sections/ArriendoLocal";
import { Nosotros } from "@/components/sections/Nosotros";
import { Testimonios } from "@/components/sections/Testimonios";
import { FiestaRetro } from "@/components/sections/FiestaRetro";
import { FAQ } from "@/components/sections/FAQ";
import { Contacto } from "@/components/sections/Contacto";
import { FaqJsonLd } from "@/components/ui/FaqJsonLd";
import { faqItems } from "@/data/faq";

/** Orden pensado para quien llega desde un anuncio: qué hay, cuánto vale, cómo es, cómo llegar. */
export default function HomePage() {
  return (
    <>
      <FaqJsonLd items={faqItems} />
      <Hero />
      <div className="divider-gradient" />
      <Cartelera />
      <Cumpleanos />
      <PorQueElegir />
      <Galeria />
      <ArriendoLocal />
      <Eventos />
      <Nosotros />
      <Testimonios />
      <FiestaRetro />
      <FAQ />
      <Contacto />
    </>
  );
}
