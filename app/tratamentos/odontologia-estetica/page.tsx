import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Odontologia Estética | Maria Fernanda Sá",
  description:
    "Valorize a beleza natural do seu sorriso com tratamentos odontológicos estéticos personalizados na Maria Fernanda Sá.",
};

function DiamondIcon() {
  return (
    <svg className="h-full w-full" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 17 16 6h16l8 11-16 25L8 17Z" />
      <path d="M8 17h32M16 6l8 36 8-36M16 6l-8 11m24-11 8 11" />
    </svg>
  );
}

function SmileIcon() {
  return (
    <svg className="h-full w-full" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="24" cy="24" r="19" />
      <path d="M16 29c2 4 5 6 8 6s6-2 8-6" />
      <path d="M17 19h.01M31 19h.01" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className="h-full w-full" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m24 4 6.2 12.6 13.9 2-10.1 9.8 2.4 13.8L24 31.7l-12.4 6.5L14 24.4 3.9 14.6l13.9-2L24 4Z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg className="h-full w-full" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 41S5 29 5 16C5 8 15 3 24 14 33 3 43 8 43 16c0 13-19 25-19 25Z" />
    </svg>
  );
}

function ConversationIcon() {
  return (
    <svg className="h-full w-full" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 10c0-4 4-7 9-7h14c5 0 9 3 9 7v12c0 4-4 7-9 7H17l-9 7v-9c-2-1-3-3-3-5V10Z" />
      <path d="M25 22h10c5 0 8 3 8 7v7c0 2-1 4-3 5v5l-7-5h-8c-5 0-8-3-8-7" />
    </svg>
  );
}

function ToothIcon() {
  return (
    <svg className="h-full w-full" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 8c-5-4-13-3-16 3-4 8 2 17 5 25 2 6 5 8 7 3l3-10 3 10c2 5 5 3 7-3 3-8 9-17 5-25-3-6-11-7-14-3Z" />
      <path d="m34 5 2-3m4 8 4-1m-8 5 3 3" />
    </svg>
  );
}

function ImplantIcon() {
  return (
    <svg className="h-full w-full" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 7c4-4 9-2 13 1 4-3 9-5 13-1 5 5 2 13 0 17-2 4-4 4-6 1l-7-1-7 1c-2 3-4 3-6-1-2-4-5-12 0-17Z" />
      <path d="M18 27v5h12v-5m-11 5v4h10v-4m-9 4v4h8v-4m-7 4v3h6v-3" />
    </svg>
  );
}

const benefits: { title: string; icon: ReactNode }[] = [
  { title: "Sorriso mais harmonioso", icon: <DiamondIcon /> },
  { title: "Autoestima renovada", icon: <SmileIcon /> },
  { title: "Resultados naturais", icon: <StarIcon /> },
  { title: "Bem-estar em todas as fases", icon: <HeartIcon /> },
];

const steps: { number: string; title: string; icon: ReactNode }[] = [
  { number: "1", title: "Avaliação personalizada", icon: <ConversationIcon /> },
  { number: "2", title: "Planejamento do tratamento", icon: <ToothIcon /> },
  { number: "3", title: "Realização do procedimento", icon: <ImplantIcon /> },
  { number: "4", title: "Acompanhamento contínuo", icon: <SmileIcon /> },
];

