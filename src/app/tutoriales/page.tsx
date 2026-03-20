import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { tutoriales, type Tutorial } from "@/lib/tutoriales-data";

type TutorialConScore = Tutorial & { score: number };

function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>;
}

function AdPanel({ side }: { side: "Izquierdo" | "Derecho" }) {
  return (
    <aside className="hidden xl:block">
      <div className="sticky top-24 rounded-2xl border border-slate-200/80 bg-white/70 p-4 text-xs text-slate-500 shadow-sm backdrop-blur-sm">
        <p className="font-semibold uppercase tracking-wide text-slate-600">Publicidad {side}</p>
        <p className="mt-2 leading-relaxed">
          Espacio reservado para anuncios discretos. Recomendado: una imagen vertical
          ligera o promociones de soporte.
        </p>
      </div>
    </aside>
  );
}

function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function scoreTutorial(tutorial: Tutorial, query: string): number {
  if (!query) return 0;

  const normalizedQuery = normalizeText(query);
  const tokens = normalizedQuery.split(/\s+/).filter((token) => token.length > 1);
  const title = normalizeText(tutorial.title);
  const intro = normalizeText(tutorial.intro);
  const keywords = tutorial.keywords.map((keyword) => normalizeText(keyword));

  let score = 0;

  if (title.includes(normalizedQuery)) score += 12;
  if (intro.includes(normalizedQuery)) score += 8;
  if (keywords.some((keyword) => keyword.includes(normalizedQuery))) score += 10;

  for (const token of tokens) {
    if (title.includes(token)) score += 4;
    if (intro.includes(token)) score += 2;
    if (keywords.some((keyword) => keyword.includes(token))) score += 3;
  }

  return score;
}

export default async function TutorialesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = (rawQuery ?? "").trim();

  const rankedTutoriales: TutorialConScore[] = tutoriales
    .map((tutorial) => ({
      ...tutorial,
      score: scoreTutorial(tutorial, query),
    }))
    .sort((a, b) => b.score - a.score || a.id - b.id);

  const recommended = query && rankedTutoriales[0]?.score > 0 ? rankedTutoriales[0] : null;
  const tutorialesParaMostrar = query ? rankedTutoriales : rankedTutoriales.sort((a, b) => a.id - b.id);

  return (
    <div className="min-h-screen bg-[#dff8f2]">
      <header className="sticky top-0 z-50 border-b border-emerald-100 bg-[#dff8f2]/80 backdrop-blur">
        <Container>
          <div className="flex items-center justify-between gap-4 py-3">
            <Link href="/" className="flex items-center gap-3">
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
                <p className="text-xs font-medium text-slate-600">Biblioteca de tutoriales</p>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 md:flex">
              <Link
                href="/"
                className="text-sm font-semibold text-slate-700 transition-colors hover:text-emerald-900"
              >
                Inicio
              </Link>
              <Link className="text-sm font-semibold text-emerald-800" href="/tutoriales">
                Tutoriales
              </Link>
              <a
                href="mailto:soporte@supportstation.com"
                className="text-sm font-semibold text-slate-700 transition-colors hover:text-emerald-900"
              >
                Contacto
              </a>
            </nav>
          </div>
        </Container>
      </header>

      <main className="py-10 sm:py-14">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-6 px-4 xl:grid-cols-[180px_minmax(0,1fr)_180px] sm:px-6">
          <AdPanel side="Izquierdo" />

          <div>
            <section className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm sm:p-5">
            <form action="/tutoriales" method="get" className="flex flex-col gap-3 sm:flex-row">
              <input
                name="q"
                defaultValue={query}
                className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-emerald-300 focus:ring-2 focus:ring-emerald-200"
                placeholder="Buscar por tutorial, problema o palabra clave (ej. wifi, windows, limpieza...)"
                aria-label="Buscar tutorial"
              />
              <button
                type="submit"
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                Buscar
              </button>
            </form>
            </section>

            <section>
              <p className="text-sm font-semibold text-emerald-700">Base completa de contenidos</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Todos los tutoriales
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
              
              </p>
            </section>

            {query ? (
              <section className="mt-7">
                {recommended ? (
                  <article className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                      Recomendado para: &quot;{query}&quot;
                    </p>
                    <div className="mt-3 grid gap-5 sm:grid-cols-[180px_1fr]">
                      <div className="relative h-32 overflow-hidden rounded-xl ring-1 ring-slate-200">
                        <Image
                          src={recommended.imageSrc}
                          alt={recommended.imageAlt}
                          fill
                          className="object-cover"
                          sizes="180px"
                        />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-slate-900">{recommended.title}</h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{recommended.intro}</p>
                      </div>
                    </div>
                  </article>
                ) : (
                  <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-700">
                      No encontré coincidencias exactas para &quot;<strong>{query}</strong>&quot;. Puedes
                      probar con términos como <strong>wifi</strong>, <strong>windows</strong>,
                      <strong> limpieza</strong> o editar tus plantillas para mejorar recomendaciones.
                    </p>
                  </article>
                )}
              </section>
            ) : null}

            <section className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
              {tutorialesParaMostrar.map((tutorial) => (
                <article
                  key={tutorial.id}
                  className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow hover:shadow-md ${
                    recommended?.id === tutorial.id
                      ? "border-emerald-300 ring-2 ring-emerald-100"
                      : "border-slate-200"
                  }`}
                >
                  <div className="relative h-40 bg-gradient-to-b from-emerald-50 to-white p-4">
                    <div className="relative h-full w-full overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
                      <Image
                        src={tutorial.imageSrc}
                        alt={tutorial.imageAlt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="mt-2 text-lg font-semibold text-slate-900">{tutorial.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{tutorial.intro}</p>
                    {query ? (
                      <p className="mt-2 text-xs font-semibold text-slate-500">
                        Relevancia estimada: {tutorial.score}
                      </p>
                    ) : null}
                    <Link
                      href={`/tutoriales/${tutorial.slug}`}
                      className="mt-4 inline-flex h-9 items-center justify-center rounded-full border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      Ver tutorial
                    </Link>
                  </div>
                </article>
              ))}
            </section>
          </div>

          <AdPanel side="Derecho" />
        </div>
      </main>
    </div>
  );
}
