import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { photos } from '../data/school'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import { Reveal, SplitText, Stagger, ease } from '../components/Motion'
import { Pen, Phone, Pin } from '../components/Icons'
import Seo from '../components/Seo'

const steps = [
  { icon: Pen, label: 'Étape 1', text: 'Vous remplissez le formulaire de pré-inscription.' },
  { icon: Phone, label: 'Étape 2', text: 'L’administration vous contacte pour échanger sur votre projet.' },
  { icon: Pin, label: 'Étape 3', text: 'Nous organisons une visite de l’établissement et finalisons le dossier ensemble.' },
]
const stepV = { hidden: { opacity: 0, x: -34 }, show: { opacity: 1, x: 0, transition: { duration: 0.9, ease } } }

function Visual() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const p = photos.teacher
  return (
    <Reveal className="pre__visual" delay={0.1}>
      <div ref={ref} className="pre__vis" style={{ position: 'relative' }}>
        <motion.img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" style={{ y: reduce ? 0 : y }} />
        <span className="pre__cap">Un accompagnement attentif, dès la première rencontre.</span>
      </div>
    </Reveal>
  )
}

export default function PreRegistration() {
  return (
    <>
      <Seo title="Pré-inscription" description="Pré-inscrivez votre enfant au Groupe Scolaire Galilée – Vivaldi – Jean Mermoz ou demandez une visite de l’établissement." />
      <PageHero title="Pré-inscription" gold={['Pré-inscription']} lead="Quelques informations suffisent pour démarrer. L’administration vous recontacte pour la suite." />
      <section className="section section--cream pre">
        <div className="wrap pre__grid">
          <div className="pre__left">
            <Reveal><div className="eyebrow">Comment ça se passe</div></Reveal>
            <SplitText as="h2" inView className="h-lg" text="Une démarche simple, en trois étapes." gold={['simple,']} />
            <Stagger as="ol" className="pre__steps" gap={0.16}>
              {steps.map(({ icon: Ic, label, text }, i) => (
                <motion.li key={label} className="pstep" variants={stepV}>
                  <span className="pstep__n" aria-hidden="true">{i + 1}</span>
                  <div className="pstep__b"><small>{label}</small><p>{text}</p></div>
                  <span className="pstep__ic" aria-hidden="true"><Ic /></span>
                </motion.li>
              ))}
            </Stagger>
            <Visual />
          </div>
          <motion.div className="pre__card" initial={{ opacity: 0, y: 50, clipPath: 'inset(6% 4% 0% 4% round 28px)' }} whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 28px)' }} viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1.1, ease }}>
            <ContactForm kind="prereg" />
          </motion.div>
        </div>
      </section>
    </>
  )
}
