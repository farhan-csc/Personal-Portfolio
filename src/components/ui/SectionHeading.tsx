import type { ReactNode } from 'react';

type SectionHeadingProps = {
  kicker?: string;
  title: string;
  body?: string;
  className?: string;
  titleClassName?: string;
  action?: ReactNode;
  as?: 'h2' | 'h3';
};

export function SectionHeading({
  kicker,
  title,
  body,
  className = '',
  titleClassName = '',
  action,
  as = 'h2',
}: SectionHeadingProps) {
  const Heading = as;

  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-2xl">
        {kicker ? <p className="label text-muted">{kicker}</p> : null}
        <Heading
          className={`heading mt-3 text-[clamp(1.85rem,5vw,3.4rem)] ${titleClassName}`}
        >
          {title}
        </Heading>
        {body ? (
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted lg:text-base">
            {body}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
