import Head from 'next/head'
import Nav from '@components/Nav'
import Header from '@components/Header'
import Footer from '@components/Footer'

export default function Photo() {
  return (
    <div className="container">
      <Head>
        <title>Ethan's House | Recipe Book </title>
      </Head>

      <Nav />

      <main>
        <Header title="Ethan's Big Ol' Family CookBook" />
        <p className="Coming Soon!">My caption</p>
        <img src="/picture.jpg" alt="Describe the picture" style={{ maxWidth: '90%', maxHeight: '60vh', width: 'auto', height: 'auto' }} />
      </main>

      <Footer />
    </div>
  )
}