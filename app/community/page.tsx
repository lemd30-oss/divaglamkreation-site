import Image from 'next/image';
import { pageMetadata } from '../metadata';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { links } from '../home-content';
import { ReflectionForm } from './ReflectionForm';
import { approvedReflections, communityPrompt } from './reflections';

export const metadata = pageMetadata(
  'Coffee & Owl | Know HOO You Are',
  'A welcoming place for women rediscovering their identity, faith, and worth through reflection and conversation.',
  '/community',
  '/images/brand/glow-owl.png'
);

export default function CommunityPage() {
  return (
    <main className="site-shell" id="main-content">
      <SiteHeader />
      <section className="hero" aria-labelledby="community-title">
        <div className="hero-copy">
          <p className="eyebrow">Know HOO You Are</p>
          <h1 id="community-title">Welcome to Coffee &amp; Owl</h1>
          <p>A quiet gathering place for women rediscovering who they are through faith, creativity, and reflection.</p>
          <p>Bring your coffee, settle into a comfortable space, and allow yourself a moment to simply be.</p>
          <p><em>You mattered before anyone was looking.</em></p>
          <p><strong>Every Woman Matters.</strong></p>
          <div className="hero-actions">
            <a className="button" href="/glowlist#join">Join the Glowlist</a>
            <a className="button secondary" href="#community-corner">Reflect with us</a>
          </div>
        </div>
        <div className="hero-card" style={{ textAlign: 'center' }}>
          <Image src="/images/brand/glow-owl.png" alt="The DivaglamKreation Glow Owl" width={855} height={1186} sizes="180px" style={{ width: 'min(180px, 100%)', height: 'auto' }} priority />
          <p className="script-accent" style={{ fontSize: '2rem', marginBottom: 0 }}>Know HOO You Are</p>
        </div>
      </section>
      <section className="section" aria-labelledby="origin-title">
        <p className="eyebrow">Know HOO You Are</p>
        <h2 id="origin-title">The Story Behind Coffee &amp; Owl</h2>
        <p>It began with coffee, creativity, quiet moments, and an owl that asked a meaningful question:</p>
        <p><strong>Who are you?</strong></p>
        <p>Today, the Glow Owl remains our companion as we rediscover our identity, embrace our worth, and grow through life&apos;s changing seasons.</p>
        <a className="button secondary" href="/blog/it-started-with-this-owl">Read the original owl story</a>
      </section>
      <section className="section start-section" id="community-corner" aria-labelledby="corner-title" style={{ scrollMarginTop: '100px' }}>
        <p className="eyebrow">Community Corner</p>
        <h2 id="corner-title">A Moment with the Owl</h2>
        <article className="card">
          <h3>Our featured reflection</h3>
          <p>{communityPrompt}</p>
          <p>There is no perfect answer. Just your own honest reflection.</p>
          <h3>Share Your Reflection</h3>
          <p>Write privately in your journal, or share your reflection with DGK for review. You choose whether we may publish it. Please respond with kindness and honor other women’s experiences.</p>
          <ReflectionForm prompt={communityPrompt} />
          <div className="hero-actions">
            <a className="button" href={links.facebook} target="_blank" rel="noopener noreferrer">Connect on Facebook</a>
            <a className="button secondary" href={links.instagram} target="_blank" rel="noopener noreferrer">Find us on Instagram</a>
          </div>
        </article>
        <div style={{ marginTop: '2rem' }}>
          <h3>Around Our Table</h3>
          <p>A place for shared reflections, gentle encouragement, and meaningful connections.</p>
          <p>Every story deserves kindness. Every voice deserves respect.</p>
          <p>Only reflections shared with permission and reviewed by DGK appear here. This is a public, moderated space, not a private members-only forum.</p>
          {approvedReflections.length === 0 && <p>Our conversation is just beginning. Be the first to send a reflection.</p>}
          {approvedReflections.map(item => (
            <article className="card" key={item.id} style={{ marginBottom: '1rem', overflowWrap: 'anywhere' }}>
              <h4>{item.displayName}</h4>
              <p style={{ whiteSpace: 'pre-wrap' }}>{item.text}</p>
              {item.replies.map(reply => (
                <div className="details-card" key={reply.id}>
                  <strong>{reply.displayName}</strong>
                  <p style={{ whiteSpace: 'pre-wrap' }}>{reply.text}</p>
                </div>
              ))}
              <details style={{ marginTop: '1rem' }}>
                <summary style={{ cursor: 'pointer' }}>Offer a word of encouragement</summary>
                <ReflectionForm prompt={communityPrompt} replyTo={item.id} />
              </details>
            </article>
          ))}
        </div>
      </section>
      <section className="section" aria-labelledby="letters-title">
        <p className="eyebrow">Behind the Glow</p>
        <h2 id="letters-title">Letters from the Glow</h2>
        <p>Personal stories, faith-rooted encouragement, and gentle reminders to carry with you.</p>
        <div className="blog-grid">
          <article className="card">
            <h3>It Started With This Owl</h3>
            <p>The question that began our story.</p>
            <a className="button secondary" href="/blog/it-started-with-this-owl">Read the story</a>
          </article>
          <article className="card">
            <h3>The Art of Beginning Again</h3>
            <p>One small, faithful turn toward what matters.</p>
            <a className="button secondary" href="/blog/the-art-of-beginning-again">Read the Letter</a>
          </article>
          <article className="card">
            <h3>Letters from the Glow</h3>
            <p>Personal reflections and gentle encouragement for your own journey.</p>
            <a className="button secondary" href="/blog">Explore the Letters</a>
          </article>
        </div>
      </section>
      <section className="section" aria-labelledby="community-join-title">
        <div className="email-box">
          <p className="script-accent" style={{ fontSize: '2rem' }}>Faith. Flow. Flourish.</p>
          <h2 id="community-join-title">Stay Connected</h2>
          <p>Join the Glowlist and receive your complimentary 3-Day Pause journal, along with Letters from the Glow twice a month. No new account is needed to read or reflect here.</p>
          <p>There is always room for you here.</p>
          <p>With warmth,<br />Divag</p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <a className="button" href="/glowlist#join">Join the Glowlist</a>
            <a className="button secondary" href={links.pinterest} target="_blank" rel="noopener noreferrer">Find inspiration on Pinterest</a>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
