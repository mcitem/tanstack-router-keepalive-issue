import { Link } from '@tanstack/react-router'

export function Header() {
  return (
    <>
      <Link to="/user" style={{ display: 'block' }}>
        Go to /user
      </Link>
      <Link to="/user/add" style={{ display: 'block' }}>
        Go to /user/add
      </Link>
      <Link to="/user/delete" style={{ display: 'block' }}>
        Go to /user/delete
      </Link>
    </>
  )
}
