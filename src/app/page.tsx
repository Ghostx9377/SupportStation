import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type NavItem = { href: string; label: string };
type CardProps = { title: string; description: string; icon?: ReactNode };

function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>;
}

function SectionHeading({
  kicker,
  title,
  subtitle,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8 text-center sm:mb-10 sm:text-left">
      {kicker ? <p className="text-sm font-semibold text-emerald-700">{kicker}</p> : null}
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-3 text-base text-slate-600">{subtitle}</p> : null}
    </div>
  );
}

function CategoryCard({ title, description, icon }: CardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="mt-1 grid h-10 w-10 place-items-center rounded-full bg-emerald-50 text-emerald-700">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
        </div>
      </div>
    </article>
  );
}

function ValueCard({ title, description }: { title: string; description: string }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
    </article>
  );
}

function TutorialCard({
  title,
  description,
  imageSrc,
  imageAlt,
}: {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="h-40 bg-gradient-to-b from-emerald-50 to-white p-6">
        <div className="flex h-full items-center">
          <div className="relative h-24 w-full overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              className="object-contain p-2"
              sizes="(max-width: 768px) 100vw, 220px"
            />
          </div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
        <Link
          href="/tutoriales"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
        >
          Ver más <span className="text-base leading-none">→</span>
        </Link>
      </div>
    </article>
  );
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}

function CheckBadgeIcon() {
  return (
    <Icon>
      <path
        d="M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="m8.5 12.2 2.2 2.2 4.8-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Icon>
  );
}

function ChipIcon() {
  return (
    <Icon>
      <path
        d="M9 9h6v6H9V9Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M4 9V7a1 1 0 0 1 1-1h2M20 9V7a1 1 0 0 0-1-1h-2M4 15v2a1 1 0 0 0 1 1h2M20 15v2a1 1 0 0 1-1 1h-2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 12h10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Icon>
  );
}

function NetworkIcon() {
  return (
    <Icon>
      <path
        d="M12 13a1 1 0 0 0-1 1v6h2v-6a1 1 0 0 0-1-1Z"
        fill="currentColor"
      />
      <path
        d="M7 16v3h10v-3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M6 12a6 6 0 0 1 12 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 12a3 3 0 0 1 6 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Icon>
  );
}

function LaptopIcon() {
  return (
    <Icon>
      <path
        d="M7 7h10v9H7V7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M5 18h14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 21h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Icon>
  );
}

function RepairIcon() {
  return (
    <Icon>
      <path
        d="M14.7 6.3a4 4 0 0 0-5.7 5.7L4 17l3 3 5-5a4 4 0 0 0 5.7-5.7l-2 2-2.7-2.7 1.7-1.9Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </Icon>
  );
}

