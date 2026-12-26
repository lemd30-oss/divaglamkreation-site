import { pageMetadata } from '../../metadata';
import { SiteFooter } from '../../components/SiteFooter';
import { SiteHeader } from '../../components/SiteHeader';
import { links } from '../../home-content';

export const metadata = pageMetadata('Your Worth Was Never a Checklist', "Before you grade this year by what you didn't finish, a faith-rooted December reflection on worth, unseen effort, and one journal question to sit with.", '/blog/your-worth-was-never-a-checklist', '/images/brand/glow-owl.png');

export default function YourWorthChecklistBlogPage() {
  return (
    <main className="blog-page-shell" id="main-content">
      <SiteHeader />
      <article className="dgk-blog-paper">
        <header className="blog-hero-paper">
          <p className="blog-brand">DIVAGLAMKREATION</p>
          <p className="blog-tagline">Faith. Flow. Flourish.</p>

          <div className="blog-hero-title">
            <h1>
              <span>Your Worth Was</span>
              <em>Never a Checklist</em>
            </h1>
            <div className="blog-gold-line" aria-hidden="true" />
          </div>

          <div className="blog-intro-copy">
            <p>December has a way of handing us a clipboard.</p>
            <p>
              Somewhere between the last bills of the year and the first carols on the radio, a lot
              of us start grading ourselves. The goals we wrote down in January. The projects still
              half done. The closet we meant to clear, the calls we meant to return, the woman we
              thought we’d be by now.
            </p>
            <p>And that list is rarely kind. It only counts what got finished.</p>
          </div>

          <aside className="blog-quote-card">
            A December reflection for the woman who carried more this year than anyone saw.
          </aside>
        </header>

        <section className="blog-reading-card">
          <div className="blog-section-block">
            <h2>What the List Leaves Out</h2>
            <p>
              Here’s what I’ve noticed about year-end lists. They never have a line for the things
              that took the most out of us.
            </p>
            <p>
              There’s no box for the prayer you whispered on a night you were too tired for full
              sentences. No box for the courage it took to begin again after something fell apart. No
              box for the morning you sat still with your coffee instead of pushing through one more
              thing.
            </p>
            <p>
              Those moments don’t look like accomplishments. Nobody posts them. Most of the time,
              nobody even knows they happened.
            </p>
            <p>They still count. Some of them may count most of all.</p>
          </div>

          <div className="blog-section-block">
            <h2>Where Your Worth Comes From</h2>
            <p>DivaglamKreation started with an owl canvas and one question: Who are you?</p>
            <p>
              Notice what that question doesn’t ask. It doesn’t ask what you got done this year, or
              whether you kept every promise you made to yourself in January. It asks who you are,
              and then it waits.
            </p>
            <p>
              That’s the part the checklist gets wrong. A checklist measures output. Your worth was
              never output. It was there before the first task of the year, and it will still be
              there after the last one.
            </p>
            <p>Scripture says it plainly:</p>
            <blockquote className="blog-scripture">
              <p>
                “But the LORD said unto Samuel, Look not on his countenance, or on the height of his
                stature; because I have refused him: for the LORD seeth not as man seeth; for man
                looketh on the outward appearance, but the LORD looketh on the heart.” (1 Samuel
                16:7, KJV)
              </p>
            </blockquote>
            <p>God was never reviewing your list. He was looking at you.</p>

            <h3>A Gentle Truth</h3>
            <p>You mattered before anyone was looking. And your worth was never up for review.</p>
          </div>

          <div className="blog-section-block">
            <h2>Three Ways to Close the Year Without Grading It</h2>
            <p>
              You don’t need a new system for this. A few quiet minutes and one honest page are
              enough.
            </p>
            <ol className="blog-steps">
              <li>
                <strong>Make a second list.</strong> Next to what you finished, write what you
                carried: the season you got through, the people you showed up for, the hard thing
                you didn’t quit. Let both lists live on the same page.
              </li>
              <li>
                <strong>Change the question.</strong> Instead of asking “Did I do enough this year?”
                ask “Where did I see God’s faithfulness this year?” The first question hunts for
                gaps. The second one finds grace.
              </li>
              <li>
                <strong>Let one thing wait.</strong> Pick one task that can move to January and let
                it go there. Then notice that you are still whole with it undone.
              </li>
            </ol>
          </div>

          <div className="blog-section-block">
            <h2>A December Question for Your Journal</h2>
            <p>
              <strong>Who am I when I have nothing to prove?</strong>
            </p>
            <p>
              Pour a cup and sit with it. You don’t have to finish the answer in one sitting. Some of
              the truest answers come slowly, over a few quiet mornings. Write down whatever comes,
              even if it’s only one word.
            </p>
          </div>

          <aside className="blog-prayer-card">
            <h3>A Prayer for the End of the Year</h3>
            <p>
              Lord, before I count what I didn’t get done, help me see what You saw. The tired
              prayers. The quiet courage. The small, faithful steps no one else noticed. Thank You
              that my worth was settled in You long before this year began. Teach me to close it with
              gratitude instead of a grade. Amen.
            </p>
          </aside>

          <div className="blog-divider" aria-hidden="true" />

          <div className="blog-section-block">
            <p>
              Every woman matters. That includes the woman reading this with an unfinished list
              beside her.
            </p>
          </div>

          <footer className="blog-soft-signature">
            <p>With grace,</p>
            <p>DivaglamKreation</p>
          </footer>
        </section>

        <section className="blog-soft-cta">
          <p className="eyebrow">A Gentle Place to Begin</p>
          <h2>If this year left you tired, you don’t have to sort it all out today.</h2>
          <p>
            The 3-Day Pause is a free three-day reflection journal with room for faith, quiet, and
            remembering that you matter. Join the Glowlist and it comes to your inbox, along with
            Letters from the Glow twice a month.
          </p>
          <a className="button" href={links.gentleReset}>Get The 3-Day Pause — Free</a>
        </section>
      </article>
      <SiteFooter />
    </main>
  );
}
