import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ortodontia | Maria Fernanda Sá",
  description:
    "Cuide do alinhamento dos dentes com tratamentos ortodônticos planejados para o seu sorriso.",
};

const benefits = [
  {
    number: "01",
    title: "Alinhamento dental",
    description:
      "Correção do posicionamento dos dentes para um sorriso mais harmônico.",
    icon: "tooth",
  },
  {
    number: "02",
    title: "Melhora da mordida",
    description:
      "Equilíbrio entre os dentes superiores e inferiores, favorecendo a função mastigatória.",
    icon: "smile",
  },
  {
    number: "03",
    title: "Saúde bucal",
    description:
      "Dentes alinhados podem facilitar a higiene e os cuidados diários.",
    icon: "heart",
  },
];

const treatments = [
  {
    number: "01",
    title: "Aparelho convencional",
    description:
      "Uma opção tradicional para corrigir o posicionamento dos dentes por meio de braquetes e fios ortodônticos.",
    image: "/images/apress-ortondontia.png",
    alt: "Detalhe de aparelho ortodôntico metálico",
  },
  {
    number: "02",
    title: "Aparelho estético",
    description:
      "Uma alternativa mais discreta, com braquetes desenvolvidos para se integrar visualmente ao sorriso.",
    image: "/images/aparelho-estetico-ortodontia.png",
    alt: "Detalhe de aparelho ortodôntico estético",
  },
  {
    number: "03",
    title: "Alinhadores transparentes",
    description:
      "Dispositivos removíveis e transparentes, planejados para promover a movimentação gradual dos dentes.",
    image: "/images/alinhador-transparent.png",
    alt: "Paciente utilizando alinhadores transparentes",
  },
];

const steps = [
  {
    number: "01",
    title: "Avaliação inicial",
    description:
      "Análise do sorriso, da mordida e das necessidades individuais.",
  },
  {
    number: "02",
    title: "Planejamento",
    description:
      "Definição da abordagem ortodôntica mais adequada para cada caso.",
  },
  {
    number: "03",
    title: "Início do tratamento",
    description:
      "Instalação do aparelho ou entrega dos alinhadores conforme o planejamento.",
  },
  {
    number: "04",
    title: "Acompanhamento",
    description:
      "Consultas periódicas para avaliar a evolução e realizar os ajustes necessários.",
  },
];

function ToothIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-9 w-9"
    >
      <path d="M10 7.5C13 4.5 17 6 20 7.5C23 6 27 4.5 30 7.5C34 11.5 30 20 28.5 25.5C27 31 25.5 35 23 35C20.5 35 21 27 20 24C19 27 19.5 35 17 35C14.5 35 13 31 11.5 25.5C10 20 6 11.5 10 7.5Z" />
    </svg>
  );
}

function SmileIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-9 w-9"
    >
      <path d="M5 15C9 8 14 7 20 13C26 7 31 8 35 15C30 24 25 29 20 29C15 29 10 24 5 15Z" />
      <path d="M10 17C14 21 26 21 30 17" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-9 w-9"
    >
      <path d="M20 34S5 25 5 14C5 5 16 3 20 12C24 3 35 5 35 14C35 25 20 34 20 34Z" />
    </svg>
  );
}

