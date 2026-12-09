import { pageMetadata } from './metadata';
import Image from 'next/image';
import Script from 'next/script';

import { ProductCard } from './components/ProductCard';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { blogPosts, images, links, products } from './home-content';
import './home.css';
import './editorial-refresh.css';

export const metadata = pageMetadata('DivaglamKreation | Faith-Rooted Journals for Rest, Reflection & Renewal', 'Faith-rooted journals and meaningful gifts for rest, reflection, and renewal. Begin with a quiet pause and remember that every woman matters.', '/');

export default function Home() {
  const featuredJournals = products.filter((product) => product.title === 'The Gentle Reset');

  return (
    <main className="site-shell" id="main-content">
      <SiteHeader />

      <section className="hero hero-home presentation-hero" id="top">
        <div className="hero-copy hero-copy-home">
          <Image className="hero-owl" src="/images/brand/glow-owl.png" alt="DivaglamKreation Glow Owl logo" width={855} height={1186} sizes="64px" priority />
          <h1 className="statement-hero">Who are you<span className="gold-period">?</span></h1>
          <p className="hero-lede">Faith-rooted journals and thoughtful gifts for the woman you're becoming.</p>
          <div className="hero-actions">
            <a className="button" href="/shop">Shop the Collection</a>
            <a className="button secondary" href={links.gentleReset}>Join the Glowlist · Free 3-Day Pause</a>
          </div>
        </div>

        <div className="hero-image-wrap presentation-image-card">
          <Image
            src={images.hero}
            alt="A Faith. Flow. Flourish. mug of coffee, a lit candle, and an open journal that reads Be still, God is working"
            fill
            priority
            sizes="(max-width: 820px) 100vw, (max-width: 1120px) 50vw, 560px"
            className="cover-image hero-cover-image"
          />
          <div className="image-note">
            <strong className="script-accent">Faith. Flow. Flourish.</strong>
          </div>
        </div>
      </section>

      <section className="section" id="audience-connection" aria-labelledby="audience-heading">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">A space for your becoming</p>
            <h2 id="audience-heading">For the woman finding her way back to herself.</h2>
          </div>
          <p className="section-intro">Somewhere between caring for others, carrying responsibilities and moving through life's seasons, you may have forgotten to make room for yourself.</p>
        </div>
        <p className="section-intro">DivaglamKreation is a quiet space to reconnect with your identity, deepen your faith and remember your worth.</p>
        <div className="hero-actions">
          <a className="button" href={links.gentleReset}>Begin Your Free 3-Day Pause</a>
        </div>
        <p className="section-intro"><em>You mattered before anyone was looking.</em></p>
      </section>

      <section className="section shop-section" id="collection">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">The Glow Collection</p>
            <h2>Quiet tools for the season you're in.</h2>
          </div>
          <p className="section-intro">A closer look at the printed journal we're preparing.</p>
        </div>
        <div className="product-grid shop-grid">
          {featuredJournals.map((product) => <ProductCard product={product} key={product.title} />)}
        </div>
        <p className="section-intro" style={{ marginTop: '1.75rem' }}>
          <a className="text-link" href="/shop">Shop the full Collection →</a>
          {' · '}
          Not sure where to begin? <a className="text-link" href="/start-your-glow#choose-your-glow">Choose Your Glow →</a>
        </p>
      </section>

      <section className="section story-section" id="about" aria-labelledby="story-question">
        <div className="story-question-wrap">
          <Image className="story-owl" src="/images/brand/glow-owl.png" alt="The Glow Owl" width={855} height={1186} sizes="(max-width: 820px) 150px, 200px" />
          <span className="story-rule" aria-hidden="true" />
          <p className="eyebrow">Behind the Glow</p>
          <h2 id="story-question">It started with an owl.</h2>
          <span className="story-rule" aria-hidden="true" />
        </div>
        <div className="story-copy">
          <p>An owl canvas asked me a question I couldn't stop thinking about: Who are you?</p>
          <p>The Glow Owl became my companion to that question, and the answer became the heart of everything I make: every woman matters.</p>
          <a className="text-link" href="/blog/it-started-with-this-owl">Read the full owl story →</a>
          <p><a className="text-link" href="/community">Find your place in the DGK Community →</a></p>
        </div>
      </section>

      <section className="section blog-section" id="letters">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Letters from the Glow</p>
            <h2>Latest Letter</h2>
          </div>
          <a className="text-link" href="/blog">Read all Letters →</a>
        </div>
        <div className="blog-grid">
          {blogPosts.slice(0, 1).map((post) => (
            <article className="card editorial-card" key={post.href}>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <a className="text-link" href={post.href} aria-label={`Read the Letter: ${post.title}`}>Read the Letter →</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section glowlist-section glowlist-band" id="glowlist">
        <div className="email-box presentation-glowlist glowlist-copy-only">
          <p className="script-accent">Start with a pause</p>
          <h2>Your free 3-Day Pause, delivered by email.</h2>
          <p>Join the Glowlist for three days of guided reflection and Letters from the Glow twice a month.</p>
          <div className="flodesk-inline-wrap">
            <div id="fd-form-6abe85f729e2cfa7a04f5774" />
            <Script
              id="flodesk-glowlist-form"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html:
                  "window.fd('form', { formId: '6abe85f729e2cfa7a04f5774', containerEl: '#fd-form-6abe85f729e2cfa7a04f5774' });",
              }}
            />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
