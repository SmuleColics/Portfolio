import { useState } from 'react';
import { Copy, Download, Phone, Send } from 'lucide-react';
import { profile } from '../data.js';
import { btnPrimary, PageHeader, SocialListLinks, useDocumentTitle } from '../components/ui.jsx';

export default function Contact() {
  useDocumentTitle('About & Contact');
  const [status, setStatus] = useState('');

  const copy = async (text, what) => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(`${what} copied to clipboard.`);
    } catch {
      setStatus(`Could not copy, please copy the ${what.toLowerCase()} above.`);
    }
    setTimeout(() => setStatus(''), 2500);
  };

  const outlineBtn =
    'inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-colors duration-150 hover:bg-accent hover:text-accent-foreground';

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="About & Contact" />
      <div className="grid gap-6 lg:grid-cols-5">
        <section aria-labelledby="about-heading" className="rounded-xl border border-border bg-card p-6 shadow-sm lg:col-span-3">
          <h2 id="about-heading" className="sr-only">About me</h2>
          <div className="flex flex-col gap-5 sm:flex-row">
            <img src={profile.photo} alt={profile.name} width="128" height="128" style={{ width: 128, height: 128 }} className="shrink-0 object-cover rounded-2xl ring-1 ring-border" />
            <div className="min-w-0">
              <p className="text-lg font-semibold text-foreground">{profile.name}</p>
              <p className="text-sm font-medium text-primary">{profile.role}</p>
              <div className="mt-3 flex flex-col gap-3">
                {profile.about.map((p) => (
                  <p key={p} className="text-sm leading-relaxed text-foreground">{p}</p>
                ))}
              </div>
              <div className="mt-5">
                <a className={btnPrimary} href={profile.resumeUrl} download>
                  <Download className="size-4" />
                  Download Resume
                </a>
              </div>
            </div>
          </div>
          <div className="mt-6 border-t border-border pt-5">
            <p className="text-sm font-medium text-foreground">At work</p>
            <div className="mt-2 max-w-xs">
              <img src={profile.atWorkPhoto.src} alt={profile.atWorkPhoto.alt} loading="lazy" className="aspect-[4/3] w-full rounded-lg border border-border object-cover object-[50%_25%]" />
            </div>
          </div>
        </section>

        <section aria-labelledby="contact-heading" className="rounded-xl border border-border bg-card p-6 shadow-sm lg:col-span-2">
          <h2 id="contact-heading" className="text-lg font-semibold text-foreground">Contact</h2>
          <div className="mt-4 flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">Email</p>
            <p className="break-all text-sm font-medium text-foreground">{profile.email}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <a className={btnPrimary} href={profile.gmailCompose} target="_blank" rel="noopener noreferrer">
                <Send className="size-4" />
                Send Email
              </a>
              <button type="button" onClick={() => copy(profile.email, 'Email')} className={outlineBtn}>
                <Copy className="size-4" />
                Copy Email
              </button>
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">Phone</p>
            <p className="text-sm font-medium text-foreground">{profile.phone}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <a className={btnPrimary} href={profile.phoneHref}>
                <Phone className="size-4" />
                Call
              </a>
              <button type="button" onClick={() => copy(profile.phone, 'Number')} className={outlineBtn}>
                <Copy className="size-4" />
                Copy Number
              </button>
            </div>
          </div>
          <div className="mt-6 border-t border-border pt-5">
            <p className="text-sm font-medium text-foreground">Find me online</p>
            <SocialListLinks />
          </div>
          <div aria-live="polite" className="mt-3 text-xs text-primary">{status}</div>
        </section>
      </div>
    </div>
  );
}
