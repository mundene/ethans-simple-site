import Head from 'next/head'
import Header from '@components/Header'
import Footer from '@components/Footer'
import Nav from '@components/Nav'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="container">
      <Head>
        <title>Ethan's House | Home</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Nav />
      <main>
        <Header title="Welcome!" />

        <p className="description">
          <code>Where am I?</code>
        </p>

        <p className="description">
          You? You're currently on a website made by Ethan, whom you may or may not know. How did you get here? Beats me.
        </p>

        <p className="description">
          <code>Why did you make this?</code>
        </p>

        <p className="description">
          Great question! Vacation breeds boredom and often inspiration, so let's go with that. If you <em>still</em> have questions, go to my <Link href="/about" style={{ color: 'blue', textDecoration: 'underline' }}>About page</Link>.
        </p>

      </main>

      <Footer />
    </div>
  )
}
