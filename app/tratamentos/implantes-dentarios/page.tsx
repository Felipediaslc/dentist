import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Implantes Dentários | Maria Fernanda Sá",
  description:
    "Recupere a função, a segurança e a naturalidade do seu sorriso com implantes dentários planejados de forma personalizada na Maria Fernanda Sá — Odontologia.",
};

function ShieldIcon() {
  return (
    <svg className="h-full w-full" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 4 40 10v12c0 11-7 18-16 22C15 40 8 33 8 22V10l16-6Z" />
      <path d="m16 24 5 5 11-12" />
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

function ToothIcon() {
  return (
    <svg className="h-full w-full" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 8c-5-4-13-3-16 3-4 8 2 17 5 25 2 6 5 8 7 3l3-10 3 10c2 5 5 3 7-3 3-8 9-17 5-25-3-6-11-7-14-3Z" />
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

function ImplantIcon() {
  return (
    <svg className="h-full w-full" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 7c4-4 9-2 13 1 4-3 9-5 13-1 5 5 2 13 0 17-2 4-4 4-6 1l-7-1-7 1c-2 3-4 3-6-1-2-4-5-12 0-17Z" />
      <path d="M18 27v5h12v-5m-11 5v4h10v-4m-9 4v4h8v-4m-7 4v3h6v-3" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="h-full w-full" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="24" cy="24" r="19" />
      <path d="m15 24 6 6 12-13" />
    </svg>
  );
}

const benefits: { title: string; icon: ReactNode }[] = [
  { title: "Mais segurança ao mastigar", icon: <ShieldIcon /> },
  { title: "Sorriso com naturalidade", icon: <SmileIcon /> },
  { title: "Preservação da estrutura óssea", icon: <ToothIcon /> },
  { title: "Mais qualidade de vida", icon: <HeartIcon /> },
];

const steps: { number: string; title: string; icon: ReactNode }[] = [
  { number: "1", title: "Avaliação personalizada", icon: <ConversationIcon /> },
  { number: "2", title: "Planejamento do implante", icon: <ToothIcon /> },
  { number: "3", title: "Procedimento cirúrgico", icon: <ImplantIcon /> },
  { number: "4", title: "Acompanhamento contínuo", icon: <CheckIcon /> },
];

export default function ImplantesDentariosPage() {
  return (
    <main className="mx-auto w-full max-w-[1920px] overflow-x-clip bg-[#FFFFFFFF] text-brand-green-deep">

      {/* HERO */}
      <section
        aria-labelledby="implantes-title"
        data-header-theme="dark"
        className="relative isolate flex min-h-[590px] items-center overflow-hidden bg-brand-green-deep sm:min-h-[650px] lg:min-h-[min(760px,88svh)]"
      >
        <Image
          src="/images/hero-implante.png"
          alt="Paciente sorrindo durante uma avaliação odontológica para implantes dentários"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-[70%_center]"
        />

        {/* Overlay: vertical no mobile, horizontal a partir do sm */}
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-brand-green-deep/85 via-brand-green-deep/70 to-brand-green-deep/60 sm:bg-linear-to-r sm:from-brand-green-deep/90 sm:via-brand-green-deep/55 sm:to-brand-green-deep/10" />

        <div className="mx-auto w-full max-w-7xl px-6 py-28 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
          <div className="max-w-[620px] xl:max-w-[760px]">
            <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em] text-brand-teal sm:text-sm">
              Implantes Dentários
              <span className="h-px w-14 bg-brand-teal" />
            </p>

            <h1
              id="implantes-title"
              className="font-heading mt-6 text-balance text-[2rem] font-semibold leading-[1.05] tracking-tight text-white min-[400px]:text-4xl sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Recupere seu sorriso.
              <span className="block text-brand-green-light">
                Recupere sua confiança.
              </span>
            </h1>

            <p className="mt-6 max-w-[490px] text-base leading-relaxed text-white/90 sm:text-lg">
              Os implantes dentários ajudam a recuperar a função e a estética
              do sorriso, trazendo mais segurança, conforto e naturalidade
              para o seu dia a dia.
            </p>

            <Link
              href="/#agendamentos"
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-brand-green px-5 text-center text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-green-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green-light sm:w-auto sm:px-7"
            >
              <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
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
        aria-labelledby="conheca-implantes-title"
        data-header-theme="light"
        className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-10 lg:px-12 lg:py-20"
      >
        <div className="relative mx-auto aspect-[1.62] w-full max-w-2xl overflow-hidden rounded-[22px] lg:max-w-none">
          <Image
            src="/images/model-implante.png"
            alt="Modelo odontológico demonstrando um implante dentário"
            fill
            sizes="(min-width: 1024px) 50vw, (min-width: 640px) 672px, 100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="mx-auto w-full max-w-2xl lg:max-w-none lg:pl-2">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-teal  sm:text-sm">
            Conheça o tratamento
            <span className="h-px w-12 bg-brand-teal" />
          </p>

          <h2
            id="conheca-implantes-title"
            className="font-heading mt-4 text-3xl font-semibold leading-[1.12] tracking-tight text-[#000000] sm:text-4xl"
          >
            Tecnologia e cuidado para
            <span className="block">reconstruir seu sorriso.</span>
          </h2>

          <p className="mt-5 text-[15px] leading-relaxed text-[#52616A] sm:text-base">
            Os implantes dentários são estruturas instaladas no osso para
            substituir a raiz de dentes perdidos. Após a avaliação e o
            planejamento individual, eles podem receber próteses que
            devolvem a função mastigatória e a aparência natural do sorriso.
          </p>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section
        aria-labelledby="beneficios-implantes-title"
        data-header-theme="light"
        className="px-6 pb-14 sm:px-8 lg:px-12 lg:pb-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 overflow-hidden rounded-[24px] bg-brand-green-deep px-4 py-7 sm:px-7 lg:grid-cols-[1.25fr_repeat(4,1fr)] lg:items-center lg:px-6 lg:py-7">
          <div className="col-span-2 flex flex-col justify-center pb-6 lg:col-span-1 lg:pb-0 lg:pr-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-teal sm:text-sm">
              Benefícios
            </p>

            <h2
              id="beneficios-implantes-title"
              className="font-heading mt-3 max-w-[260px] text-balance text-2xl font-semibold leading-tight text-white sm:max-w-none sm:text-3xl lg:max-w-[260px] lg:text-2xl xl:text-3xl"
            >
              Mais confiança em cada detalhe.
            </h2>
          </div>

          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`flex min-h-[116px] flex-col items-center justify-center border-t border-brand-teal px-2 py-5 text-center lg:border-l lg:border-t-0 lg:px-3 ${
                index % 2 === 0 ? "border-r lg:border-r-0" : ""
              }`}
            >
              <div className="size-12 text-brand-teal sm:size-14">
                {benefit.icon}
              </div>

              <p className="mt-3 max-w-[145px] text-sm leading-snug text-[#FFFFFF] xl:text-base">
                {benefit.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESSO */}
      <section
        aria-labelledby="processo-implantes-title"
        data-header-theme="light"
        className="mx-auto max-w-7xl px-6 pb-20 pt-2 sm:px-8 lg:px-12 lg:pb-28"
      >
        <div className="grid gap-10 lg:grid-cols-[1.05fr_2fr] lg:items-center lg:gap-12">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-teal sm:text-sm">
              Como funciona
              <span className="h-px w-12 bg-brand-teal" />
            </p>

            <h2
              id="processo-implantes-title"
              className="font-heading mt-4 text-3xl font-semibold leading-[1.12] tracking-tight text-brand-green-deep sm:text-4xl"
            >
              Um planejamento cuidadoso em cada etapa.
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#52616A] sm:text-base">
              Cada tratamento começa com uma avaliação individual. O
              planejamento considera as condições de saúde, a estrutura óssea
              e as necessidades de cada paciente.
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

                <div className="mt-3 size-12 text-brand-green sm:size-14">
                  {step.icon}
                </div>

                <p className="mt-3 max-w-[145px] text-sm leading-snug text-brand-teal sm:text-base">
                  {step.title}
                </p>

                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-[-13px] top-[58px] hidden text-2xl font-light text-[#A5B4B8] sm:block"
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