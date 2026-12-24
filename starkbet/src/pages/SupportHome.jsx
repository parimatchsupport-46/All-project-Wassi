import { Link } from 'react-router-dom'
import Header from '../components/Header'
import ProblemIcon from '../components/ProblemIcon'

const problems = [
  { title: 'Deposit Problem', icon: 'deposit', to: '/site/deposit-complain' },
  { title: 'Withdrawal Problem', icon: 'withdrawal', to: '/site/withdrawal-complain' },
  { title: 'Identity Verification', icon: 'identity', to: '/site/identity-verification' },
  { title: 'Live Chat', icon: 'chat', to: '/site/live-chat' },
]

export default function SupportHome() {
  return (
    <>
      <Header showMenu />
      <main className="container site">
        <div className="card banner-wrapper">
          <img src="/banner/starkbet-support.png" alt="StarkBet Support: help with deposits, withdrawals and identity verification" />
        </div>

        <div className="problem-heading">Select Your Problem</div>

        {problems.map((p) => (
          <div key={p.title} className="card problem-card">
            <ProblemIcon name={p.icon} />
            <div className="problem-title">{p.title}</div>
            <Link className="btn primary" to={p.to}>{p.title === "Live Chat" ? "Live Chat" : "Complain Now"}</Link>
          </div>
        ))}
      </main>

            <footer>        <div className="footer-main">
          <p>&copy; 2026 StarkBet Support. All rights reserved.</p>
          <nav className="footer-nav">
            <Link to="/site/about">About</Link>
            <span className="sep">·</span>
            <Link to="/site/terms">Terms</Link>
            <span className="sep">·</span>
            <Link to="/site/all-complains">My Complains</Link>
          </nav>
        </div>
      </footer>
    </>
  )
}
