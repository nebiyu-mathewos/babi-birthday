import { useEffect, useRef, useState } from 'react'
import { Music2, Volume2, VolumeX, Play, Pause } from 'lucide-react'

export default function MusicPlayer({ filename }) {
  const audio = useRef(null), [playing, setPlaying] = useState(false), [muted, setMuted] = useState(false), [available, setAvailable] = useState(true)
  useEffect(() => { const a = audio.current; if (!a) return; const fail = () => setAvailable(false); a.addEventListener('error', fail); return () => a.removeEventListener('error', fail) }, [])
  const toggle = async () => { if (!audio.current) return; if (playing) { audio.current.pause(); setPlaying(false); return } try { audio.current.volume = .35; await audio.current.play(); setPlaying(true); setAvailable(true) } catch { setAvailable(false); setPlaying(false) } }
  const source = filename.startsWith('http') ? filename : `/assets/audio/${filename}`
  return <div className="music-player"><audio ref={audio} src={source} loop preload="none"/><button className="icon-button" aria-label={playing ? 'Pause music' : 'Play music'} onClick={toggle}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button><div className={`music-bars ${playing ? 'is-playing' : ''}`} aria-hidden="true"><i/><i/><i/><i/><i/></div><span className="music-label"><Music2 size={14}/>{available ? 'Cheerful birthday music' : 'Music unavailable'}</span><button className="icon-button quiet" aria-label={muted ? 'Unmute music' : 'Mute music'} onClick={() => { const next = !muted; setMuted(next); if (audio.current) audio.current.muted = next }}>{muted ? <VolumeX size={16}/> : <Volume2 size={16}/>}</button></div>
}