export default function OdontologiaEsteticaPage() {
  return (
    <main className="mx-auto w-full max-w-[1920px] overflow-x-clip bg-white text-brand-green-deep">
      <section
        aria-labelledby="estetica-title"
        data-header-theme="dark"
        className="relative isolate flex min-h-[650px] items-center overflow-hidden bg-brand-green-deep sm:min-h-[720px] lg:min-h-[min(900px,100svh)]"
      >
        <Image
          src="/images/hero-estetico.png"
          alt="Mulher negra sorrindo durante uma avaliação odontológica estética"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-[50%_0%]"
        />

        <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand-green-deep/90 via-brand-green-deep/70 to-brand-green-deep/40 lg:via-brand-green-deep/50 lg:to-brand-green-deep/0" />

        <div className="mx-auto w-full max-w-7xl px-6 py-28 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
          <div className="max-w-[620px]">
            <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em] text-brand-teal  sm:text-sm">
              Odontologia Estética
              <span className="h-px w-14 bg-brand-teal" />
            </p>

            <h1
              id="estetica-title"
              className="font-heading mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Um sorriso ainda
              <span className="block text-brand-green-light">mais bonito.</span>
            </h1>

            <p className="mt-6 max-w-[490px] text-base leading-relaxed text-white/90 sm:text-lg">
              A odontologia estética valoriza sua beleza natural, com
              tratamentos modernos e resultados que harmonizam com o seu rosto.
            </p>

            <Link
              href="/#agendamentos"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand-green px-7 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-brand-green-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green-light"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18M8 14h3m-3 3h3" />
              </svg>
              Agende seu atendimento
              <span aria-hidden="true" className="text-lg">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="conheca-estetica-title"
        className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-10 lg:px-12 lg:py-20"
      >
        <div className="relative aspect-[1.62] overflow-hidden rounded-[22px]">
          <Image
            src="/images/trataments-estetica.jpg"
            alt="Detalhe do sorriso de uma paciente durante avaliação estética"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="lg:pl-2">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-teal sm:text-sm">
            Conheça o tratamento
            <span className="h-px w-12 bg-brand-teal" />
          </p>

          <h2
            id="conheca-estetica-title"
            className="font-heading mt-4 text-3xl font-semibold leading-[1.12] tracking-tight text-brand-green-deep sm:text-4xl"
          >
            Estética que valoriza
            <span className="block">o que há de melhor em você.</span>
          </h2>

          <p className="mt-5 text-[15px] leading-relaxed text-[#52616A] sm:text-base">
            A odontologia estética reúne técnicas avançadas para melhorar a
            aparência do seu sorriso, corrigindo imperfeições, clareando dentes
            e harmonizando o sorriso de forma natural.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="beneficios-estetica-title"
        className="px-6 pb-14 sm:px-8 lg:px-12 lg:pb-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 overflow-hidden rounded-[24px] bg-brand-green-deep px-5 py-7 sm:px-7 lg:grid-cols-[1.25fr_repeat(4,1fr)] lg:items-center lg:px-6 lg:py-7">
          <div className="col-span-2 flex flex-col justify-center pb-6 lg:col-span-1 lg:pb-0 lg:pr-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-teal sm:text-sm">
              Benefícios
            </p>

            <h2
              id="beneficios-estetica-title"
              className="font-heading mt-3 max-w-[260px] text-2xl font-semibold leading-tight text-white sm:text-3xl"
            >
              Mais confiança em cada sorriso.
            </h2>
          </div>

          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`flex min-h-[116px] flex-col items-center justify-center border-white/20 px-3 py-5 text-center lg:border-l ${
                index % 2 === 1 ? "border-l" : ""
              }`}
            >
              <div className="size-12 text-brand-teal sm:size-14">
                {benefit.icon}
              </div>

              <p className="mt-3 max-w-[145px] text-sm leading-snug text-[#FFFFFF] sm:text-base">
                {benefit.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="processo-estetica-title"
        className="mx-auto max-w-7xl px-6 pb-20 pt-2 sm:px-8 lg:px-12 lg:pb-28"
      >
        <div className="grid gap-10 lg:grid-cols-[1.05fr_2fr] lg:items-center lg:gap-12">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-teal sm:text-sm">
              Como funciona
              <span className="h-px w-12 bg-brand-teal" />
            </p>

            <h2
              id="processo-estetica-title"
              className="font-heading mt-4 text-3xl font-semibold leading-[1.12] tracking-tight text-brand-green-deep sm:text-4xl"
            >
              Um processo simples para grandes mudanças.
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#52616A] sm:text-base">
              O tratamento é personalizado de acordo com suas necessidades e
              objetivos, com planejamento cuidadoso em cada etapa.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-4 sm:gap-3">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-brand-teal text-sm font-semibold text-[#FFFFFF]">
                  {step.number}
                </span>

                <div className="mt-3 size-12 text-brand-teal sm:size-14">
                  {step.icon}
                </div>

                <p className="mt-3 max-w-[145px] text-sm leading-snug text-brand-teal sm:text-base">
                  {step.title}
                </p>

                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-[-13px] top-[58px] hidden text-2xl font-light text-brand-teal sm:block"
                  >
                    ›
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}