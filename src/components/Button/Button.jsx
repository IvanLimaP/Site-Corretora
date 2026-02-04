import { Link } from 'react-router-dom'

export default function Button({ text, link }) {
  return (
    <Link className="btn" to={link}>
      {text}
    </Link>
  )
}
