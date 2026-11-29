'use client';

import Link from 'next/link';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import {
  hasErrors,
  validateOrder,
  type OrderErrors,
  type ValidationCode,
} from '@/lib/order';
import { AlertIcon, CheckIcon, WhatsAppIcon } from '@/components/ui/icons';
import { whatsappLink } from '@/content/types';

export type ServiceOptionGroup = {
  label: string;
  options: { slug: string; label: string; requiresEthics: boolean }[];
};

type Props = {
  locale: Locale;
  dict: Dictionary;
  groups: ServiceOptionGroup[];
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

type Values = {
  name: string;
  contact: string;
  service: string;
  description: string;
  deadline: string;
  budget: string;
  ethicsConsent: boolean;
};

const EMPTY: Values = {
  name: '',
  contact: '',
  service: '',
  description: '',
  deadline: '',
  budget: '',
  ethicsConsent: false,
};

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback'?: () => void;
          theme?: 'light' | 'dark' | 'auto';
        },
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

function TurnstileWidget({ onToken }: { onToken: (token: string) => void }) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!siteKey || !containerRef.current) return;

    let cancelled = false;
    const container = containerRef.current;

    const render = () => {
      if (cancelled || !window.turnstile) return;
      container.innerHTML = '';
      window.turnstile.render(container, {
        sitekey: siteKey,
        callback: onToken,
        'expired-callback': () => onToken(''),
        theme: 'light',
      });
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-turnstile-script]',
    );

    if (window.turnstile) {
      render();
      return;
    }

    if (existing) {
      existing.addEventListener('load', render);
      return () => existing.removeEventListener('load', render);
    }

    const script = document.createElement('script');
    script.src =
      'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.dataset.turnstileScript = 'true';
    script.addEventListener('load', render);
    document.head.appendChild(script);

    return () => {
      cancelled = true;
      script.removeEventListener('load', render);
    };
  }, [siteKey, onToken]);

  if (!siteKey) return null;

  return <div ref={containerRef} className="min-h-[65px]" />;
}

