import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { SVGProps } from "react";

export const metadata: Metadata = {
  title: "Prevenção e Check-up | Maria Fernanda Sá",
  description:
    "Cuide da sua saúde bucal com avaliações odontológicas preventivas, acompanhamento profissional e orientações personalizadas na Maria Fernanda Sá.",
};

type IconName =
  | "shield"
  | "tooth"
  | "clock"
  | "smile"
  | "search"
  | "clean"
  | "clipboard"
  | "calendar";

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
};

function LineIcon({ name, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {name === "shield" && (
        <>
          <path d="M24 4 7 11v12c0 10 7 17 17 21 10-4 17-11 17-21V11L24 4Z" />
          <path d="m16 24 5 5 11-12" />
        </>
      )}

      {name === "tooth" && (
        <>
          <path d="M14 7c-6 0-9 5-8 12 1 6 4 9 5 16 .5 4 4 5 6 1l4-10c1-2 3-2 4 0l4 10c2 4 5 3 6-1 1-7 4-10 5-16 1-7-2-12-8-12-4 0-7 2-9 2s-5-2-9-2Z" />
          <path d="M35 8c3 1 5 3 6 6" />
          <path d="m35 5 4 1-1 4" />
        </>
      )}

      {name === "clock" && (
        <>
          <circle cx="24" cy="24" r="19" />
          <path d="M24 12v13l9 6" />
        </>
      )}

      {name === "smile" && (
        <>
          <circle cx="24" cy="24" r="19" />
          <path d="M16 29c2 4 5 6 8 6s6-2 8-6" />
          <path d="M17 18h.1M31 18h.1" strokeWidth="3" />
        </>
      )}

      {name === "search" && (
        <>
          <path d="M14 7c-6 0-9 5-8 12 1 6 4 9 5 16 .5 4 4 5 6 1l4-10c1-2 3-2 4 0l4 10c2 4 5 3 6-1 1-7 4-10 5-16 1-7-2-12-8-12-4 0-7 2-9 2s-5-2-9-2Z" />
          <circle cx="35" cy="34" r="8" />
          <path d="m41 40 4 4" />
        </>
      )}

      {name === "clean" && (
        <>
          <path d="M9 13c5-4 9-4 15 0s10 4 15 0" />
          <path d="M9 19c5-4 9-4 15 0s10 4 15 0" />
          <path d="M9 25c5-4 9-4 15 0s10 4 15 0" />
          <path d="M13 31c3 5 7 8 11 8s8-3 11-8" />
          <path d="M24 5v4M20 7h8" />
        </>
      )}

      {name === "clipboard" && (
        <>
          <rect x="10" y="8" width="28" height="35" rx="3" />
          <path d="M18 8V5h12v3" />
          <path d="m16 20 3 3 5-6M27 21h6" />
          <path d="m16 32 3 3 5-6M27 33h6" />
        </>
      )}

      {name === "calendar" && (
        <>
          <rect x="6" y="9" width="36" height="33" rx="4" />
          <path d="M15 5v8M33 5v8M6 18h36" />
          <path d="m17 29 5 5 10-10" />
        </>
      )}
    </svg>
  );
}

const benefits = [
  {
    title: "Previne cáries e doenças gengivais",
    icon: "shield" as const,
  },
  {
    title: "Mantém seu sorriso sempre saudável",
    icon: "tooth" as const,
  },
  {
    title: "Evita tratamentos mais complexos",
    icon: "clock" as const,
  },
  {
    title: "Contribui para sua qualidade de vida",
    icon: "smile" as const,
  },
];

const steps = [
  {
    number: "01",
    title: "Avaliação odontológica",
    icon: "search" as const,
  },
  {
    number: "02",
    title: "Limpeza profissional",
    icon: "clean" as const,
  },
  {
    number: "03",
    title: "Orientações personalizadas",
    icon: "clipboard" as const,
  },
  {
    number: "04",
    title: "Acompanhamento regular",
    icon: "calendar" as const,
  },
];