export default function OrtodontiaPage() {
  return (
    <main className="w-full overflow-hidden bg-[#FFFFFF] text-brand-green-deep">
      {/* HERO */}
      <section
        id="inicio"
        data-nav-section="inicio"
        data-header-theme="dark"
        className="relative flex min-h-[650px] items-center overflow-hidden bg-brand-green-deep lg:min-h-[min(780px,100svh)]"
      >
        <Image
          src="/images/ortondotia-hero.png"
          alt="Paciente em atendimento ortodôntico com alinhadores transparentes"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center]"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-brand-green-deep via-brand-green-deep/90 to-brand-green-deep/5" />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-32 sm:px-10 lg:px-16">
          <div className="max-w-[560px]">
            <div className="mb-5 flex items-center gap-4">
              <span className="text-xs font-semibold tracking-[0.22em] text-brand-teal">
                ORTODONTIA
              </span>
              <span className="h-px w-12 bg-brand-teal" />
            </div>

            <h1 className="text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
              Um sorriso alinhado.
              <span className="block text-brand-green-light">
                Mais confiança
              </span>
              para você.
            </h1>

            <p className="mt-6 max-w-[460px] text-base leading-7 text-white/85 sm:text-lg">
              Cuidar do alinhamento dos dentes também é cuidar da saúde, do
              equilíbrio e da harmonia do seu sorriso.
            </p>

            <Link
              href="#agendamentos"
              className="mt-8 inline-flex min-h-12 items-center gap-4 rounded-full bg-brand-green px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green-light"
            >
              Agende seu atendimento
              <span aria-hidden="true" className="text-xl">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section
        aria-labelledby="beneficios-title"
        className="bg-brand-green-deep text-white"
      >
        <div className="mx-auto grid w-full max-w-[1600px] gap-8 px-6 py-12 sm:px-10 lg:grid-cols-[1.15fr_2.85fr] lg:items-center lg:px-16 lg:py-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-brand-teal">
              BENEFÍCIOS DA ORTODONTIA
            </span>
            <h2
              id="beneficios-title"
              className="mt-3 max-w-[440px] text-2xl font-medium leading-tight tracking-[-0.025em] sm:text-3xl"
            >
              Um sorriso saudável vai além da estética.
            </h2>
          </div>

          <div className="grid gap-7 sm:grid-cols-3 lg:gap-0">
            {benefits.map((benefit, index) => (
              <article
                key={benefit.number}
                className={`${
                  index > 0
                    ? "border-t border-brand-teal pt-6 sm:border-l sm:border-t-0 sm:pt-0 sm:pl-7 lg:pl-10"
                    : ""
                }`}
              >
                <div className="mb-3 text-brand-teal">
                  {benefit.icon === "tooth" && <ToothIcon />}
                  {benefit.icon === "smile" && <SmileIcon />}
                  {benefit.icon === "heart" && <HeartIcon />}
                </div>

                <h3 className="text-base font-semibold text-[#FFFFFF]">
                  {benefit.title}
                </h3>
                <p className="mt-2 max-w-[290px] text-sm leading-5 text-[#FFFFFF]/75">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRATAMENTOS */}
      <section
        id="tratamentos"
        data-nav-section="tratamentos"
        data-header-theme="light"
        aria-labelledby="treatments-title"
        className="bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid w-full max-w-[1600px] gap-10 px-6 sm:px-10 lg:grid-cols-[0.95fr_2.7fr] lg:items-center lg:px-16">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-brand-teal">
              POSSIBILIDADES DE TRATAMENTO
            </span>

            <h2
              id="treatments-title"
              className="mt-4 max-w-[430px] text-3xl font-medium leading-tight tracking-[-0.035em] sm:text-4xl"
            >
              Diferentes caminhos para cuidar do seu sorriso.
            </h2>

            <p className="mt-5 max-w-[380px] text-base leading-7 text-[#52616A]">
              Conheça algumas opções ortodônticas. A indicação depende da
              avaliação profissional.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {treatments.map((treatment) => (
              <article
                key={treatment.number}
                className="group overflow-hidden rounded-[22px] bg-[#FFFFFF] shadow-[0_5px_24px_rgba(4,94,87,0.07)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[2/1] overflow-hidden bg-brand-teal">
                  <Image
                    src={treatment.image}
                    alt={treatment.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <span className="text-sm font-semibold text-brand-teal">
                    {treatment.number}
                  </span>

                  <h3 className="mt-1 text-lg font-semibold leading-snug text-brand-green-deep">
                    {treatment.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#52616A]">
                    {treatment.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      
      <section
        aria-labelledby="journey-title"
        className="bg-white px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
      >
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="max-w-[650px]">
            <span className="text-xs font-semibold tracking-[0.22em] text-brand-teal">
              SUA JORNADA
            </span>

            <h2
              id="journey-title"
              className="mt-4 text-3xl font-medium leading-[1.15] tracking-[-0.04em] text-brand-green-deep sm:text-4xl lg:text-5xl"
            >
              Um cuidado que acompanha cada etapa.
            </h2>

            <p className="mt-5 max-w-[540px] text-base leading-7 text-[#52616A]">
              Do primeiro contato ao acompanhamento, cada fase é planejada
              para oferecer segurança e evolução ao seu tratamento.
            </p>
          </div>

          <div className="mt-16 grid gap-11 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => (
              <article
                key={step.number}
                className="relative border-t border-[#D5E3E0] pt-7"
              >
                <span className="absolute -top-[5px] left-0 h-[10px] w-[10px] rounded-full bg-brand-teal" />

                <span className="text-sm font-semibold tracking-[0.14em] text-brand-green-dark">
                  ETAPA {step.number}
                </span>

                <h3 className="mt-6 text-[21px] font-semibold leading-snug tracking-[-0.02em] text-brand-green-deep sm:text-[22px]">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-[290px] text-[15px] leading-[1.8] text-[#52616A]">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <span className="absolute right-0 top-[-5px] hidden h-[10px] w-[10px] rounded-full bg-[#D5E3E0] lg:block" />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AGENDAMENTO */}
      <section
        id="agendamentos"
        data-nav-section="agendamentos"
        data-header-theme="dark"
        aria-labelledby="booking-title"
        className="px-4 pb-20 sm:px-8 sm:pb-24 lg:px-10"
      >
        <div className="relative mx-auto grid max-w-[1800px] overflow-hidden rounded-[28px] bg-brand-green-deep text-white lg:min-h-[430px] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative min-h-[280px] lg:min-h-[430px]">
            <Image
              src="/images/Sorriso-agendament.png"
              alt="Paciente sorrindo em uma clínica odontológica"
              fill
              sizes="(max-width: 1023px) 100vw, 45vw"
              className="object-cover object-[left_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-green-deep/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-brand-green-deep" />
          </div>

          <div className="relative flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-16 xl:px-20">
            <span className="text-xs font-semibold tracking-[0.22em] text-brand-teal">
              SEU PRÓXIMO PASSO
            </span>

            <h2
              id="booking-title"
              className="mt-5 max-w-xl text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl"
            >
              Seu novo sorriso começa com uma avaliação.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
              Agende sua consulta e descubra o tratamento ideal para
              transformar seu sorriso com cuidado e acompanhamento
              personalizado.
            </p>

            <Link
              href="/#agendamentos"
              className="mt-8 inline-flex min-h-12 w-fit items-center gap-4 rounded-full bg-brand-green px-7 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-green-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green-light"
            >
              Agende sua consulta
              <span aria-hidden="true" className="text-xl">
                →
              </span>
            </Link>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-xs text-brand-teal">
              <span>Atendimento especializado</span>
              <span>Tecnologia e precisão</span>
              <span>Cuidado personalizado</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}