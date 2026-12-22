import { ListingBrowser } from "@/components/listing-browser";
import { NewsletterForm } from "@/components/newsletter-form";

export default function HomePage() {
  return (
    <>
      <ListingBrowser />
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <p className="eyebrow">STAY IN THE LOOP</p>
            <h2>Get CampusMart updates</h2>
            <p className="muted">Subscribe with your university email to receive marketplace updates.</p>
          </div>
          <NewsletterForm />
        </div>
      </footer>
    </>
  );
}
