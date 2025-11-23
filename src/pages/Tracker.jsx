import { useState } from 'react'
import mockData from '../services/mockData'

export default function Tracker(){
  const [meal,setMeal] = useState('')
  const [cal,setCal] = useState('')
  const [msg,setMsg] = useState('')

  async function submit(e){
    e.preventDefault()
    await mockData.addMeal({name:meal,calories: Number(cal)||0})
    setMsg('Meal added (mock).')
    setMeal(''); setCal('')
  }

  return (
    <section className="card">
      <h2 style={{color:'var(--brand)'}}>Tracker</h2>
      <form onSubmit={submit} style={{display:'grid',gap:10,maxWidth:600}}>
        <input className="form-input" placeholder="Meal name" value={meal} onChange={e=>setMeal(e.target.value)} required />
        <input className="form-input" placeholder="Calories" value={cal} onChange={e=>setCal(e.target.value)} />
        <button className="btn" type="submit">Add Meal (mock)</button>
      </form>
      <p style={{color:'#94a3b8'}}>{msg}</p>
    </section>
  )
}