const navItems: NavItem[] = [
  { href: "#inicio", label: "Inicio" },
  { href: "/tutoriales", label: "Tutoriales" },
  { href: "#categorias", label: "Categorías" },
  { href: "#sobre", label: "Sobre Nosotros" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#dff8f2]">
      <header className="sticky top-0 z-50 border-b border-emerald-100 bg-[#dff8f2]/80 backdrop-blur">
        <Container>
          <div className="flex items-center justify-between gap-4 py-3">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
                <Image
                  src="/favicon.ico"
                  alt="Logo de SupportStation"
                  fill
                  className="object-contain p-1"
                  sizes="40px"
                />
              </div>
              <div className="leading-tight">
                <p className="text-sm font-bold text-slate-900">SUPPORTSTATION</p>
                <p className="text-xs font-medium text-slate-600">Soporte técnico práctico</p>
              </div>
            </div>

            <nav className="hidden items-center gap-6 md:flex">
              {navItems.map((item) =>
                item.href.startsWith("/") ? (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm font-semibold text-slate-700 transition-colors hover:text-emerald-900"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-sm font-semibold text-slate-700 transition-colors hover:text-emerald-900"
                  >
                    {item.label}
                  </a>
                )
              )}
              <a
                href="mailto:soporte@supportstation.com"
                className="text-sm font-semibold text-emerald-800 transition-colors hover:text-emerald-900"
              >
                Contacto
              </a>
            </nav>

            <form
              action="/tutoriales"
              method="get"
              className="hidden w-[320px] items-center gap-2 md:flex"
            >
              <input
                name="q"
                className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-300 focus:ring-2 focus:ring-emerald-200"
                placeholder="Buscar tutoriales, problemas o palabra clave"
                aria-label="Buscar"
              />
              <button
                type="submit"
                className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
              >
                Buscar
              </button>
            </form>
          </div>
        </Container>
      </header>

      <main>
        {/* Presentación */}
        <section id="inicio" className="pt-10 pb-12 sm:pt-14 sm:pb-16">
          <Container>
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold text-emerald-800">Centro de soporte técnico</p>
                <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Soluciones prácticas para tus problemas de software y hardware
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-700">
                  Tutoriales claros, paso a paso y siempre actualizados para que resuelvas
                  incidencias técnicas en cualquier momento.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/tutoriales"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-emerald-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
                  >
                    Explorar tutoriales
                  </Link>
                  <a
                    href="mailto:soporte@supportstation.com"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-900 shadow-sm transition-colors hover:bg-white/80"
                  >
                    Hablar con soporte
                  </a>
                </div>
              </div>

              <div className="relative mx-auto h-[260px] w-full max-w-[420px] sm:h-[320px] lg:h-[380px]">
                <Image
                  src="/landing/computadora.png"
                  alt="Soporte técnico en computadora"
                  fill
                  className="object-contain drop-shadow-sm"
                  priority
                />
              </div>
            </div>
          </Container>
        </section>

        {/* Categorías principales */}
        <section id="categorias" className="pb-14 sm:pb-18">
          <Container>
            <SectionHeading
              title="Categorías principales"
              subtitle="Encuentra soluciones organizadas según el tipo de problema técnico."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <CategoryCard
                title="Software"
                description="Instalación, actualización y corrección de errores en programas y suites ofimáticas."
                icon={<ChipIcon />}
              />
              <CategoryCard
                title="Hardware"
                description="Diagnóstico y solución de fallos físicos en equipos de escritorio y portátiles."
                icon={<RepairIcon />}
              />
              <CategoryCard
                title="Windows"
                description="Optimización, seguridad y solución de errores frecuentes en Windows 10 y 11."
                icon={<CheckBadgeIcon />}
              />
              <CategoryCard
                title="Portátiles"
                description="Soluciones específicas para laptops: optimización, batería, pantalla y problemas comunes."
                icon={<LaptopIcon />}
              />
              <CategoryCard
                title="Redes"
                description="Configuración de routers, Wi‑Fi, conexiones lentas y problemas de acceso."
                icon={<NetworkIcon />}
              />
              <CategoryCard
                title="Reparaciones básicas"
                description="Guías sencillas para mantenimiento, limpieza y pequeñas reparaciones del equipo."
                icon={<RepairIcon />}
              />
            </div>
          </Container>
        </section>

        {/* Tutoriales recientes */}
        <section id="tutoriales" className="pb-14 sm:pb-18">
          <Container>
            <SectionHeading
              title="Tutoriales recientes"
              subtitle="Explora las últimas publicaciones de nuestro equipo."
            />
            <div className="grid gap-5 md:grid-cols-3">
              <TutorialCard
                title="Cómo acelerar Windows 11 sin programas"
                description="Detecta procesos de inicio, ajusta el rendimiento y mejora la fluidez con pasos simples."
                imageSrc="/landing/w11.png"
                imageAlt="Logo de Windows 11"
              />
              <TutorialCard
                title="Soluciona cortes de Wi‑Fi en tu red"
                description="Analiza la señal, cambia canales y optimiza tu router para una conexión estable."
                imageSrc="/landing/wifi.png"
                imageAlt="Imagen de señal Wi-Fi"
              />
              <TutorialCard
                title="Limpieza interna segura de tu PC de escritorio"
                description="Guía práctica para abrir el gabinete, retirar polvo y evitar daños por electricidad estática."
                imageSrc="/landing/limpiezainterna.png"
                imageAlt="Limpieza interna de computadora"
              />
            </div>
          </Container>
        </section>

        {/* Valor en cada tutorial */}
        <section id="valor" className="pb-14 sm:pb-18">
          <Container>
            <SectionHeading
              title="Valor en cada tutorial"
              subtitle="Contenido claro, organizado y diseñado para que lo apliques sin complicaciones."
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <ValueCard
                title="Contenido claro"
                description="Explicaciones sencillas, pasos a paso y ejemplos prácticos."
              />
              <ValueCard
                title="Paso a paso"
                description="Cada solución está organizada en pasos concretos para que no te pierdas en el proceso."
              />
              <ValueCard
                title="Gratis"
                description="Acceso a todos los tutoriales sin costo, desde cualquier dispositivo y en cualquier momento."
              />
              <ValueCard
                title="Actualizado"
                description="Revisamos y mejoramos el contenido constantemente para ofrecer soluciones recientes."
              />
            </div>
          </Container>
        </section>

        {/* Sobre SupportStation */}
        <section id="sobre" className="pb-16 sm:pb-20">
          <Container>
            <SectionHeading
              title="Sobre SupportStation"
              subtitle="Una base de conocimientos pensada para que entiendas y resuelvas lo que le pasa a tu equipo."
            />

            <div className="grid gap-5 lg:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900">Nuestra misión</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Reducir la frustración ante problemas técnicos ofreciendo soluciones prácticas, claras y aplicables.
                  Queremos que cualquier persona pueda diagnosticar y mejorar su computadora con confianza.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-emerald-50 p-4 ring-1 ring-emerald-100">
                    <p className="text-sm font-semibold text-emerald-900">Guías accionables</p>
                    <p className="mt-1 text-xs text-slate-600">Pasos concretos, sin rodeos.</p>
                  </div>
                  <div className="rounded-xl bg-emerald-50 p-4 ring-1 ring-emerald-100">
                    <p className="text-sm font-semibold text-emerald-900">Enfoque práctico</p>
                    <p className="mt-1 text-xs text-slate-600">Lo esencial para resolver.</p>
                  </div>
                </div>
              </article>

              <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-100 blur-2xl" />
                <h3 className="relative text-lg font-semibold text-slate-900">¿Qué encontrarás aquí?</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-slate-600">
                  Contenido para software, hardware, redes y Windows. Cada tutorial incluye una ruta de solución
                  para que puedas avanzar rápido y con menos riesgo.
                </p>

                <div className="relative mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#categorias"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-emerald-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
                  >
                    Ver categorías
                  </a>
                  <a
                    href="mailto:soporte@supportstation.com"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-900 shadow-sm transition-colors hover:bg-white/80"
                  >
                    Solicitar ayuda
                  </a>
                </div>

                <div className="relative mt-6 h-[170px] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-emerald-50 to-white ring-1 ring-slate-200 sm:h-[190px]">
                  <div className="flex h-full items-center justify-center p-6">
                    <div className="text-center">
                      <p className="text-sm font-semibold text-slate-900">Soporte constante</p>
                      <p className="mt-1 text-xs text-slate-600">
                        Tutoriales claros, organizados y mantenidos al día.
                      </p>
                      <div className="mt-4 mx-auto h-10 w-10 rounded-full bg-white shadow-sm ring-1 ring-slate-200 grid place-items-center">
                        <CheckBadgeIcon />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </Container>
        </section>
      </main>

    </div>
  );
}
