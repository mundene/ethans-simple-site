import Head from 'next/head'
import Nav from '@components/Nav'
import Header from '@components/Header'
import Footer from '@components/Footer'
import EmailForm from '@components/EmailForm'

export default function Photo() {
  return (
    <div className="container">
      <Head>
        <title>eSite | Recipe Book </title>
      </Head>

      <Nav />

      <main>
        <Header title="Ethan's Big Ol' Family CookBook" />
        <p style={{ fontSize: 'clamp(10px, 10vw, 36px)' }} className="MyCaption">Enter your e-mail to get a PDF copy. New editions will be sent as they are released.</p>
        <EmailForm subject="Cookbook sign-up" buttonText="Subscribe"/>
        <img src="/cookbook-cover.JPEG" alt="cover" style={{ maxWidth: '90%', maxHeight: '60vh', width: 'auto', height: 'auto' }} />
      </main>

      <Footer />
    </div>
  )
}