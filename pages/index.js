import Head from 'next/head'
import Header from '@components/Header'
import Footer from '@components/Footer'
import Nav from '@components/Nav'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="container">
      <Head>
        <title>eSite | Home</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Nav />
      <main>
        <Header title="electronic Website" />

        <p className="fancy">
          "Everything in moderation, including moderation"<br />
          -Oscar Wilde</p>
      </main>

      <Footer />
    </div>
  )
}
