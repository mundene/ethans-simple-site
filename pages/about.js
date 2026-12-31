import Head from 'next/head'
import Nav from '@components/Nav'
import Header from '@components/Header'
import Footer from '@components/Footer'

export default function About() {
  return (
    <div className="container">
      <Head>
        <title>eSite | About</title>
      </Head>

      <Nav />

      <main>
          <p style={{ fontSize: 'clamp(10px, 10vw, 36px)' }} className="fancy">
          "But all the magic I have known"<br />
          I've had to make myself"<br />
          -Shel Silverstein</p>
      </main>

      <Footer />
    </div>
  )
}