import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { birthdayConfig } from './data/birthdayConfig.js'
import OpeningScreen from './components/OpeningScreen.jsx'
import BirthdayReveal from './components/BirthdayReveal.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import FloatingParticles from './components/FloatingParticles.jsx'
import PhotoReveal from './components/PhotoReveal.jsx'
import BirthdayCake from './components/BirthdayCake.jsx'
import SecretLetter from './components/SecretLetter.jsx'
import MemoryGallery from './components/MemoryGallery.jsx'
import FinalSurprise from './components/FinalSurprise.jsx'

export default function App() {
  const [unwrapped, setUnwrapped] = useState(false), [opening, setOpening] = useState(false), [countdown, setCountdown] = useState('')
  const unwrap = () => {
    if (opening) return
    setOpening(true)
    const sequence = ['3', '2', '1', 'HBD!']
    sequence.forEach((value, index) => window.setTimeout(() => setCountdown(value), 700 + index * 850))
    window.setTimeout(() => { setCountdown(''); setUnwrapped(true); window.scrollTo({ top: 0, behavior: 'instant' }) }, 700 + sequence.length * 850)
  }
  const replay = () => { setOpening(false); setUnwrapped(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <div className="app-shell"><FloatingParticles/><AnimatePresence>{!unwrapped ? <OpeningScreen key="opening" onOpen={unwrap} opening={opening} countdown={countdown}/> : <motion.div key="experience" className="experience" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }}><MusicPlayer filename="happy-birthday.wav"/><BirthdayReveal config={birthdayConfig}/><div className="section-divider"/><PhotoReveal config={birthdayConfig}/><div className="section-divider"/><BirthdayCake/><div className="section-divider"/><SecretLetter config={birthdayConfig}/><div className="section-divider"/><MemoryGallery memories={birthdayConfig.memories}/><FinalSurprise config={birthdayConfig} onReplay={replay}/></motion.div>}</AnimatePresence></div>
}
