import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Tracker from './pages/Tracker'
import Analytics from './pages/Analytics'
import Profile from './pages/Profile'

export default function App(){
  return (
    <div className="container">
      <header className="header">
        <div className="logo">
          <img src="/src/assets/logo.png" alt="HealthSync logo" />
          <h1>HealthSync</h1>
        </div>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/tracker">Tracker</Link>
          <Link to="/analytics">Analytics</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/tracker" element={<Tracker/>} />
          <Route path="/analytics" element={<Analytics/>} />
          <Route path="/profile" element={<Profile/>} />
        </Routes>
      </main>

      <footer className="footer">HealthSync — Demo. Mocked backend.</footer>
    </div>
  )
}
