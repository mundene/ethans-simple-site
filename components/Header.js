export default function Header({ title }) {
  return <h1 className="title" style={{ textAlign: 'center', width: '100%', fontSize: 'clamp(10px, 10vw, 36px)' }}>
    {title}
  </h1>
}
