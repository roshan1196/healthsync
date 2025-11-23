import { useState } from 'react'
import mockAuth from '../services/mockAuth'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail] = useState('')
  const [pass,setPass] = useState('')
  const [msg,setMsg] = useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{
      await mockAuth.signIn({email,pass})
      setMsg('Signed in (mock). Redirecting...')
      setTimeout(()=>nav('/dashboard'),800)
    }catch(err){
      setMsg('Sign in failed (mock).')
    }
  }

  return (
    <section className="card" style={{maxWidth:600}}>
      <h2 style={{color:'var(--brand)'}}>Login (Mock)</h2>
      <form onSubmit={submit} style={{display:'grid',gap:10}}>
        <input className="form-input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input className="form-input" placeholder="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)} required />
        <button className="btn" type="submit">Sign in</button>
      </form>
      <p style={{color:'#94a3b8'}}>{msg}</p>
    </section>
  )
}
