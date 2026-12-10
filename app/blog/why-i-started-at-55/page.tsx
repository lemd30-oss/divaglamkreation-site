import { pageMetadata } from '../../metadata';
import { SiteFooter } from '../../components/SiteFooter';
import { SiteHeader } from '../../components/SiteHeader';

export const metadata = pageMetadata(
  'Why I started at 55',
  'I was 55 when I began building DivaglamKreation.',
  '/blog/why-i-started-at-55',
  '/images/brand/glow-owl.png',
);

export default function WhyIStartedAt55Page() {
  return (
    <main className="blog-page-shell" id="main-content">
      <SiteHeader />
      <article className="dgk-blog-paper">
        <header className="blog-hero-paper">
          <p className="blog-brand">DIVAGLAMKREATION</p>
          <p className="blog-tagline">Faith. Flow. Flourish.</p>

          <div className="blog-hero-title">
            <h1>
              <span>Why I started at 55</span>
            </h1>
            <div className="blog-gold-line" aria-hidden="true" />
          </div>
        </header>

        <section className="blog-reading-card">
          <div className="blog-section-block">
            <p>Hi friend,</p>
            <p>I was 55 when I began building DivaglamKreation.</p>
            <p>
              Not 25. Not with a big plan or a team. Just an owl canvas, a question I couldn&apos;t
              stop thinking about, and a quiet hope that I could leave something lasting for my
              grandchildren.
            </p>
            <p>
              Some days I wondered if I&apos;d started too late. Whether the world needed one more
              journal. Whether a woman my age could build something from scratch.
            </p>
            <p>
              But the question that started it all, <em>Who are you?</em>, doesn&apos;t have an age
              limit. Neither does the answer.
            </p>
            <p>So I kept going. Slowly. Two years on my website alone. And I&apos;m glad I stayed.</p>
            <p>
              Here&apos;s what I&apos;ve learned: <strong>it is not too late to begin.</strong> Not
              for the business you&apos;re dreaming about. Not for the habit you keep postponing.
              Not for the woman you&apos;re still becoming.
            </p>
            <p>
              You mattered before anyone was looking. And you still matter in every season,
              including this one.
            </p>
            <p>
              <strong>A prompt for this week:</strong>
              <br />
              <em>What do I want the women I love to know I believed about them?</em>
            </p>
            <p>Write it down. Say it out loud. Or give it to someone you love.</p>
            <p>
              <strong>If you&apos;re thinking of gifts this season:</strong>
              <br />
              Every piece in my shop was made with one thought: a woman who needs to hear she
              matters. If someone on your list needs a quiet pause, you&apos;ll find something
              here.
            </p>
            <div className="hero-actions">
              <a className="button" href="/gift-guide">
                Shop the Gift Guide →
              </a>
              <a className="button secondary" href="/dragonfly-keychain">
                Dragonfly Reminder Charm · $9.99 →
              </a>
            </div>
            <p>I&apos;m so glad you&apos;re here.</p>
          </div>

          <footer className="blog-soft-signature">
            <p>With grace,</p>
            <p>Divag</p>
          </footer>

          <div className="blog-section-block">
            <p>P.S. Hit reply and tell me who you&apos;re thinking of this season. I read every message.</p>
          </div>
        </section>
      </article>
      <SiteFooter />
    </main>
  );
}
