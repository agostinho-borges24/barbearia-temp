import { createFileRoute } from "@tanstack/react-router";
import { config } from "../config";
import { formatPrice, whatsappLink } from "../lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: config.seo.title },
      { name: "description", content: config.seo.description },
      { property: "og:title", content: config.seo.title },
      { property: "og:description", content: config.seo.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const ui = config.ui;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function SectionTitle({ id, kicker, children }: { id: string; kicker?: string; children: string }) {
  return (
    <div className="mb-10 border-b border-border pb-4">
      {kicker && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{kicker}</p>}
      <h2 id={id} className="font-display text-3xl text-foreground sm:text-4xl">
        {children}
      </h2>
    </div>
  );
}

function Index() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        {ui.skip}
      </a>
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <a href="#topo" className="font-display text-xl text-primary">{config.name}</a>
          <nav aria-label="Principal">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted-foreground">
              {([["servicos", ui.nav.services], ["galeria", ui.nav.gallery], ["equipa", ui.nav.team], ["contacto", ui.nav.contact]] as const).map(([id, label]) => (
                <li key={id}><a className="hover:text-foreground" href={`#${id}`}>{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        {/* Hero */}
        <section id="topo" className="border-b border-border bg-card">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] gap-6 px-5 py-16 sm:gap-12 sm:py-24">
            <div className="min-w-0">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-primary">{config.city}</p>
              <h1 className="font-display text-5xl leading-[0.95] text-foreground sm:text-7xl lg:text-8xl">{config.name}</h1>
              <p className="mt-6 font-display text-xl text-primary sm:text-2xl">{config.slogan}</p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{config.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a {...ext} href={whatsappLink()} className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
                  {ui.bookCta}
                </a>
                <a href="#servicos" className="inline-flex items-center justify-center rounded-sm border border-primary px-6 py-3 font-semibold text-primary hover:bg-background">
                  {ui.servicesCta}
                </a>
              </div>
            </div>
            <BarberPole />
          </div>
        </section>

        {/* Serviços */}
        <section aria-labelledby="servicos-t" id="servicos" className="border-t border-border">
          <div className="mx-auto max-w-3xl px-5 py-20">
            <SectionTitle id="servicos-t" kicker={ui.servicesKicker}>{ui.servicesTitle}</SectionTitle>
            <ul className="divide-y divide-border">
              {config.services.map((s) => (
                <li key={s.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-3 py-6 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-foreground">{s.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.description}</p>
                  </div>
                  <p className="font-display text-xl whitespace-nowrap text-primary">{formatPrice(s.price)}</p>
                  <a {...ext} href={whatsappLink(config.whatsappServiceMessage(s.name))} aria-label={`${ui.book}: ${s.name}`}
                    className="col-span-2 inline-flex justify-center rounded-sm border border-border px-4 py-2 text-sm font-semibold text-foreground hover:border-primary hover:text-primary sm:col-span-1">
                    {ui.book}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Galeria */}
        <section aria-labelledby="galeria-t" id="galeria" className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle id="galeria-t">{ui.galleryTitle}</SectionTitle>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {config.photos.map((p, i) => (
              <li key={p.caption} className={i === 0 ? "col-span-2 row-span-2 md:col-span-2" : ""}>
                <figure className="relative h-full overflow-hidden rounded-sm border border-border bg-card">
                  {p.src ? (
                    <img src={p.src} alt={p.alt} loading="lazy" className="aspect-square h-full w-full object-cover" />
                  ) : (
                    <div role="img" aria-label={p.alt} className="flex aspect-square h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                      <span aria-hidden className="font-display text-4xl text-border">✂</span>
                      <span className="text-xs uppercase tracking-widest text-muted-foreground">{ui.photoPlaceholder}</span>
                    </div>
                  )}
                  <figcaption className="absolute bottom-0 left-0 bg-background px-3 py-1 text-xs font-medium text-foreground">{p.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        {/* Equipa */}
        <section aria-labelledby="equipa-t" id="equipa" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <SectionTitle id="equipa-t">{ui.teamTitle}</SectionTitle>
            <ol className="grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
              {config.team.map((m, i) => (
                <li key={m.name} className="md:px-8 md:first:pl-0">
                  <p className="font-display text-5xl text-border" aria-hidden>{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-2xl text-foreground">{m.name}</h3>
                  <p className="text-sm font-semibold uppercase tracking-wider text-primary">{m.role}</p>
                  <p className="mt-3 text-muted-foreground">{m.bio}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Testemunhos */}
        <section aria-labelledby="test-t" className="border-t border-border bg-card">
          <div className="mx-auto max-w-4xl px-5 py-20">
            <SectionTitle id="test-t">{ui.testimonialsTitle}</SectionTitle>
            <div className="space-y-14">
              {config.testimonials.map((t, i) => (
                <figure key={t.author} className={i % 2 ? "sm:pl-24" : ""}>
                  <blockquote className="font-display text-2xl leading-snug text-foreground sm:text-3xl">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-primary">— {t.author}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section aria-labelledby="contacto-t" id="contacto" className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-2">
          <div>
            <SectionTitle id="contacto-t">{ui.hoursTitle}</SectionTitle>
            <dl className="divide-y divide-border">
              {config.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 py-3">
                  <dt className="text-foreground">{h.days}</dt>
                  <dd className="font-semibold text-primary">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <div className="mb-10 border-b border-border pb-4"><h2 className="font-display text-3xl text-foreground sm:text-4xl">{ui.locationTitle}</h2></div>
            <address className="not-italic text-lg text-foreground">{config.address}</address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a {...ext} href={config.mapsUrl} className="rounded-sm bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90">{ui.mapCta}</a>
              <a {...ext} href={config.social.instagram} className="rounded-sm border border-border px-5 py-3 font-semibold text-foreground hover:border-primary">Instagram</a>
              <a {...ext} href={config.social.facebook} className="rounded-sm border border-border px-5 py-3 font-semibold text-foreground hover:border-primary">Facebook</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border pb-24 pt-8 text-center text-sm text-muted-foreground">
        <p>© {config.name} · {config.city}</p>
        <p className="mt-1">
          {ui.credit}{" "}
          {config.freelancer.url ? <a {...ext} className="text-primary underline" href={config.freelancer.url}>{config.freelancer.name}</a> : config.freelancer.name}
        </p>
      </footer>

      <a {...ext} href={whatsappLink()} aria-label={ui.whatsappFloat}
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
          <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
        </svg>
      </a>
    </>
  );
}

function BarberPole() {
  return (
    <div aria-hidden className="flex flex-col items-center self-stretch">
      <div className="h-5 w-14 rounded-t-full border-2 border-primary bg-primary sm:w-20" />
      <div className="h-3 w-10 bg-primary sm:w-14" />
      <div className="w-10 flex-1 border-x-4 border-primary sm:w-14 min-h-64">
        <div className="barber-pole h-full w-full" />
      </div>
      <div className="h-3 w-10 bg-primary sm:w-14" />
      <div className="h-5 w-14 rounded-b-full border-2 border-primary bg-primary sm:w-20" />
    </div>
  );
}