export function OrderForm({ locale, dict, groups }: Props) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<OrderErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const flatServices = useMemo(
    () => groups.flatMap((group) => group.options),
    [groups],
  );

  const selected = flatServices.find(
    (service) => service.slug === values.service,
  );
  const requiresEthics = selected?.requiresEthics ?? false;

  const today = useMemo(() => {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60 * 1000)
      .toISOString()
      .slice(0, 10);
  }, []);

  // Jenis layanan terpilih otomatis bila datang dari tombol Pesan (Sitemap 6).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('layanan');
    if (requested && flatServices.some((item) => item.slug === requested)) {
      setValues((current) => ({ ...current, service: requested }));
    }
  }, [flatServices]);

  const onToken = useCallback((token: string) => setTurnstileToken(token), []);

  // Setelah berhasil, form menghilang sehingga halaman bisa menyusut dan
  // pengguna tertinggal di bagian bawah. Bawa kartu sukses ke tengah layar.
  useEffect(() => {
    if (status !== 'success') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    successRef.current?.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'center',
    });
  }, [status]);

  const messages: Record<ValidationCode, string> = {
    required: dict.form.required,
    nameLength: dict.form.nameLength,
    contactInvalid: dict.form.contactInvalid,
    serviceRequired: dict.form.serviceRequired,
    descriptionLength: dict.form.descriptionLength,
    deadlinePast: dict.form.deadlinePast,
    budgetInvalid: dict.form.budgetInvalid,
    ethicsRequired: dict.form.ethicsRequired,
  };

  const update = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key as keyof OrderErrors]) return current;
      const next = { ...current };
      delete next[key as keyof OrderErrors];
      return next;
    });
  };

  const focusFirstError = (nextErrors: OrderErrors) => {
    const order: (keyof OrderErrors)[] = [
      'name',
      'contact',
      'service',
      'description',
      'deadline',
      'budget',
      'ethics',
    ];
    const first = order.find((key) => nextErrors[key]);
    if (!first) return;
    const targetName = first === 'ethics' ? 'ethicsConsent' : first;
    const element = formRef.current?.querySelector<HTMLElement>(
      `[name="${targetName}"]`,
    );
    element?.focus();
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorCode(null);

    const clientErrors = validateOrder(
      { ...values, locale },
      requiresEthics,
    );

    if (hasErrors(clientErrors)) {
      setErrors(clientErrors);
      focusFirstError(clientErrors);
      return;
    }

    if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !turnstileToken) {
      setErrorCode('captchaRequired');
      return;
    }

    setStatus('submitting');
    setErrors({});

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          locale,
          website: honeypot,
          turnstileToken,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        errors?: OrderErrors;
      };

      if (response.ok && data.ok) {
        setStatus('success');
        setValues(EMPTY);
        setTurnstileToken('');
        if (window.turnstile) window.turnstile.reset();
        return;
      }

      if (data.code === 'validation' && data.errors) {
        setErrors(data.errors);
        setStatus('idle');
        focusFirstError(data.errors);
        return;
      }

      if (data.code === 'rate_limited') {
        setErrorCode('rateLimited');
        setStatus('idle');
        return;
      }

      if (data.code === 'captcha') {
        setErrorCode('captchaRequired');
        setStatus('idle');
        return;
      }

      setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div
        ref={successRef}
        role="status"
        aria-live="polite"
        className="rounded-card border border-success/30 bg-surface p-8 text-center"
      >
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-success/10 text-success">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h3 className="heading mt-4 text-2xl">{dict.form.successTitle}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
          {dict.form.successBody}
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="btn btn-outline mt-6"
        >
          {dict.form.successAgain}
        </button>
      </div>
    );
  }

  const fieldError = (field: keyof OrderErrors) =>
    errors[field] ? messages[errors[field] as ValidationCode] : undefined;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      {status === 'error' ? (
        <div
          role="alert"
          className="rounded-field border border-danger/40 bg-danger/5 p-4 text-sm"
        >
          <p className="flex items-center gap-2 font-semibold text-danger">
            <AlertIcon className="h-4 w-4" />
            {dict.form.errorTitle}
          </p>
          <p className="mt-1.5 text-muted">{dict.form.errorBody}</p>
          <a
            href={whatsappLink(dict.wa.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline mt-3"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {dict.form.errorWa}
          </a>
        </div>
      ) : null}

      {errorCode ? (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-field border border-danger/40 bg-danger/5 p-3 text-sm text-danger"
        >
          <AlertIcon className="h-4 w-4 shrink-0" />
          {errorCode === 'rateLimited'
            ? dict.form.rateLimited
            : dict.form.captchaRequired}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label block text-muted">
            {dict.form.name} *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className="field mt-2"
            placeholder={dict.form.namePlaceholder}
          />
          {fieldError('name') ? (
            <p
              id="name-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
            >
              <AlertIcon className="h-3.5 w-3.5" />
              {fieldError('name')}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact" className="label block text-muted">
            {dict.form.contact} *
          </label>
          <input
            id="contact"
            name="contact"
            type="text"
            autoComplete="email"
            required
            maxLength={120}
            value={values.contact}
            onChange={(event) => update('contact', event.target.value)}
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={
              errors.contact ? 'contact-error' : 'contact-hint'
            }
            className="field mt-2"
            placeholder={dict.form.contactPlaceholder}
          />
          {fieldError('contact') ? (
            <p
              id="contact-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
            >
              <AlertIcon className="h-3.5 w-3.5" />
              {fieldError('contact')}
            </p>
          ) : (
            <p id="contact-hint" className="mt-1.5 text-xs text-muted">
              {dict.form.contactHint}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="service" className="label block text-muted">
          {dict.form.service} *
        </label>
        <select
          id="service"
          name="service"
          required
          value={values.service}
          onChange={(event) => update('service', event.target.value)}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? 'service-error' : undefined}
          className="field mt-2"
        >
          <option value="">{dict.form.servicePlaceholder}</option>
          {groups.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.options.map((option) => (
                <option key={option.slug} value={option.slug}>
                  {option.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        {fieldError('service') ? (
          <p
            id="service-error"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
          >
            <AlertIcon className="h-3.5 w-3.5" />
            {fieldError('service')}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="description" className="label block text-muted">
          {dict.form.description} *
        </label>
        <textarea
          id="description"
          name="description"
          required
          minLength={20}
          maxLength={2000}
          value={values.description}
          onChange={(event) => update('description', event.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? 'description-error' : 'description-hint'
          }
          className="field mt-2"
          placeholder={dict.form.descriptionPlaceholder}
        />
        <div className="mt-1.5 flex items-start justify-between gap-4">
          {fieldError('description') ? (
            <p
              id="description-error"
              className="flex items-center gap-1.5 text-xs text-danger"
            >
              <AlertIcon className="h-3.5 w-3.5" />
              {fieldError('description')}
            </p>
          ) : (
            <p id="description-hint" className="text-xs text-muted">
              {dict.form.descriptionHint}
            </p>
          )}
          <span className="shrink-0 text-xs text-muted">
            {dict.form.charCount.replace(
              '{count}',
              String(values.description.length),
            )}
          </span>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="deadline" className="label block text-muted">
            {dict.form.deadline}{' '}
            <span className="normal-case tracking-normal text-muted">
              ({dict.form.optional})
            </span>
          </label>
          <input
            id="deadline"
            name="deadline"
            type="date"
            min={today}
            value={values.deadline}
            onChange={(event) => update('deadline', event.target.value)}
            aria-invalid={Boolean(errors.deadline)}
            aria-describedby={errors.deadline ? 'deadline-error' : 'deadline-hint'}
            className="field mt-2"
          />
          {fieldError('deadline') ? (
            <p
              id="deadline-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
            >
              <AlertIcon className="h-3.5 w-3.5" />
              {fieldError('deadline')}
            </p>
          ) : (
            <p id="deadline-hint" className="mt-1.5 text-xs text-muted">
              {dict.form.deadlineHint}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="budget" className="label block text-muted">
            {dict.form.budget}{' '}
            <span className="normal-case tracking-normal text-muted">
              ({dict.form.optional})
            </span>
          </label>
          <input
            id="budget"
            name="budget"
            type="text"
            inputMode="numeric"
            value={values.budget}
            onChange={(event) => update('budget', event.target.value)}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={errors.budget ? 'budget-error' : undefined}
            className="field mt-2"
            placeholder={dict.form.budgetPlaceholder}
          />
          {fieldError('budget') ? (
            <p
              id="budget-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
            >
              <AlertIcon className="h-3.5 w-3.5" />
              {fieldError('budget')}
            </p>
          ) : null}
        </div>
      </div>

      {requiresEthics ? (
        <div
          className={`rounded-field border p-4 ${
            errors.ethics
              ? 'border-danger bg-danger/5'
              : 'border-ink/20 bg-surface/60'
          }`}
        >
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
            <input
              type="checkbox"
              name="ethicsConsent"
              checked={values.ethicsConsent}
              onChange={(event) =>
                update('ethicsConsent', event.target.checked)
              }
              className="mt-0.5 h-5 w-5 shrink-0 accent-[#DC4B3A]"
              aria-invalid={Boolean(errors.ethics)}
              aria-describedby={errors.ethics ? 'ethics-error' : undefined}
            />
            <span>{dict.form.ethics}</span>
          </label>
          {fieldError('ethics') ? (
            <p
              id="ethics-error"
              className="mt-2 flex items-center gap-1.5 text-xs text-danger"
            >
              <AlertIcon className="h-3.5 w-3.5" />
              {fieldError('ethics')}
            </p>
          ) : null}
        </div>
      ) : null}

      {/* Honeypot: tersembunyi dari pengguna, sering diisi bot (Keamanan T-01) */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <TurnstileWidget onToken={onToken} />

      <div className="flex flex-col gap-3 pt-1">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn btn-primary btn-lg w-full disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'submitting' ? (
            <>
              <span
                aria-hidden
                className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink"
              />
              {dict.form.submitting}
            </>
          ) : (
            dict.form.submit
          )}
        </button>

        <p className="text-center text-xs text-muted">
          {dict.form.privacyNote}{' '}
          <Link
            href={`/${locale}/privacy`}
            className="link-underline text-ink"
          >
            {dict.form.privacyLink}
          </Link>
        </p>
      </div>
    </form>
  );
}
