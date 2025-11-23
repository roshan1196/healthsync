import { motion } from 'framer-motion'
export default function Home(){
  return (
    <section>
      <div className="hero">
        <div style={{flex:1}}>
          <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} style={{color:'var(--brand)',fontSize:40,margin:0}}>HealthSync</motion.h2>
          <p style={{color:'#cbd5e1',fontSize:18,maxWidth:560}}>A modern fitness & nutrition tracker. Log meals, workouts, and medication — sync across devices. Offline-first and installable as a PWA.</p>
          <div style={{marginTop:16}}>
            <a href="/tracker" className="btn">Open Tracker</a>
          </div>
        </div>
        <div style={{flex:1}} className="card">
          <h3 style={{marginTop:0}}>Quick overview</h3>
          <p style={{color:'#94a3b8'}}>Demo includes mocked auth and data. Explore Dashboard and Analytics for animated charts.</p>
        </div>
      </div>
    </section>
  )
}
