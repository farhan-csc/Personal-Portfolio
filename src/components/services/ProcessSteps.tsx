type Step = { title: string; body: string };

export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5 lg:gap-4">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="relative rounded-card border border-ink/10 bg-surface p-5 lg:p-6"
        >
          <div className="flex items-center gap-3">
            <span className="label grid h-9 w-9 place-items-center rounded-full bg-ink text-[11px] text-bg">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span
              aria-hidden
              className="h-px flex-1 bg-ink/15 lg:hidden"
            />
          </div>
          <h3 className="heading mt-4 text-lg">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
