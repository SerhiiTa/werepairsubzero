import { pageMetadata } from "../lib/seo";
import LegalPage from "../components/LegalPage";

export const metadata = pageMetadata(
  "/privacy/",
  "Privacy Policy | WeRepairSubZero",
  "How WeRepairSubZero collects, uses and protects your information, including phone numbers and text message consent."
);

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 27, 2026">
      <p>
        This policy explains how WeRepairSubZero, operated by Houston Home Fix
        (&quot;we&quot;, &quot;us&quot;), handles information collected through werepairsubzero.com,
        our booking interface for AI assistants, and our calls, text messages and email.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>Details you send us: name, phone number, service address, ZIP code, a description of the problem, and your preferred date and time.</li>
        <li>Communications with us: calls, text messages and emails.</li>
        <li>Requests sent by an AI assistant on your behalf: the same details, as the assistant provides them.</li>
        <li>Technical data: the page a request was sent from, and standard server data such as IP address and browser type. We use IP address data to limit spam and abuse.</li>
        <li>Website analytics: with your permission, we use Google Analytics, which uses cookies and similar technology to measure visits and actions on the site.</li>
        <li><strong>First-party website analytics.</strong> If you select Accept, we collect aggregate statistics about public page views, phone and booking button clicks, form starts, accepted service requests and chat openings to improve our website and services. This analytics uses no tracking cookies or persistent visitor identifiers. Our analytics storage does not retain IP addresses, personal data, form contents or advertising identifiers. Hosting providers may process network information separately in infrastructure logs. We retain daily aggregates for 13 months. We do not send these events to Google. We do not collect these statistics before you accept, when you select Essential only or when Global Privacy Control is detected. You can change your choice through Privacy Settings.</li>
      <li>We count privacy banner displays, choices and changes in Privacy Settings, including before a choice and when you select Essential only. These daily totals are separate from optional Google Analytics. The counter uses no cookies or visitor identifiers and records only the site, date and event totals, not your IP address or page URL. Hosting providers may process network data for security. We skip these counts when Global Privacy Control is detected.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your request, and to schedule and perform the service.</li>
        <li>To call or text you about your service request.</li>
        <li>To keep service, warranty and business records.</li>
        <li>To prevent spam, fraud and duplicate requests.</li>
        <li>To understand how the website is used and improve it.</li>
        <li>To meet legal obligations.</li>
      </ul>

      <h2>Who receives it</h2>
      <p>We do not sell your personal information. We share it only as needed with:</p>
      <ul>
        <li>Technicians, including independent contractors, assigned to your job.</li>
        <li>Service providers that help us run the business, such as website hosting, request processing, customer management, messaging, phone and analytics providers.</li>
        <li>Authorities or other parties when the law requires it or to protect our rights.</li>
      </ul>

      <h2>Text messages and mobile information</h2>
      <p>
        No mobile information will be shared with third parties or affiliates for marketing or
        promotional purposes. Text messaging originator opt-in data and consent will not be shared
        with any third parties, except service providers and phone carriers that need it to deliver
        our messages and handle your request. All other categories of sharing described in this
        policy exclude that data and consent.
      </p>
      <p>
        We send texts about your service request only, never for marketing. Message frequency
        varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. See
        our <a href="/terms/">Terms of Service</a>.
      </p>

      <h2>How long we keep it and how we protect it</h2>
      <p>
        We keep information for as long as needed to provide service, keep business and warranty
        records, and meet legal requirements. We use reasonable measures to protect it, but no
        method of transmission or storage is completely secure.
      </p>

      <h2 id="cookies-and-external-tools">Optional analytics and advertising measurement</h2>
      <p>Google Analytics and Google Ads measurement are off until you choose Accept. With permission we retain a Google advertising click identifier (GCLID, GBRAID or WBRAID) in the current browser tab and may send it with your service request to our CRM. We may share that identifier and qualified leads, confirmed bookings or completed paid repair values with Google Ads for measurement. No names, telephone numbers or street addresses are sent to Google Ads for this purpose. Advertising personalization is disabled. Choose Essential only to decline without affecting service. We remember your choice for up to 180 days, honor Global Privacy Control and provide Privacy settings in the footer for future activity. Contact us to withdraw permission for previously submitted requests. See <a href="https://policies.google.com/privacy">Google’s Privacy Policy</a>.</p>
      <h2>Your choices</h2>
      <ul>
        <li>Ask us to access, correct or delete your information by phone or email. We may need to keep some records where the law requires it.</li>
        <li>Stop text messages at any time by replying STOP.</li>
        <li>Block or delete cookies in your browser settings.</li>
      </ul>

      <h2>Children</h2>
      <p>Our services are intended for adults. We do not knowingly collect information from children under 13.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will post the new version on this page with a new effective date.</p>

      <h2>Contact us</h2>
      <p>
        WeRepairSubZero<br />
        Operated by Houston Home Fix<br />
        Serving the Houston, TX area<br />
        Phone: <a href="tel:3464138813">(346) 413-8813</a><br />
        Email: <a href="mailto:info@werepairsubzero.com">info@werepairsubzero.com</a>
      </p>
    </LegalPage>
  );
}
