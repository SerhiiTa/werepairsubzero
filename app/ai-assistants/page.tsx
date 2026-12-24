import { pageMetadata } from "../lib/seo";
import LegalPage from "../components/LegalPage";

export const metadata = pageMetadata(
  "/ai-assistants/",
  "Use WeRepairSubZero with AI Assistants | MCP Connector Guide",
  "How AI assistants such as Claude and ChatGPT can check our Houston service area, show starting prices and send a Sub-Zero repair request through our MCP connector."
);

const MCP_URL = "https://werepairsubzero-booking.werepairsubzero.workers.dev/mcp";

export default function AiAssistantsPage() {
  return (
    <LegalPage title="WeRepairSubZero for AI Assistants" updated="December 12, 2026">
      <p>
        WeRepairSubZero is an independent company that repairs Sub-Zero appliances in the Houston,
        Texas area. This page explains how an AI assistant can work with us through our public MCP
        connector. No account or sign-in is needed.
      </p>

      <h2>Connector address</h2>
      <p>
        Server URL (Streamable HTTP): <code>{MCP_URL}</code>
      </p>
      <p>
        In Claude, open Settings, then Connectors, then add a custom connector and paste the
        address above. Other MCP-compatible assistants accept the same address.
      </p>

      <h2>Tools</h2>
      <ul>
        <li><strong>check_service_area</strong> (read only): tells whether a 5-digit ZIP code is in our service area.</li>
        <li><strong>get_pricing</strong> (read only): returns our published starting prices and warranty terms.</li>
        <li><strong>request_repair</strong>: sends us a repair visit request with name, phone, address, ZIP code, a description of the problem, and a preferred date and arrival window.</li>
        <li><strong>request_callback</strong>: asks us to call the customer back when the details are not known yet.</li>
      </ul>

      <h2>Example requests</h2>
      <ul>
        <li>&quot;Do you repair Sub-Zero refrigerators in ZIP code 77041?&quot;</li>
        <li>&quot;How much does a Sub-Zero repair visit start at?&quot;</li>
        <li>&quot;My Sub-Zero freezer is making a loud noise. Please request a repair visit for Tuesday morning.&quot;</li>
        <li>&quot;Please have WeRepairSubZero call me about my wine cooler.&quot;</li>
      </ul>

      <h2>What to expect</h2>
      <ul>
        <li>A request is not a confirmed appointment. Our staff call the customer to confirm the time and price.</li>
        <li>Prices are starting prices, not final quotes.</li>
        <li>We repair Sub-Zero appliances only. If a unit is still under the manufacturer&apos;s warranty, contact Sub-Zero first.</li>
        <li>By providing a phone number, the customer agrees that we may call and text about this service request only, never for marketing. Message and data rates may apply; reply STOP to opt out.</li>
      </ul>

      <h2>Privacy and data</h2>
      <p>
        The two read-only tools use public information only. The request tools send the details
        the customer provides to our team and our customer management system. See our{" "}
        <a href="/privacy/">Privacy Policy</a> and <a href="/terms/">Terms of Service</a>.
      </p>

      <h2>Other ways to connect</h2>
      <ul>
        <li>Plain HTTP API for agents: <a href="https://werepairsubzero-booking.werepairsubzero.workers.dev/agent">/agent</a></li>
        <li>OpenAPI description: <a href="/openapi.json">openapi.json</a></li>
        <li>Machine-readable summary: <a href="/llms.txt">llms.txt</a></li>
      </ul>

      <h2>Listed in MCP directories</h2>
      <p>
        <a href="https://mcprush.com/to/werepairsubzero-mcp?ref=badge" target="_blank" rel="noopener">
          <img src="https://mcprush.com/badge/werepairsubzero-mcp/card.svg" alt="WeRepairSubZero MCP server on mcprush" width={360} loading="lazy" />
        </a>
      </p>

      <h2>Support</h2>
      <p>
        WeRepairSubZero<br />
        Operated by Houston Home Fix<br />
        Phone: <a href="tel:3464138813">(346) 413-8813</a><br />
        Email: <a href="mailto:info@werepairsubzero.com">info@werepairsubzero.com</a>
      </p>
    </LegalPage>
  );
}
