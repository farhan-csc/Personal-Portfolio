import type { ReactNode } from 'react';

type Props = {
  kicker?: string;
  title: string;
  body?: string;
  children?: ReactNode;
  align?: 'left' | 'center';
};

export function PageHeader({
  kicker,
  title,
  body,
  children,
  align = 'left',
}: Props) {
  const centered = align === 'center';

  return (
    <section className="pb-10 pt-8 lg:pb-16 lg:pt-12">
      <div
        className={`container-page ${centered ? 'text-center' : ''}`}
      >
        {kicker ? <p className="label text-muted">{kicker}</p> : null}
        <h1
          className={`display mt-3 text-[clamp(2.3rem,7.5vw,4.8rem)] ${
            centered ? 'mx-auto max-w-3xl' : 'max-w-4xl'
          }`}
        >
          {title}
        </h1>
        {body ? (
          <p
            className={`mt-5 text-[15px] leading-relaxed text-muted lg:text-base ${
              centered ? 'mx-auto max-w-xl' : 'max-w-2xl'
            }`}
          >
            {body}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
