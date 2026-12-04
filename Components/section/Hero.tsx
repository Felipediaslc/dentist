import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="inicio"
      data-nav-section="inicio"
      data-header-theme="dark"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(560px,min(calc(100svh_-_16px),960px))] overflow-hidden rounded-[24px] bg-[#17201f] sm:min-h-[max(680px,min(calc(100svh_-_32px),960px))] sm:rounded-[36px] lg:rounded-[40px] 2xl:h-[calc(100svh-1px)] 2xl:max-h-[960px] min-[1700px]:h-[57vw]! min-[1700px]:max-h-none!"
    >
      <Image
        src="/images/hero-nanda.png"
        alt="Consultório odontológico moderno com parede grafite e cadeira verde-petróleo"
        fill
        preload
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover object-[30%_center] sm:object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,18,17,0.70)_0%,rgba(10,18,17,0.45)_38%,rgba(10,18,17,0)_72%),linear-gradient(180deg,rgba(10,18,17,0.35)_0%,rgba(10,18,17,0)_26%),radial-gradient(ellipse_at_0%_50%,rgba(10,18,17,0.4)_0%,rgba(10,18,17,0)_38%)]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,18,17,0.7)_0%,rgba(10,18,17,0.6)_55%,rgba(10,18,17,0.15)_100%)] sm:hidden"
      />

      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1600px] items-stretch px-6 pt-28 pb-32 max-sm:[@media(max-height:700px)]:pt-24 max-sm:[@media(max-height:700px)]:pb-8 sm:px-12 sm:pt-32 sm:pb-12 lg:pt-[min(20svh,192px)] lg:pb-[min(9svh,86px)] xl:px-24 min-[1700px]:max-w-none! min-[1700px]:px-[6.25vw]! min-[1700px]:pt-[20svh]! min-[1700px]:pb-[9svh]!">
        <div className="flex w-full max-w-[720px] flex-col max-sm:items-center max-sm:justify-center max-sm:[@media(max-height:700px)]:justify-start max-sm:text-center min-[1700px]:max-w-[39vw]!">
          <div className="max-sm:w-full">
            <p className="mb-6 font-heading text-[13px] max-[360px]:text-[11px] max-[360px]:tracking-[0.14em] font-semibold uppercase tracking-[0.2em] text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.5)] sm:mb-8 sm:text-xs sm:tracking-[0.22em] lg:text-sm min-[1700px]:mb-[2.2vw]! min-[1700px]:text-[0.911vw]!">
              Seu sorriso,
              <span className="text-brand-green-light"> nossa prioridade</span>
            </p>

            <h1
              id="hero-title"
              className="w-full max-sm:mx-auto max-w-[290px] max-sm:[@media(max-height:700px)]:max-w-[170px] sm:max-w-[clamp(260px,28vw,540px)]"
            >
              <Image
                src="/images/logo-vertical.png"
                alt="Maria Fernanda Sá — Odontologia"
                width={420}
                height={560}
                priority
                className="h-auto w-full object-contain brightness-[1.4] saturate-[1.1] drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]"
              />
            </h1>
          </div>

          <div className="mt-0 max-sm:w-full">
            <p className="mt-6 max-sm:[@media(max-height:700px)]:mt-4 max-w-[620px] text-pretty max-sm:text-balance text-[16px] max-sm:[@media(max-height:700px)]:text-[13px] font-normal leading-[1.8] tracking-normal text-white [text-shadow:0_1px_14px_rgba(0,0,0,0.55)] sm:mt-8 sm:text-base lg:mt-[42px] lg:text-[16px] lg:leading-[1.8] min-[1700px]:mt-[3vw]! min-[1700px]:max-w-[36.46vw]! min-[1700px]:text-[1.172vw]!">
              <span className="sm:block">
                Experimente um cuidado odontológico pensado para você.
              </span>{" "}
              <span className="sm:block">
                Um sorriso mais saudável começa com conforto, confiança,{" "}
                <span className="sm:block">e uma equipe que se importa.</span>
              </span>
            </p>

            <Link
              href="#appointment"
              className="group mt-8 max-sm:[@media(max-height:700px)]:mt-6 inline-flex min-h-[64px] w-full max-w-[380px] items-center justify-center gap-5 rounded-full bg-white px-8 text-[16px] font-semibold text-[#17201f] shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:bg-brand-green-soft hover:shadow-[0_14px_36px_rgba(0,0,0,0.20)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green motion-reduce:transition-none sm:mt-8 sm:min-h-[60px] sm:w-auto sm:min-w-[250px] sm:text-[15px] min-[1700px]:mt-[2.5vw]! min-[1700px]:min-h-[3.906vw]! min-[1700px]:min-w-[16.28vw]! min-[1700px]:gap-[1.302vw]! min-[1700px]:px-[2.083vw]! min-[1700px]:text-[0.977vw]!"
            >
              Agendar consulta
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none min-[1700px]:size-[1.302vw]!"
              >
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}