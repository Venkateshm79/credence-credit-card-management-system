import { ArrowLeft, UserRoundPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import './LoginPage.css'

function RegisterPage() {
  return (
    <main className="placeholder-page">
      <div className="placeholder-card">
        <span className="placeholder-icon"><UserRoundPlus size={23} /></span>
        <p className="eyebrow">CREDENCE MEMBERSHIP</p>
        <h1>Registration is coming soon</h1>
        <p>Account creation will be available here once registration is connected.</p>
        <Link to="/login" className="back-link"><ArrowLeft size={16} /> Back to sign in</Link>
      </div>
    </main>
  )
}

export default RegisterPage
