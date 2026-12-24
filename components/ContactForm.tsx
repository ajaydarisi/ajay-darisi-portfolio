'use client';

import { useState, type FormEvent } from 'react';

type Status = { kind: 'idle' | 'sending' | 'sent' | 'error'; text: string };

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>({ kind: 'idle', text: '' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === 'sending') return;
    const form = event.currentTarget;
    setStatus({ kind: 'sending', text: '' });

    let code = 0;
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      code = response.status;
    } catch {
      // No connection: code stays 0 and the general message below applies.
    }

    if (code === 200) {
      form.reset();
      setStatus({ kind: 'sent', text: 'Your message is sent. I will reply by email.' });
    } else if (code === 400) {
      setStatus({ kind: 'error', text: 'Check your name, email and message, then send again.' });
    } else if (code === 429) {
      setStatus({ kind: 'error', text: `Too many messages from here. Try again in 15 minutes, or write to ${email}.` });
    } else {
      setStatus({ kind: 'error', text: `Your message was not sent. Try again, or write to ${email}.` });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required minLength={2} maxLength={100} />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" spellCheck={false} required maxLength={254} />
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required minLength={10} maxLength={5000} />
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="button" type="submit" aria-disabled={status.kind === 'sending'}>
        {status.kind === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p role="status" className={`form-status${status.kind === 'error' ? ' error' : ''}`}>{status.text}</p>
    </form>
  );
}
