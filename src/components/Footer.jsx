import { brand } from '../content.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <p className="footer-name">{brand.name}</p>
      <p>{brand.location}</p>
      <p>{brand.phone}</p>
      <p>{brand.email}</p>
    </footer>
  )
}
