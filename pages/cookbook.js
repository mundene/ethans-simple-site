import Head from 'next/head'
import Nav from '@components/Nav'
import Header from '@components/Header'
import Footer from '@components/Footer'
import EmailForm from '@components/EmailForm'

export default function Photo() {
  return (
    <div className="container">
      <Head>
        <title>wEbsitE | Recipe Book </title>
      </Head>

      <Nav />

      <main>
        <Header title="Ethan's Big Ol' Family CookBook" />
        <p className="MyCaption">Coming Soon!</p>
        <EmailForm />
        <img src="/cookbook-cover.JPEG" alt="cover" style={{ maxWidth: '90%', maxHeight: '60vh', width: 'auto', height: 'auto' }} />
      </main>

      <Footer />
    </div>
  )
}