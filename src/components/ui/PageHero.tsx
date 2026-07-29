import { ReactNode } from "react";

export default function PageHero({
  eyebrow,
  title,
  description,
  children,
  image,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
  image?: string;
}) {
  return (
    <section className="relative min-h-[26rem] overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 text-white">
      {image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/75 to-blue-950/10" />
        </>
      ) : (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
          <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />
        </div>
      )}

      <div className="relative flex min-h-[26rem] flex-col justify-center">
        <div className="mx-auto w-full max-w-6xl px-4 py-16">
          {eyebrow && (
            <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-300 backdrop-blur">
              {eyebrow}
            </span>
          )}
          <h1 className="bg-gradient-to-br from-white to-blue-100 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-lg text-blue-100">{description}</p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
