/** Decorative, animated "product UI" shown beside the headline. */
export function HeroVisual() {
  return (
    <div aria-hidden className="enter relative mx-auto w-full max-w-md [--delay:300ms]">
      <div className="spin-slow absolute -right-6 -top-10 size-40 rounded-full bg-sage [clip-path:polygon(50%_0,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)]" />

      <div className="relative rotate-2 rounded-3xl border-2 border-ink bg-white shadow-[12px_12px_0_var(--color-ink)] transition-transform duration-500 hover:rotate-0">
        <div className="flex items-center gap-2 border-b-2 border-ink px-5 py-3">
          <span className="size-3 rounded-full bg-peach" />
          <span className="size-3 rounded-full bg-sun" />
          <span className="size-3 rounded-full bg-sage" />
          <span className="ml-3 h-5 flex-1 rounded-full bg-ink/5" />
        </div>
        <div className="space-y-4 p-5">
          <div className="grid grid-cols-3 gap-3">
            {["bg-lilac", "bg-sky", "bg-peach"].map((color) => (
              <div key={color} className={`${color} space-y-2 rounded-2xl p-3`}>
                <span className="block h-2 w-8 rounded bg-ink/25" />
                <span className="block h-4 w-12 rounded bg-ink/70" />
              </div>
            ))}
          </div>
          <div className="flex h-36 items-end gap-2 rounded-2xl bg-ink/[0.04] p-4">
            {[38, 55, 44, 70, 58, 86, 72, 100].map((height, i) => (
              <span
                key={i}
                className="grow-bar flex-1 rounded-t-md bg-accent"
                style={{ height: `${height}%`, animationDelay: `${500 + i * 90}ms` }}
              />
            ))}
          </div>
          {["w-3/4", "w-1/2"].map((width) => (
            <div key={width} className="flex items-center gap-3">
              <span className="size-8 rounded-full bg-lilac" />
              <span className={`h-3 rounded bg-ink/10 ${width}`} />
            </div>
          ))}
        </div>
      </div>

      <p className="bob absolute -left-4 bottom-20 rounded-2xl border-2 border-ink bg-sun px-4 py-3 font-mono text-sm font-semibold shadow-[5px_5px_0_var(--color-ink)] sm:-left-12">
        &lt;Next.js /&gt;
      </p>
      <p className="bob absolute -right-2 top-1/3 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-semibold shadow-[5px_5px_0_var(--color-ink)] [animation-delay:-2s] sm:-right-8">
        ✓ Accessible
      </p>
      <p className="bob absolute -bottom-6 right-8 rounded-full border-2 border-ink bg-sage px-4 py-2 text-sm font-semibold shadow-[5px_5px_0_var(--color-ink)] [animation-delay:-4s]">
        ⚡ Fast by default
      </p>
    </div>
  );
}
