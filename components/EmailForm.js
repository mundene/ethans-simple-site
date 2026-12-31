import { useState } from 'react'

export default function EmailForm({ subject, buttonText }) {
  const [status, setStatus] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const body = new URLSearchParams(new FormData(e.target)).toString()
    const res = await fetch('/__forms.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
    setStatus(res.ok ? 'Thanks!' : 'Something went wrong.')
  }

  return (
    <form name="email-signup" onSubmit={handleSubmit}>
      <input type="hidden" name="form-name" value="email-signup" />
      <input type="hidden" name="subject" value={subject} />
      <input type="email" name="email" placeholder="Your email" required style={{ width: '300px', maxWidth: '90vw' }} />
      <button type="submit">{buttonText}</button>
      <p>{status}</p>
    </form>
  )
}