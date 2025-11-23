import { useEffect, useState } from 'react'
import mockData from '../services/mockData'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'

export default function Dashboard(){
  const [weights,setWeights] = useState([])

  useEffect(()=>{
    async function load(){ const d = await mockData.getWeights(); setWeights(d) }
    load()
  },[])

  return (
    <section>
      <h2 style={{color:'var(--brand)'}}>Dashboard</h2>
      <div className="card" style={{marginTop:12}}>
        <h3>Weight Progress</h3>
        <div style={{width:'100%',height:300}}>
          <ResponsiveContainer>
            <LineChart data={weights}>
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Line type="monotone" dataKey="weight" stroke="#ff512f" strokeWidth={3} dot={{r:4}} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="card" style={{marginTop:16}}>
        <h3>Recent Workouts</h3>
        <ul style={{color:'#e6eef8'}}>
          <li>Leg Day — 45 min</li>
          <li>Push Day — 60 min</li>
          <li>Cardio — 30 min</li>
        </ul>
      </motion.div>
    </section>
  )
}
