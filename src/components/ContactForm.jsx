import { useState } from 'react'
import { school, cycles } from '../data/school'
import { Arrow, Info, Check, Send } from './Icons'

/** kind: 'contact' | 'prereg'. Sends via mailto when school.contact.email is configured. */
export default function ContactForm({ kind = 'contact', boxed = false }) {
  const prereg = kind === 'prereg'
  const [v, setV] = useState({ name: '', email: '', phone: '', child: '', level: '', subject: prereg ? 'Demande de pré-inscription' : '', message: '' })
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle')
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!v.name.trim()) er.name = 'Merci d’indiquer votre nom.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) er.email = 'Merci d’indiquer une adresse e-mail valide.'
    if (prereg && !v.child.trim()) er.child = 'Merci d’indiquer le prénom de l’enfant.'
    if (prereg && !v.level) er.level = 'Merci de choisir un cycle.'
    if (!prereg && boxed && !v.subject) er.subject = 'Merci de choisir un sujet.'
    if (!prereg && !v.message.trim()) er.message = 'Merci d’écrire votre message.'
    setErrors(er)
    if (Object.keys(er).length) return
    const lines = [`Nom : ${v.name}`, `E-mail : ${v.email}`, v.phone && `Téléphone : ${v.phone}`, prereg && `Enfant : ${v.child}`, prereg && `Cycle souhaité : ${v.level}`, '', v.message].filter((l) => l !== false && l !== '')
    if (school.contact.email) {
      window.location.href = `mailto:${school.contact.email}?subject=${encodeURIComponent(v.subject || 'Contact')}&body=${encodeURIComponent(lines.join('\n'))}`
      setState('sent')
    } else setState('unavailable')
  }
  const f = (k, label, props = {}) => (
    <div className="field">
      <label htmlFor={`${kind}-${k}`} className={boxed ? 'sr-only' : undefined}>{label}</label>
      <input id={`${kind}-${k}`} value={v[k]} onChange={set(k)} placeholder={boxed ? label : undefined} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${kind}-${k}-e` : undefined} {...props} />
      {errors[k] && <span className="err" id={`${kind}-${k}-e`} role="alert">{errors[k]}</span>}
    </div>
  )
  return (
    <form className={`form ${boxed ? 'form--boxed' : ''}`} onSubmit={submit} noValidate>
      <div className="form__row">{f('name', prereg ? 'Nom du parent / tuteur' : boxed ? 'Nom complet *' : 'Votre nom', { autoComplete: 'name' })}{f('email', boxed ? 'Adresse e-mail *' : 'Votre e-mail', { type: 'email', autoComplete: 'email' })}</div>
      {prereg ? (
        <>
          <div className="form__row">{f('phone', 'Téléphone (facultatif)', { type: 'tel', autoComplete: 'tel' })}{f('child', 'Prénom de l’enfant')}</div>
          <div className="field">
            <label htmlFor="prereg-level">Cycle souhaité</label>
            <select id="prereg-level" value={v.level} onChange={set('level')} aria-invalid={!!errors.level}>
              <option value="">Choisir…</option>
              {cycles.map((c) => <option key={c.slug}>{c.name}</option>)}
            </select>
            {errors.level && <span className="err" role="alert">{errors.level}</span>}
          </div>
        </>
      ) : boxed ? (
        <div className="form__row">
          {f('phone', 'Téléphone', { type: 'tel', autoComplete: 'tel' })}
          <div className="field">
            <label htmlFor="contact-subject" className="sr-only">Sujet de votre demande</label>
            <select id="contact-subject" value={v.subject} onChange={set('subject')} aria-invalid={!!errors.subject}>
              <option value="">Sujet de votre demande *</option>
              {['Demande d’information', 'Pré-inscription', 'Visite de l’établissement', 'Autre'].map((s) => <option key={s}>{s}</option>)}
            </select>
            {errors.subject && <span className="err" role="alert">{errors.subject}</span>}
          </div>
        </div>
      ) : f('subject', 'Objet')}
      <div className="field">
        <label htmlFor={`${kind}-message`} className={boxed ? 'sr-only' : undefined}>Votre message{prereg ? ' (facultatif)' : ''}</label>
        <textarea id={`${kind}-message`} value={v.message} onChange={set('message')} placeholder={boxed ? 'Votre message *' : undefined} aria-invalid={!!errors.message} />
        {errors.message && <span className="err" role="alert">{errors.message}</span>}
      </div>
      <div><button className="btn btn--gold" type="submit">{prereg ? 'Envoyer ma demande' : 'Envoyer le message'} {boxed ? <Send /> : <Arrow />}</button></div>
      <div aria-live="polite">
        {state === 'sent' && <div className="notice"><Check /><span>Votre messagerie s’ouvre pour finaliser l’envoi. Merci !</span></div>}
        {state === 'unavailable' && (
          <div className="notice"><Info /><span>L’envoi par formulaire n’est pas encore activé. Pour nous joindre dès maintenant, écrivez-nous en message privé sur <a href={school.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {school.instagram.handle}</a>.</span></div>
        )}
      </div>
    </form>
  )
}
