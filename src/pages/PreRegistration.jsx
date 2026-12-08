import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { photos } from '../data/school'
import PreregForm from '../components/PreregForm'
import { Reveal, SplitText, Stagger, Item, ease } from '../components/Motion'
import { Arrow, Users, Cap, Heart, Bulb, Pen, Doc, Check } from '../components/Icons'
import Seo from '../components/Seo'

const why = [
  { icon: Cap, t: 'Accompagnement personnalisé', d: 'Chaque élève progresse à son rythme, dans un climat bienveillant.' },
  { icon: Heart, t: 'Épanouissement de l’enfant', d: 'Un environnement où chacun peut révéler ses talents.' },
  { icon: Bulb, t: 'Apprentissage et créativité', d: 'Art, science et transmission, pour oser créer et apprendre avec exigence.' },
]
const process = [
  { icon: Pen, t: 'Remplir le formulaire', d: 'Quelques informations suffisent pour démarrer.' },
  { icon: Doc, t: 'Recevoir une réponse', d: 'L’administration vous recontacte pour échanger sur votre projet.' },
  { icon: Check, t: 'Finaliser l’inscription', d: 'Nous organisons une visite et finalisons le dossier ensemble.' },
]

const Arc = ({ className }) => (
  <svg className={className} viewBox="0 0 400 400" fill="none" aria-hidden="true"><path d="M-20 360C60 120 220 20 420 40" stroke="currentColor" strokeWidth="1.5" pathLength="1" /></svg>
)

export default function PreRegistration() {
  const p = photos.approach
  return (
    <>
      <Seo title="Pré-inscription" description="Pré-inscrivez votre enfant au Groupe Scolaire Galilée – Vivaldi – Jean Mermoz ou demandez une visite de l’établissement." />

      <section className="prh">
        <motion.img className="prh__ph" src={p.src} alt={p.alt} width={p.w} height={p.h} fetchPriority="high" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease }} />
        <Arc className="prh__arc prh__arc--a" />
        <Arc className="prh__arc prh__arc--b" />
        <div className="wrap prh__in">
          <nav className="crumbs" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link><span>/ <span aria-current="page">Pré-inscription</span></span></nav>
          <SplitText text="Offrez-lui le meilleur départ." className="h-xl prh__h" gold={['meilleur', 'départ.']} />
          <motion.p className="prh__lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.9, ease }}>Chaque parcours commence par une belle rencontre. Découvrez notre processus de pré-inscription et préparons ensemble l’avenir de votre enfant.</motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.9, ease }}>
            <a className="btn btn--gold" href="#formulaire">Commencer la pré-inscription <Arrow /></a>
          </motion.div>
        </div>
        <span className="prh__wave" aria-hidden="true" />
      </section>

      <section className="pfs" id="formulaire">
        <div className="wrap">
          <motion.div className="pf" initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 1, ease }}>
            <aside className="pf__side">
              <div className="pf__ph"><img src={photos.formSide.src} alt={photos.formSide.alt} width={photos.formSide.w} height={photos.formSide.h} loading="lazy" decoding="async" /></div>
              <div className="pf__cap">
                <span className="pf__ring"><Users /></span>
                <p>Un accompagnement <em>personnalisé</em> pour chaque enfant</p>
                <span className="pf__rule" aria-hidden="true" />
              </div>
            </aside>
            <PreregForm />
          </motion.div>
        </div>
      </section>

      <section className="pw section">
        <div className="wrap">
          <div className="pw__head">
            <Reveal><div className="eyebrow">Notre engagement</div></Reveal>
            <SplitText as="h2" inView className="h-lg" text="Pourquoi choisir Vivaldi ?" gold={['Vivaldi', '?']} />
          </div>
          <Stagger as="ul" className="pw__cols" gap={0.14}>
            {why.map(({ icon: Ic, t, d }, i) => (
              <Item as="li" key={t} className="pw__col">
                <span className="pw__top" aria-hidden="true"><small>0{i + 1}</small><Ic /></span>
                <strong>{t}</strong>
                <span>{d}</span>
              </Item>
            ))}
          </Stagger>

          <Reveal className="adm">
            <div className="adm__head">
              <h2 className="adm__t">Le processus d’admission</h2>
              <p>Trois étapes simples, de la première demande à l’inscription.</p>
            </div>
            <motion.ol className="adm__list" initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -12% 0px' }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.25, delayChildren: 0.1 } } }}>
              <motion.span className="adm__line" aria-hidden="true" variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.6, ease } } }} />
              {process.map(({ icon: Ic, t, d }, i) => (
                <motion.li key={t} className="adm__it" variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } }}>
                  <span className="adm__ic"><Ic /></span>
                  <small>Étape 0{i + 1}</small>
                  <strong>{t}</strong>
                  <span>{d}</span>
                </motion.li>
              ))}
            </motion.ol>
          </Reveal>
        </div>
      </section>

      <section className="pfc" aria-label="Nous contacter">
        <img className="pfc__bg" src={photos.campusNew.src} alt="" loading="lazy" decoding="async" />
        <Arc className="prh__arc prh__arc--b pfc__arc" />
        <div className="wrap pfc__in">
          <div>
            <SplitText as="h2" inView className="pfc__h" text="Construisons ensemble son avenir." />
            <Reveal delay={0.15}><p>Notre équipe reste à votre disposition pour vous accompagner à chaque étape.</p></Reveal>
          </div>
          <Reveal delay={0.25}><Link to="/contact" className="btn btn--gold">Nous contacter <Arrow /></Link></Reveal>
        </div>
      </section>
    </>
  )
}
