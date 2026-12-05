import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SplitText, ease } from './Motion'
import { Rings } from './Icons'

export default function PageHero({ title, lead, crumbs = [], gold = [] }) {
  return (
    <section className="phero">
      <motion.div className="phero__art" initial={{ opacity: 0, rotate: -20 }} animate={{ opacity: 1, rotate: 0 }} transition={{ duration: 2, ease }}><Rings /></motion.div>
      <div className="wrap" style={{ position: 'relative' }}>
        <nav className="crumbs" aria-label="Fil d’Ariane">
          <Link to="/">Accueil</Link>
          {crumbs.map((c) => (<span key={c.label}>/ {c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}</span>))}
          <span>/ <span aria-current="page">{title}</span></span>
        </nav>
        <SplitText text={title} className="h-xl" gold={gold} />
        {lead && <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9, ease }}>{lead}</motion.p>}
      </div>
    </section>
  )
}
