import Head from 'next/head'
import Nav from '@components/Nav'
import Header from '@components/Header'
import Footer from '@components/Footer'

export default function About() {
  return (
    <div className="container">
      <Head>
        <title>wEbsitE | About</title>
      </Head>

      <Nav />

      <main>
        <Header title="About" />
        <p>.....</p>
      </main>

      <Footer />
    </div>
  )
}