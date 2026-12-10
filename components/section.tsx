type Props = {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  children: React.ReactNode;
};

export function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-20 md:py-28"
    >
      <div className="reveal mb-12">
        <p className="eyebrow mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-accent">
          <span aria-hidden className="h-px w-10 bg-current" />
          {eyebrow}
        </p>
        <h2
          id={`${id}-title`}
          className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
