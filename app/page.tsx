import type { Metadata } from "next";

import Hero from "@/Components/section/Hero";
import About from "@/Components/section/About";
import Treatments from "@/Components/section/Treatments";
import Agendamento from "@/Components/section/Agendamento";

export const metadata: Metadata = {
  title: "Odontologia Integrada e Atendimento Humanizado",
  description:
    "Conheça a Idea Odont. Cuidado odontológico humanizado, tecnologia e tratamentos personalizados para cuidar da saúde e transformar seu sorriso.",
  openGraph: {
    title: "Idea Odont | Odontologia Integrada",
    description:
      "Cuidado odontológico humanizado, tecnologia e tratamentos personalizados para cuidar da saúde e transformar seu sorriso.",
    url: "/",
    siteName: "Idea Odont",
    locale: "pt_BR",
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[1920px]">
      <section
        id="inicio"
        data-nav-section="inicio"
        data-header-theme="dark"
      >
        <Hero />
      </section>

      <section
        id="about"
        data-nav-section="about"
        data-header-theme="dark"
      >
        <About />
      </section>

      <section
        id="tratamentos"
        data-nav-section="tratamentos"
        data-header-theme="light"
      >
        <Treatments />
      </section>

      <section
        id="agendamentos"
        data-nav-section="agendamentos"
        data-header-theme="dark"
      >
        <Agendamento />
      </section>
    </main>
  );
}