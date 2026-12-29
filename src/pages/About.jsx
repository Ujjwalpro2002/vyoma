import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { IMAGES } from '../config'
import { useLanguage } from '../i18n/LanguageContext'
import { postToFormspree } from '../lib/astroApi'
import ImagePlaceholder from '../components/ImagePlaceholder'
import Reveal from '../components/Reveal'

export default function About() {
  const { t, lang, tr } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const send = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
    setStatus('sending')
    try {
      await postToFormspree({
        _subject: `Vyoma · Correspondence — ${form.name.trim()}`,
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        type: 'correspondence',
        language: lang,
        submitted_at: new Date().toISOString(),
      })
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="mono" style={{ color: 'var(--oxide)' }}>{t.about.eyebrow}</div>
          <h1 className="display">{t.about.title}</h1>
          <p className="lead">{t.about.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="mono text-oxide">{t.about.philosophyEyebrow}</div>
              <h2 className="display section-title mt-16">{t.about.philosophyTitle}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead">{t.about.p1}</p>
              <p className="lead mt-24">{t.about.p2}</p>
            </Reveal>
          </div>

          <div className="mt-48">
            <Reveal>
              <div className="mono text-oxide">{t.about.methodEyebrow}</div>
              <h2 className="display" style={{ fontSize: 'clamp(34px, 4.2vw, 58px)', marginTop: 14 }}>
                {t.about.methodTitle}
              </h2>
              <div className="method-grid">
                {t.about.methodPoints.map((point, i) => (
                  <div className="method-cell" key={point.title}>
                    <span className="mono">0{i + 1}</span>
                    <h3>{point.title}</h3>
                    <p style={{ color: 'var(--muted)', fontSize: 14 }}>{point.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper-bright)', borderTop: '1px solid var(--line)' }}>
        <div className="container">
          <Reveal>
            <div className="mono text-oxide">{t.about.imagesEyebrow}</div>
            <h2 className="display" style={{ fontSize: 'clamp(34px, 4.2vw, 58px)', marginTop: 14 }}>
              {t.about.imagesTitle}
            </h2>
            <div className="image-duo">
              <div>
                <ImagePlaceholder src={IMAGES.practitioner} caption={tr('Practitioner portrait', 'आचार्य का चित्र')} />
                <div className="img-frame-caption mono-sm">
                  <span>{tr('Portrait', 'चित्र')}</span><span>01</span>
                </div>
              </div>
              <div>
                <ImagePlaceholder src={IMAGES.workspace} caption={tr('Workspace', 'कार्यक्षेत्र')} />
                <div className="img-frame-caption mono-sm">
                  <span>{tr('Workspace', 'कार्यक्षेत्र')}</span><span>02</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <div className="mono text-oxide">{t.about.contactEyebrow}</div>
            <h2 className="display section-title mt-16">{t.about.contactTitle}</h2>
            <p className="lead mt-24">{t.about.contactBody}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="form-panel">
              <form onSubmit={send}>
                <div className="form-grid">
                  <div className="field full">
                    <label htmlFor="c-name">{t.about.contactName}</label>
                    <input id="c-name" type="text" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
                  </div>
                  <div className="field full">
                    <label htmlFor="c-email">{t.about.contactEmail}</label>
                    <input id="c-email" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} required />
                  </div>
                  <div className="field full">
                    <label htmlFor="c-msg">{t.about.contactMessage}</label>
                    <textarea id="c-msg" rows={4} value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} required />
                  </div>
                </div>
                <button type="submit" className="btn btn-oxide btn-lg mt-32" disabled={status === 'sending'}>
                  <span>{status === 'sending' ? t.common.loading : t.about.contactSend}</span>
                  <ArrowUpRight size={15} />
                </button>
                {status === 'sent' && (
                  <div className="mt-24" style={{ color: 'var(--oxide)', display: 'flex', gap: 10, alignItems: 'center' }}>
                    <Check size={15} /> {t.about.contactSuccess}
                  </div>
                )}
                {status === 'error' && <div className="form-error">{t.about.contactError}</div>}
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
