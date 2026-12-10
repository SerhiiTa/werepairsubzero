import { pageMetadata } from "../lib/seo";
import LegalPage from "../components/LegalPage";

export const metadata = pageMetadata(
  "/terms/",
  "Terms of Service | WeRepairSubZero",
  "Terms for using werepairsubzero.com, requesting Sub-Zero repair service, and receiving calls and text messages from WeRepairSubZero."
);

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="November 28, 2026">
      <p>
        These terms apply when you use werepairsubzero.com or our booking interface for AI
        assistants, or send a service request to WeRepairSubZero, operated by Houston Home Fix (&quot;we&quot;, &quot;us&quot;).
      </p>

      <h2>Our service</h2>
      <p>
        We repair and maintain Sub-Zero refrigerators, freezers, wine storage and undercounter
        units in the Houston area. We are an independent company specializing in out-of-warranty
        appliances and are not affiliated with Sub-Zero Group, Inc. If your unit is still under the
        manufacturer&apos;s warranty, contact Sub-Zero first. Work may be performed by independent
        technicians who are EPA 608 certified and insured.
      </p>

      <h2>Requests and appointments</h2>
      <ul>
        <li>Sending a request does not by itself confirm an appointment. We will contact you to confirm the date and time.</li>
        <li>Give accurate information and send requests only for yourself or for someone who has asked you to.</li>
        <li>An AI assistant may send a request only on behalf of a person who wants the service, and should tell that person about the calls and text messages described below.</li>
      </ul>

      <h2>Prices and warranty</h2>
      <ul>
        <li>The diagnostic visit is $120, applied toward the work if you proceed with the repair. Maintenance starts at $285.</li>
        <li>The final repair price depends on the problem. The technician gives you a quote before starting work.</li>
        <li>Repairs carry a 90-day warranty on labor and a 1-year warranty on parts.</li>
      </ul>

      <h2>Calls and text messages</h2>
      <ul>
        <li><strong>Program:</strong> WeRepairSubZero service messages.</li>
        <li><strong>Consent:</strong> by giving us your phone number with a service request, you agree that we may call and text you about that request only, never for marketing.</li>
        <li><strong>What we send:</strong> appointment scheduling and confirmations, technician arrival updates, questions about the repair, estimates and follow-up.</li>
        <li><strong>Frequency:</strong> message frequency varies.</li>
        <li><strong>Cost:</strong> message and data rates may apply.</li>
        <li><strong>Opt out:</strong> reply STOP to any text. You may receive one message confirming that you opted out. Opting out of texts does not cancel your service request.</li>
        <li><strong>Help:</strong> reply HELP, call <a href="tel:3464138813">(346) 413-8813</a>, or email <a href="mailto:info@werepairsubzero.com">info@werepairsubzero.com</a>.</li>
        <li>Mobile carriers are not liable for delayed or undelivered messages.</li>
        <li>Our <a href="/privacy/">Privacy Policy</a> explains how we handle your information.</li>
      </ul>

      <h2>Website use</h2>
      <p>
        Do not misuse the website or booking interface, including by sending false, automated spam
        or harmful requests. Website content is general information and may change. Sub-Zero is a
        trademark of its owner and is used only to describe the appliances we service.
      </p>

      <h2>Changes and governing law</h2>
      <p>
        We may update these terms by posting a new version on this page. These terms are governed
        by the laws of the State of Texas.
      </p>

      <h2>Contact us</h2>
      <p>
        WeRepairSubZero<br />
        Operated by Houston Home Fix<br />
        11020 Katy Fwy Suite #117, Houston, TX 77043<br />
        Phone: <a href="tel:3464138813">(346) 413-8813</a><br />
        Email: <a href="mailto:info@werepairsubzero.com">info@werepairsubzero.com</a>
      </p>
    </LegalPage>
  );
}
