import { pageMetadata } from '../metadata';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

export const metadata = pageMetadata("Policies", "Read DivaglamKreation policies for free printable journals, physical orders, shipping, returns, privacy, customer support, and personal-use product terms.", "/policies", "/images/brand/glow-owl.png");

export default function PoliciesPage() {
  return (
    <main className="site-shell" id="main-content">
      <SiteHeader />

      <section className="section policy-page">
        <p className="eyebrow">Customer Information</p>
        <h1>Shop policies</h1>
        <p className="trust-note">Last updated December 9, 2026.</p>
        <p>
          DivaglamKreation offers The 3-Day Pause as a free printable resource through the Glowlist and physical gifts available through our website. The Gentle Reset printed journal is being prepared for direct orders from DivaglamKreation but remains Coming Soon; Reflections is also not yet available to order. No paid downloadable journals are offered. These policies explain what customers can expect.
        </p>

        <div className="policy-stack">
          <article className="details-card" id="digital-downloads">
            <h2>Free Glowlist resource</h2>
            <p>
              The 3-Day Pause is a free journal PDF sent by email when you join the Glowlist.
              Please use a working email address and save your downloaded files.
            </p>
            <p>
              The free journal file is for the recipient&apos;s personal use only. They may be printed for personal use,
              but may not be resold, shared, redistributed, or used commercially without written permission.
            </p>
          </article>

          <article className="details-card" id="refunds">
            <h2>Refunds and order concerns</h2>
            <p>
              The 3-Day Pause is free and delivered by email through the Glowlist, so no purchase or refund
              is required. If you do not receive the journal or have trouble opening it, please contact us
              so we can help with access.
            </p>
            <p>
              For physical items purchased directly from DivaglamKreation, contact us within seven days
              of delivery if your item arrives damaged, defective, or incorrect, with your order details
              and photographs if available. Eligible concerns will be reviewed for an appropriate resolution.
              Return requests for eligible direct orders may be made within 14 days of delivery.
              Earlier orders placed through a third-party retailer follow that retailer&apos;s return and refund processes.
            </p>
            <p>
              Full details on returns, cancellations, and refunds are in our{' '}
              <a className="text-link" href="/return-policy">Return &amp; Refund Policy</a>.
            </p>
          </article>

          <article className="details-card" id="shipping">
            <h2>Shipping and fulfillment</h2>
            <p>
              Physical products purchased directly from DivaglamKreation are fulfilled by us. This will include
              The Gentle Reset journal once orders officially open. Coming Soon items cannot be ordered yet.
              Shipping charges and delivery details for available items are shown during checkout.
              Delivery estimates are not guarantees and may be affected by the carrier, weather, or holidays.
            </p>
            <p>
              Customers are responsible for providing a complete and accurate shipping address. Contact us as
              soon as possible if an address needs correction; changes cannot be guaranteed after fulfillment begins.
            </p>
          </article>

          <article className="details-card" id="privacy">
            <h2>Privacy</h2>
            <p>
              DivaglamKreation uses customer information only as needed to provide products, fulfill orders,
              answer support requests, and send requested Glowlist updates. Checkout services such as GoDaddy Payments process payment information for eligible direct orders
              under their own privacy practices, and Flodesk manages Glowlist email signups.
            </p>
            <p>
              DivaglamKreation does not sell customer contact information. Customers may unsubscribe from
              marketing messages using the link included in those messages.
            </p>
          </article>

          <article className="details-card" id="community-privacy">
            <h2>Community participation and privacy</h2>
            <p>The Community Corner is for adults 18 and over. Participation is optional. Reflections and encouragement are sent to DGK by email and reviewed before publication. Your email address will not be published. Only your chosen display name (or “A DGK community member”) and approved reflection may appear publicly when you expressly permit publication. Otherwise, your message is private. Sending a reflection does not sign you up for the Glowlist.</p>
            <p>Please share kindly, avoid personal attacks, advertising, private information about others, and sensitive personal details. DGK may decline or remove contributions that do not fit this purpose. This is a public reflection space, not confidential counseling or an emergency service.</p>
            <p>To request removal of a published contribution or ask about your message, email <a className="text-link" href="mailto:divaglamkreation@gmail.com">divaglamkreation@gmail.com</a>. Public material may have been copied or cached elsewhere, so avoid sharing details you would not want to be public.</p>
          </article>

          <article className="details-card" id="terms">
            <h2>Website and product terms</h2>
            <p>
              Website content, product designs, writing, graphics, and the DivaglamKreation brand are protected
              creative work. Visitors may browse and purchase for personal use but may not copy, republish,
              scrape, reproduce, or commercially exploit the content without written permission.
            </p>
            <p>
              Product colors may appear slightly different across screens and printed materials. DivaglamKreation
              may update products, prices, availability, and these policies as the shop grows.
            </p>
          </article>
        </div>

        <div className="email-box policy-contact">
          <p className="eyebrow">Questions?</p>
          <h2>We&apos;re here to help.</h2>
          <p>Email order and policy questions to divaglamkreation@gmail.com.</p>
          <a className="button" href="mailto:divaglamkreation@gmail.com">Contact Customer Care</a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}