import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { school, cycles } from '../data/school'
import { Arrow, Left, Check, Info, User, Mail, Phone, Pen, Book, Send } from './Icons'
import { ease } from './Motion'

const steps = ['Informations du parent', 'Informations de l’enfant', 'Parcours scolaire', 'Confirmation']

/** Multi-step pre-registration. Same fields, rules and delivery as before:
 *  name*, valid e-mail*, phone (optional), child first name*, cycle*, message (optional);
 *  delivered by mailto when school.contact.email is set, otherwise an honest notice. */
export default function PreregForm() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [v, setV] = useState({ name: '', email: '', phone: '', child: '', level: '', message: '' })
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle')
  const head = useRef(null)
  const moved = useRef(false)
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }) }

  useEffect(() => { if (moved.current) head.current?.focus({ preventScroll: true }); moved.current = true }, [step])

  const check = (s) => {
    const er = {}
    if (s === 0) {
      if (!v.name.trim()) er.name = 'Merci d’indiquer votre nom.'
      if (!/^\S+@\S+\.\S+$/.test(v.email)) er.email = 'Merci d’indiquer une adresse e-mail valide.'
    }
    if (s === 1 && !v.child.trim()) er.child = 'Merci d’indiquer le prénom de l’enfant.'
    if (s === 2 && !v.level) er.level = 'Merci de choisir un cycle.'
    setErrors(er)
    return !Object.keys(er).length
  }
  const go = (n) => { setDir(n > step ? 1 : -1); setStep(n) }
  const next = () => { if (check(step)) go(step + 1) }
  const back = () => { setErrors({}); go(step - 1) }
  const jump = (n) => { if (n < step) { setErrors({}); go(n) } }

  const send = () => {
    const lines = [`Nom : ${v.name}`, `E-mail : ${v.email}`, v.phone && `Téléphone : ${v.phone}`, `Enfant : ${v.child}`, `Cycle souhaité : ${v.level}`, '', v.message].filter((l) => l !== false && l !== '')
    if (school.contact.email) {
      window.location.href = `mailto:${school.contact.email}?subject=${encodeURIComponent('Demande de pré-inscription')}&body=${encodeURIComponent(lines.join('\n'))}`
      setState('sent')
    } else setState('unavailable')
  }
  const onSubmit = (e) => { e.preventDefault(); if (step < 3) next(); else send() }

  const field = (k, label, Ic, props = {}, optional = false) => (
    <div className={`pf__field ${errors[k] ? 'has-err' : ''}`}>
      <label htmlFor={`pf-${k}`}>{label}{optional ? <em> (facultatif)</em> : <i aria-hidden="true"> *</i>}</label>
      <div className="pf__ctl">
        <Ic />
        <input id={`pf-${k}`} value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `pf-${k}-e` : undefined} aria-required={!optional} {...props} />
      </div>
      {errors[k] && <span className="pf__err" id={`pf-${k}-e`} role="alert">{errors[k]}</span>}
    </div>
  )

  const slide = reduce ? {} : { initial: { opacity: 0, x: 36 * dir }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -36 * dir } }
  const review = [
    { n: 0, t: 'Parent', rows: [['Nom complet', v.name], ['E-mail', v.email], ['Téléphone', v.phone || 'Non renseigné']] },
    { n: 1, t: 'Enfant', rows: [['Prénom', v.child]] },
    { n: 2, t: 'Parcours', rows: [['Cycle souhaité', v.level], ['Message', v.message || 'Aucun message']] },
  ]

  return (
    <form className="pf__form" onSubmit={onSubmit} noValidate>
      <ol className="pf__steps" aria-label="Progression">
        {steps.map((s, i) => {
          const done = i < step, cur = i === step
          return (
            <li key={s} className={`pf__st ${done ? 'is-done' : ''} ${cur ? 'is-cur' : ''}`} aria-current={cur ? 'step' : undefined}>
              {i > 0 && <span className="pf__line" aria-hidden="true"><motion.span initial={false} animate={{ scaleX: i <= step ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.7, ease }} /></span>}
              <button type="button" onClick={() => jump(i)} disabled={!done} aria-label={`${s}${done ? ' (terminée, modifier)' : ''}`}>
                <span className="pf__dot">{done ? <Check /> : i + 1}</span>
                <span className="pf__lbl">{s}</span>
              </button>
            </li>
          )
        })}
      </ol>

      <div className="pf__body">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={step} className="pf__panel" {...slide} transition={{ duration: 0.38, ease }}>
            <h3 className="sr-only" tabIndex={-1} ref={head}>Étape {step + 1} sur 4 : {steps[step]}</h3>
            {step === 0 && (
              <div className="pf__grid">
                {field('name', 'Nom complet', User, { autoComplete: 'name', placeholder: 'Votre nom complet' })}
                {field('email', 'E-mail', Mail, { type: 'email', autoComplete: 'email', placeholder: 'votre@email.com' })}
                {field('phone', 'Téléphone', Phone, { type: 'tel', autoComplete: 'tel', placeholder: '06 12 34 56 78' }, true)}
              </div>
            )}
            {step === 1 && (
              <div className="pf__grid pf__grid--one">
                {field('child', 'Prénom de l’enfant', Pen, { placeholder: 'Prénom de votre enfant', autoComplete: 'off' })}
              </div>
            )}
            {step === 2 && (
              <div className="pf__grid">
                <div className={`pf__field ${errors.level ? 'has-err' : ''}`}>
                  <label htmlFor="pf-level">Cycle souhaité<i aria-hidden="true"> *</i></label>
                  <div className="pf__ctl pf__ctl--sel">
                    <Book />
                    <select id="pf-level" value={v.level} onChange={set('level')} aria-invalid={!!errors.level} aria-required="true" aria-describedby={errors.level ? 'pf-level-e' : undefined}>
                      <option value="">Sélectionnez</option>
                      {cycles.map((c) => <option key={c.slug}>{c.name}</option>)}
                    </select>
                  </div>
                  {errors.level && <span className="pf__err" id="pf-level-e" role="alert">{errors.level}</span>}
                </div>
                <div className="pf__field pf__field--wide">
                  <label htmlFor="pf-message">Votre message<em> (facultatif)</em></label>
                  <div className="pf__ctl pf__ctl--area"><textarea id="pf-message" value={v.message} onChange={set('message')} placeholder="Précisions utiles pour votre demande" /></div>
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="pf__review">
                <p className="pf__intro">Vérifiez vos informations avant l’envoi.</p>
                <div className="pf__rv">
                  {review.map((b) => (
                    <section key={b.t} className="pf__rvb">
                      <header><h4>{b.t}</h4><button type="button" onClick={() => jump(b.n)}>Modifier</button></header>
                      <dl>{b.rows.map(([a, d]) => <div key={a}><dt>{a}</dt><dd>{d}</dd></div>)}</dl>
                    </section>
                  ))}
                </div>
                <div aria-live="polite">
                  {state === 'sent' && <div className="notice"><Check /><span>Votre messagerie s’ouvre pour finaliser l’envoi. Merci !</span></div>}
                  {state === 'unavailable' && <div className="notice"><Info /><span>L’envoi par formulaire n’est pas encore activé. Pour nous joindre dès maintenant, écrivez-nous en message privé sur <a href={school.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {school.instagram.handle}</a>.</span></div>}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pf__nav">
        <button type="button" className="pf__back" onClick={back} style={{ visibility: step ? 'visible' : 'hidden' }}><Left /> Retour</button>
        <button type="submit" className="pf__next">{step < 3 ? <>Suivant <Arrow /></> : <>Envoyer ma demande <Send /></>}</button>
      </div>
    </form>
  )
}