export default function PrevencaoPage() {
  return (
    <main className="mx-auto w-full max-w-[1920px] overflow-x-clip bg-white text-brand-green-deep">
      <section
        aria-labelledby="prevencao-title"
        data-header-theme="dark"
        className="relative isolate flex min-h-[600px] items-center overflow-hidden bg-brand-green-deep sm:min-h-[660px] lg:min-h-[min(760px,90svh)]"
      >
        <Image
          src="/images/prevencao-checkup-hero.jpg"
          alt="Paciente durante uma avaliação odontológica preventiva"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-[62%_center]"
        />

        <div className="absolute inset-0 -z-10 bg-brand-green-deep/60 lg:bg-transparent lg:bg-linear-to-r lg:from-brand-green-deep lg:via-brand-green-deep/65 lg:to-transparent" />

        <div className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em] text-brand-teal">
              Prevenção e Check-up
              <span className="h-px w-12 bg-brand-teal" />
            </p>

            <h1
              id="prevencao-title"
              className="font-heading mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Cuidar hoje é
              <span className="block text-brand-green-light">
                sorrir sempre.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
              O check-up odontológico é essencial para prevenir problemas,
              manter sua saúde bucal em dia e garantir um sorriso ainda
              mais bonito.
            </p>

            <Link
              href="/#agendamento"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-brand-green px-7 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-green-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green-light"
            >
              Agende seu check-up
              <span aria-hidden="true" className="ml-3 text-lg">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section
        data-header-theme="light"
        aria-labelledby="conheca-title"
        className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-10 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-12 lg:py-12"
      >
        <div className="relative aspect-[1.65] w-full overflow-hidden rounded-2xl">
          <Image
            src="/images/exame-dentist.png"
            alt="Dentista realizando avaliação odontológica em uma paciente"
            fill
            sizes="(min-width: 1280px) 572px, (min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">
            Conheça o tratamento
            <span className="h-px w-10 bg-brand-teal" />
          </p>

          <h2
            id="conheca-title"
            className="font-heading mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
          >
            Prevenção é o segredo
            <span className="block">
              de um sorriso saudável.
            </span>
          </h2>

          <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#52616A] sm:text-base">
            <p>
              O check-up odontológico permite avaliar a saúde bucal de
              forma completa, identificar possíveis problemas e tratá-los
              no início, evitando complicações maiores e tratamentos mais
              complexos.
            </p>

            <p>
              Com avaliações periódicas, o profissional acompanha as
              condições dos dentes e gengivas e orienta os cuidados mais
              adequados para cada paciente.
            </p>
          </div>
        </div>
      </section>

      <section
        data-header-theme="light"
        aria-labelledby="beneficios-title"
        className="px-6 pb-8 sm:px-8 lg:px-12"
      >
        <div className="mx-auto grid max-w-7xl gap-6 rounded-3xl bg-brand-green-soft p-5 sm:p-8 lg:grid-cols-[1.1fr_3fr] lg:items-center lg:gap-5 lg:px-7 lg:py-7">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">
              Benefícios
              <span className="h-px w-10 bg-brand-teal" />
            </p>

            <h2
              id="beneficios-title"
              className="font-heading mt-3 text-2xl font-semibold leading-tight sm:text-3xl"
            >
              Por que fazer
              <span className="block">um check-up?</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-0">
            {benefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className={`flex flex-col items-center justify-start px-3 text-center ${
                  index > 0 ? "lg:border-l lg:border-[#D5E3E0]" : ""
                }`}
              >
                <LineIcon
                  name={benefit.icon}
                  className="size-11 text-brand-teal sm:size-12"
                />

                <h3 className="mt-3 max-w-[180px] text-sm font-medium leading-snug text-brand-green-deep sm:text-base lg:text-sm xl:text-base">
                  {benefit.title}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="como-funciona-title"
        className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 sm:px-8 lg:grid-cols-[1.1fr_2fr] lg:gap-12 lg:px-12 lg:py-16"
      >
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">
            Como funciona
            <span className="h-px w-10 bg-brand-teal" />
          </p>

          <h2
            id="como-funciona-title"
            className="font-heading mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-3xl xl:text-4xl"
          >
            Um atendimento completo e personalizado.
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#52616A] sm:text-base">
            Durante o check-up, realizamos uma avaliação detalhada,
            com limpeza, orientação personalizada e, se necessário,
            exames complementares.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 sm:gap-x-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="flex flex-col items-center text-center"
            >
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand-teal text-xs font-semibold text-white">
                {step.number}
              </span>

              <LineIcon
                name={step.icon}
                className="mt-3 size-12 text-brand-teal sm:size-14"
              />

              <h3 className="mt-3 max-w-[150px] text-sm font-medium leading-snug text-brand-green-deep sm:text-base">
                {step.title}
              </h3>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}