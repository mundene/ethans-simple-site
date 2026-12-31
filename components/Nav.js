import Link from 'next/link'

export default function Nav() {
  return (
    <nav style={{ fontFamily: "Helvetica, Arial, sans-serif", display: 'flex', justifyContent: 'center', gap: '2rem', width: '100%', padding: '1rem', borderBottom: '1px solid #eaeaea' }}>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/cookbook">Recipes</Link>
    </nav>
  )
}