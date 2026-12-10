import { Link, NavLink } from 'react-router-dom'
import ThreadDivider from './ThreadDivider.jsx'
import { brand } from '../content.js'

const links = [
  ['/collections', 'Collections'],
  ['/craft', 'The craft'],
  ['/custom-orders', 'Custom orders'],
  ['/contact', 'Contact'],
]

export default function Header() {
  return (
    <header className="site-header">
      <div className="masthead">
        <span className="masthead-side">{brand.tagline}</span>
        <Link to="/" className="wordmark" aria-label="Hastkaar home">{brand.name}</Link>
        <span className="masthead-side right">Orders by enquiry</span>
      </div>
      <ThreadDivider drawOnView={false} />
      <nav className="nav" aria-label="Main">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>
        ))}
      </nav>
    </header>
  )
}
