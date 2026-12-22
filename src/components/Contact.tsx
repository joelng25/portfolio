import { useState, type FormEvent } from 'react'
import type { Lang } from '../content'

const CONTACT_EMAIL = 'joelnogao625@gmail.com'

const labels: Record<Lang, Record<'title' | 'name' | 'email' | 'msg' | 'send' | 'sending' | 'ok' | 'err', string>> = {
  en: {
    title: 'contact/',
    name: 'Name',
    email: 'Email',
    msg: 'Message',
    send: 'Open email app',
    sending: 'Sending…',
    ok: 'Send the message from your email app. If it did not open, use the email link above.',
    err: "Couldn't send it. Try again.",
  },
  ca: {
    title: 'contacte/',
    name: 'Nom',
    email: 'Correu',
    msg: 'Missatge',
    send: 'Obre el correu',
    sending: 'Enviant…',
    ok: 'Envia el missatge des del teu gestor de correu. Si no s’ha obert, utilitza l’enllaç de correu de sobre.',
    err: "No s'ha pogut enviar. Torna-ho a provar.",
  },
  es: {
    title: 'contacto/',
    name: 'Nombre',
    email: 'Correo',
    msg: 'Mensaje',
    send: 'Abrir correo',
    sending: 'Enviando…',
    ok: 'Envía el mensaje desde tu aplicación de correo. Si no se ha abierto, utiliza el enlace de correo de arriba.',
    err: 'No se pudo enviar. Inténtalo de nuevo.',
  },
}

const field = 'w-full rounded-sm border border-border bg-card px-3 py-2 text-foreground outline-none focus:border-primary'

/**
 * Same form as the original site. The site is static on Vercel (no backend),
 * so submitting opens the visitor's mail client with the message prefilled.
 */
export function Contact({ lang }: { lang: Lang }) {
  const t = labels[lang]
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name')).trim().slice(0, 100)
    const email = String(data.get('email')).trim().slice(0, 255)
    const message = String(data.get('message')).trim().slice(0, 2000)
    setStatus('sending')
    try {
      const subject = encodeURIComponent(`Portfolio — ${name}`)
      const body = encodeURIComponent(`${message}\n\n${name} <${email}>`)
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    } catch {
      setStatus('err')
      return
    }
    setStatus('ok')
  }

  return (
    <section className="pt-20 pb-28" id="contact">
      <h2 className="mb-8 font-sans text-sm text-primary">$ cat {t.title}</h2>
      <a className="mb-6 inline-block break-all underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
        {CONTACT_EMAIL}
      </a>
      <form onSubmit={onSubmit} className="grid max-w-xl gap-4">
        <label htmlFor="contact-name">{t.name}</label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          required
          maxLength={100}
          placeholder={t.name}
          aria-label={t.name}
          className={field}
        />
        <label htmlFor="contact-email">{t.email}</label>
        <input
          id="contact-email"
          name="email"
          autoComplete="email"
          type="email"
          required
          maxLength={255}
          placeholder={t.email}
          aria-label={t.email}
          className={field}
        />
        <label htmlFor="contact-message">{t.msg}</label>
        <textarea
          id="contact-message"
          name="message"
          required
          maxLength={2000}
          rows={5}
          placeholder={t.msg}
          aria-label={t.msg}
          className={field}
        />
        <button
          disabled={status === 'sending'}
          className="w-fit rounded-sm bg-[oklch(52%_0.19_25)] px-5 py-2 font-sans text-sm text-primary-foreground disabled:opacity-60"
        >
          {status === 'sending' ? t.sending : t.send}
        </button>
        {status === 'ok' && (
          <p role="status" className="font-sans text-sm text-primary">
            {t.ok}
          </p>
        )}
        {status === 'err' && (
          <p role="alert" className="font-sans text-sm text-destructive">
            {t.err}
          </p>
        )}
      </form>
    </section>
  )
}
