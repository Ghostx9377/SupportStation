import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getTutorialBySlug } from "@/lib/tutoriales-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-bold text-slate-900 sm:text-xl">{title}</h2>
      <div className="mt-3 text-sm leading-relaxed text-slate-700">{children}</div>
    </section>
  );
}

function AdPanel({ side }: { side: "Izquierdo" | "Derecho" }) {
  return (
    <aside className="hidden xl:block">
      <div className="sticky top-24 rounded-2xl border border-slate-200/80 bg-white/70 p-4 text-xs text-slate-500 shadow-sm backdrop-blur-sm">
        <p className="font-semibold uppercase tracking-wide text-slate-600">Publicidad {side}</p>
        <p className="mt-2 leading-relaxed">
          Espacio reservado para anuncios suaves. Puedes integrar banners
          informativos o promociones sin afectar lectura.
        </p>
      </div>
    </aside>
  );
}

function groupPasosByMetodo(pasos: string[]) {
  const groups: string[][] = [];
  let current: string[] = [];

  for (const paso of pasos) {
    const isMetodoTitle = /^✅\s*m[eé]todo\s+\d+/i.test(paso.trim());

    if (isMetodoTitle && current.length > 0) {
      groups.push(current);
      current = [paso];
    } else {
      current.push(paso);
    }
  }

  if (current.length > 0) groups.push(current);
  return groups;
}

export default async function TutorialDetallePage({ params }: PageProps) {
  const { slug } = await params;
  const tutorial = getTutorialBySlug(slug);

  if (!tutorial) notFound();

  const pasosPorMetodo = groupPasosByMetodo(tutorial.pasos);

  return (
    <div className="min-h-screen bg-[#dff8f2]">
      <header className="sticky top-0 z-50 border-b border-emerald-100 bg-[#dff8f2]/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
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
              <p className="text-xs font-medium text-slate-600">El paso a paso</p>
            </div>
          </Link>

          <nav className="flex items-center gap-5 text-sm font-semibold text-slate-700">
            <Link href="/" className="hover:text-emerald-900">
              Inicio
            </Link>
            <Link href="/tutoriales" className="hover:text-emerald-900">
              Tutoriales
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1240px] px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[180px_minmax(0,1fr)_180px]">
          <AdPanel side="Izquierdo" />

          <article className="grid gap-6">
          <div>
            <Link
              href="/tutoriales"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 transition-colors hover:text-emerald-900"
            >
              <span aria-hidden="true">←</span> Volver a todos los tutoriales
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative h-56 bg-gradient-to-b from-emerald-50 to-white sm:h-72">
              <Image src={tutorial.imageSrc} alt={tutorial.imageAlt} fill className="object-cover" priority />
            </div>
            <div className="p-5 sm:p-6">
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {tutorial.title}
              </h1>
            </div>
          </div>

          <SectionCard title="Descripción breve">
            <p>{tutorial.intro}</p>
          </SectionCard>

          <SectionCard title="Categoría">
            <p>{tutorial.categoria}</p>
          </SectionCard>

          <SectionCard title="Nivel de dificultad">
            <p>{tutorial.dificultad}</p>
          </SectionCard>

          <SectionCard title="Requisitos previos">
            <ul className="list-disc space-y-1 pl-5">
              {tutorial.requisitosPrevios.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Materiales o herramientas">
            <ul className="list-disc space-y-1 pl-5">
              {tutorial.materiales.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Pasos del tutorial">
            <div className="space-y-6">
              {pasosPorMetodo.map((metodoSteps, metodoIndex) => (
                <div key={`metodo-${metodoIndex}`} className="space-y-2">
                  {metodoSteps.map((paso, pasoIndex) => (
                    <p key={`metodo-${metodoIndex}-paso-${pasoIndex}`}>{paso}</p>
                  ))}

                  {tutorial.pasosImagenes?.[metodoIndex] ? (
                    <div className="mx-auto mt-3 w-full max-w-md overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
                      <div className="relative h-44 w-full sm:h-52">
                        <Image
                          src={tutorial.pasosImagenes[metodoIndex] as string}
                          alt={`Imagen del método ${metodoIndex + 1}`}
                          fill
                          className="object-contain p-2"
                          sizes="(max-width: 768px) 100vw, 420px"
                        />
                      </div>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Resultado esperado">
            <p>{tutorial.resultadoEsperado}</p>
          </SectionCard>

          <SectionCard title="Problemas comunes y soluciones">
            <div className="grid gap-3">
              {tutorial.problemasComunes.map((item, index) => (
                <div key={`${item.problema}-${index}`} className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                  <p>
                    <strong>{item.problema}</strong> {"->"} {item.solucion}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Conclusión">
            <p>{tutorial.conclusion}</p>
          </SectionCard>
          </article>

          <AdPanel side="Derecho" />
        </div>
      </main>
    </div>
  );
}

