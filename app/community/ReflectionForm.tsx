'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { links } from '../home-content';

export function ReflectionForm({ prompt, replyTo }: { prompt: string; replyTo?: string }) {
  const [name, setName] = useState('');
  const [reflection, setReflection] = useState('');
  const [permission, setPermission] = useState(false);
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);
  const prefix = replyTo ? 'Community encouragement' : 'Community reflection';
  const subject = replyTo ? prefix + ': ' + replyTo : prefix;
  const fieldId = replyTo ? 'reply-' + replyTo : 'reflection';
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reflection.trim()) return;
    const body = [
      'Prompt: ' + prompt,
      ...(replyTo ? ['Reply to reflection: ' + replyTo] : []),
      'Public display name: ' + (name.trim() || 'A DGK community member'),
      'Permission to publish the reflection and display name: ' + (permission ? 'Yes, after moderation' : 'No, private message only'),
      '',
      reflection.trim()
    ].join('\n');
    setDraft(body);
    setCopied(false);
    window.location.href = links.contactEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  async function copyDraft() {
    try {
      await navigator.clipboard.writeText('Subject: ' + subject + '\n\n' + draft);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  return (
    <form onSubmit={prepare} style={{ display: 'grid', gap: '0.85rem', maxWidth: '44rem' }}>
      <label htmlFor={fieldId + '-name'}>Display name (optional — a nickname is welcome)</label>
      <input id={fieldId + '-name'} value={name} onChange={e => setName(e.target.value)} maxLength={40} style={{ font: 'inherit', color: 'inherit', padding: '0.8rem', border: '1px solid var(--dgk-brown)', borderRadius: '0.5rem', width: '100%' }} />
      <label htmlFor={fieldId + '-text'}>{replyTo ? 'Your words of encouragement' : 'Your reflection'}</label>
      <textarea id={fieldId + '-text'} required maxLength={600} rows={5} value={reflection} onChange={e => setReflection(e.target.value)} style={{ font: 'inherit', color: 'inherit', padding: '0.8rem', border: '1px solid var(--dgk-brown)', borderRadius: '0.5rem', width: '100%', resize: 'vertical' }} />
      <p style={{ fontSize: '0.9rem', margin: 0 }}>{reflection.length}/600 characters. Please leave out private contact details and sensitive personal information.</p>
      <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
        <input type="checkbox" checked={permission} onChange={e => setPermission(e.target.checked)} style={{ marginTop: '0.25rem' }} />
        <span>I give DGK permission to display my reflection and chosen display name publicly after review. If unchecked, my message stays private.</span>
      </label>
      <p style={{ fontSize: '0.92rem', margin: 0 }}>For adults 18+. Your email address is visible to DGK when you send your message, but will not be published. Sharing a reflection does not subscribe you to marketing. <a href="/policies#community-privacy" style={{ textDecoration: 'underline' }}>Community guidelines and privacy</a>.</p>
      <div><button type="submit" className="button">Prepare email for review</button></div>
      {draft && <div className="details-card" role="status">
        <p>Your draft is ready. Please press Send in your email app. Nothing has been submitted from this page. If your email app did not open, copy the draft or select the text below and email it to DGK.</p>
        <p><a href={links.contactEmail} style={{ textDecoration: 'underline' }}>divaglamkreation@gmail.com</a></p>
        <textarea aria-label="Prepared email draft" readOnly value={'Subject: ' + subject + '\n\n' + draft} rows={7} style={{ width: '100%', font: 'inherit', padding: '0.5rem' }} />
        <button type="button" className="button secondary" onClick={copyDraft}>{copied ? 'Copied' : 'Copy email draft'}</button>
      </div>}
    </form>
  );
}
