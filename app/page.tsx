type ThemePreviewProps = {
  theme: "forest-marigold-light" | "forest-marigold-dark";
  label: string;
};

function ThemePreview({ theme, label }: ThemePreviewProps) {
  return (
    <section
      data-theme={theme}
      className="rounded-box border border-base-300 bg-base-100 p-5 text-base-content sm:p-6"
    >
      <h3 className="mb-4 text-2xl">{label}</h3>

      <article className="card border border-base-300 bg-base-200">
        <div className="card-body gap-3">
          <time
            dateTime="2027-01-09"
            className="badge badge-accent font-semibold"
          >
            9 January 2027
          </time>

        <p className="font-heading-display text-2xl">
          Winter Clothes Distribution
        </p>
          <p className="text-sm text-base-content/80">Mirpur 10, Dhaka</p>

          <details className="mt-2">
            <summary className="btn btn-primary list-none [&::-webkit-details-marker]:hidden">
              Event details
            </summary>
            <p className="mt-3 text-sm leading-relaxed">
              Help local volunteers sort and distribute warm clothes to
              families in Mirpur.
            </p>
          </details>
        </div>
      </article>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="mb-10 max-w-2xl sm:mb-12">
        <p className="mb-3 text-sm font-semibold tracking-wide text-primary">
          CommunityCare
        </p>
        <h1 className="text-4xl leading-tight sm:text-5xl">
          Make a difference close to home.
        </h1>
        <p className="mt-4 max-w-lg leading-relaxed text-base-content/80">
          Meet your neighbors and volunteer at local donation drives, cleanups,
          and tree planting events.
        </p>
      </header>

      <section aria-labelledby="preview-heading">
        <h2 id="preview-heading" className="text-2xl">
          Theme preview
        </h2>
        <p className="mb-5 mt-2 text-sm text-base-content/80">
          The same sample event in both color themes.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <ThemePreview theme="forest-marigold-light" label="Light mode" />
          <ThemePreview theme="forest-marigold-dark" label="Dark mode" />
        </div>
      </section>
    </main>
  );
}
