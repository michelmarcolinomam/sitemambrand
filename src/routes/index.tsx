import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problema } from "@/components/Problema";
import { CicloDeMarca } from "@/components/CicloDeMarca";
import { Services } from "@/components/Services";
import { Observando } from "@/components/Observando";
import { Repertorio } from "@/components/Repertorio";
import { Historias } from "@/components/Historias";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MAM Brand | Assessoria estratégica de branding em Maringá" },
      {
        name: "description",
        content:
          "Sua marca diz uma coisa e o cliente entende outra? A MAM mede essa distância com o Brand Gap e conduz projetos de branding e rebranding há mais de 13 anos.",
      },
      {
        property: "og:title",
        content: "MAM Brand | Assessoria estratégica de branding em Maringá",
      },
      {
        property: "og:description",
        content:
          "Sua marca diz uma coisa e o cliente entende outra? A MAM mede essa distância com o Brand Gap e conduz projetos de branding e rebranding há mais de 13 anos.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Navbar />
      <main>
        <Hero />
        <Problema />
        <Repertorio />
        <Services />
        <Observando />
        <CicloDeMarca />
        <Historias />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
