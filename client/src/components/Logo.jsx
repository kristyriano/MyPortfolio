// Logo: Kristy Riano brand logo (brain icon, name and tagline)
import logoImage from '../assets/logo.webp'

function Logo() {
  return (
    // width and height reserve the space (no layout shift); the logo loads first
    <img
      className="logo"
      src={logoImage}
      alt="Kristy Riano: connecting business and technology"
      width="630"
      height="104"
      fetchPriority="high"
    />
  )
}

export default Logo
