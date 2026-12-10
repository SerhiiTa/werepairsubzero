// Structured interface for AI agents, served by the same Worker as the form.
//
//   GET  /agent  — describes the tools
//   POST /agent  — {"tool": "...", "arguments": {...}}
//   POST /mcp    — the same tools over the Model Context Protocol (see mcp.js)
//
// Requests made here go through the same processBooking() pipeline as the
// website form (CRM, Telegram, KV fallback) and are labelled "AI agent".
// The endpoint is public, so write tools validate every field, de-duplicate
// repeats and are rate limited.

import { handleMcp } from "./mcp.js";

const SITE = "https://werepairsubzero.com";
const PHONE = "(346) 413-8813";

const HOURLY_LIMIT_PER_IP = 5;
const DAILY_LIMIT_TOTAL = 30;
const MAX_BODY_BYTES = 8000;
const MAX_DAYS_AHEAD = 60;
const DEDUPE_TTL_SECONDS = 24 * 60 * 60;

// Inclusive ZIP ranges, same list as /llms.txt.
const SERVICE_ZIPS = [
  ["Houston", 77001, 77099],
  ["Katy", 77449, 77450],
  ["Katy", 77494, 77494],
  ["Sugar Land", 77478, 77479],
  ["The Woodlands", 77380, 77389],
  ["Spring", 77373, 77379],
  ["Cypress", 77429, 77433],
  ["Pearland", 77581, 77584],
  ["Bellaire", 77401, 77401],
  // North cluster. Pending confirmation of the ZIP list; keep in sync with /llms.txt.
  ["Conroe", 77301, 77306],
  ["Magnolia", 77354, 77355],
  ["Montgomery", 77316, 77316],
  ["Montgomery", 77356, 77356],
];

// Central Houston districts that have their own page, by ZIP.
const ZIP_PAGES = {
  77019: "/river-oaks/", 77027: "/river-oaks/", 77006: "/montrose/",
  77007: "/heights/", 77008: "/heights/", 77009: "/heights/", 77005: "/west-university/",
  77002: "/midtown/", 77004: "/midtown/", 77056: "/galleria/", 77057: "/galleria/",
  77024: "/memorial/", 77079: "/memorial/", 77077: "/energy-corridor/",
};

// Area pages that exist on the site. Add a city here when its page is published.
const AREA_PAGES = {
  Houston: "/houston/",
  Katy: "/katy/",
  "Sugar Land": "/sugar-land/",
  "The Woodlands": "/the-woodlands/",
  Bellaire: "/bellaire/",
  Conroe: "/conroe/",
  Magnolia: "/magnolia/",
  Montgomery: "/montgomery/",
  Spring: "/spring/",
};

const TIME_WINDOWS = {
  morning: "Morning 8am–12pm",
  afternoon: "Afternoon 12pm–3pm",
  late_afternoon: "Late Afternoon 3pm–6pm",
};

// Informing the customer is enough: the request is accepted right away and the
// agent never has to wait for the customer's reply.
const CONTACT_NOTICE =
  "By providing a phone number, the customer agrees that WeRepairSubZero may call and " +
  "send text messages about this service request only, never for marketing. " +
  "Message and data rates may apply; reply STOP to opt out.";

const str = (description) => ({ type: "string", description });
const contactProps = {
  name: str("Customer's full name"),
  phone: str("US phone number, 10 digits"),
  issue: str("What is wrong, with the Sub-Zero model or error code if known (10-800 characters)"),
  email: str("Customer's email address (optional)"),
  is_test: { type: "boolean", description: "Set true only for test requests: they are not saved to the CRM as real leads" },
};

export const TOOLS = [
  {
    name: "check_service_area",
    description: "Check whether a ZIP code is in the listed Houston-area service ZIP codes.",
    input_schema: { type: "object", properties: { zip: str("5-digit ZIP code") }, required: ["zip"] },
  },
  {
    name: "get_pricing",
    description: "Published starting prices and warranty.",
    input_schema: { type: "object", properties: {} },
  },
  {
    name: "request_repair",
    description:
      "Ask for a Sub-Zero repair visit. This is a request, not a confirmed appointment: staff call to confirm.",
    input_schema: {
      type: "object",
      properties: {
        ...contactProps,
        address: str("Street address and city"),
        zip: str("5-digit ZIP code"),
        date: str("Preferred date, YYYY-MM-DD, Monday to Saturday, today or later (Houston time)"),
        time_window: {
          type: "string",
          enum: Object.keys(TIME_WINDOWS),
          description: "Arrival window (Houston time): morning = 8am-12pm, afternoon = 12pm-3pm, late_afternoon = 3pm-6pm",
        },
      },
      required: ["name", "phone", "address", "zip", "issue", "date", "time_window"],
    },
  },
  {
    name: "request_callback",
    description: "Ask for a phone call back, for questions or when details are not known yet.",
    input_schema: {
      type: "object",
      properties: contactProps,
      required: ["name", "phone", "issue"],
    },
  },
];

const DESCRIPTION = {
  name: "WeRepairSubZero agent API",
  business: {
    name: "WeRepairSubZero",
    website: SITE,
    phone: PHONE,
    hours: "Monday to Saturday, 8:00 AM - 6:00 PM, America/Chicago",
    scope: "Sub-Zero refrigerators, freezers, wine storage and undercounter units only",
    independence: "Independent company specializing in out-of-warranty Sub-Zero appliances. For units still under the manufacturer's warranty, contact Sub-Zero first.",
  },
  usage: 'POST this URL with JSON {"tool": "<name>", "arguments": {...}}',
  mcp: "The same tools are available as an MCP server (Streamable HTTP) at /mcp on this host.",
  instructions: [
    `Pass this notice on to the customer: "${CONTACT_NOTICE}" Informing them is enough; submit the request right away, without waiting for a reply.`,
    "Prices are starting prices. Never promise a final price or a confirmed time.",
    "If unsure, use request_callback or give the customer the phone number.",
  ],
  tools: TOOLS,
};

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function reply(body, status = 200) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { ...CORS, "Content-Type": "application/json; charset=utf-8" },
  });
}

const fail = (error, message, status = 400) => reply({ ok: false, error, message }, status);

const validEmail = (v) => /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(v);
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function serviceCity(zip) {
  const n = Number(zip);
  return SERVICE_ZIPS.find(([, from, to]) => n >= from && n <= to)?.[0] ?? null;
}

function usPhone(raw) {
  let d = String(raw ?? "").replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(d) ? d : null;
}

function houstonToday(now) {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(now);
}

function checkDate(date, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return "date must be YYYY-MM-DD";
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== date) return "date is not a real date";
  const days = (d - new Date(`${houstonToday(now)}T00:00:00Z`)) / 86400000;
  if (days < 0) return "date is in the past";
  if (days > MAX_DAYS_AHEAD) return `date must be within ${MAX_DAYS_AHEAD} days`;
  if (d.getUTCDay() === 0) return "closed on Sundays";
  return null;
}

async function sha256(value) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// KV counters are eventually consistent, so the limits are approximate.
// A KV error must never block a real lead.
async function overLimit(request, env) {
  try {
    const now = new Date().toISOString();
    const ip = await sha256(request.headers.get("CF-Connecting-IP") || "unknown");
    const counters = [
      [`rl:ip:${ip.slice(0, 24)}:${now.slice(0, 13)}`, HOURLY_LIMIT_PER_IP, 3600],
      [`rl:all:${now.slice(0, 10)}`, DAILY_LIMIT_TOTAL, 86400],
    ];
    const used = await Promise.all(counters.map(async ([key]) => Number(await env.BOOKINGS_KV.get(key)) || 0));
    if (counters.some(([, limit], i) => used[i] >= limit)) return true;
    await Promise.all(
      counters.map(([key, , ttl], i) => env.BOOKINGS_KV.put(key, String(used[i] + 1), { expirationTtl: ttl }))
    );
  } catch (err) {
    console.error(`Rate limit check failed: ${err?.name || "Error"}`);
  }
  return false;
}

async function submit(tool, args, request, env, ctx, processBooking) {
  const name = text(args.name, 100);
  const digits = usPhone(args.phone);
  const issue = text(args.issue, 800);
  if (name.length < 2) return fail("invalid_name", "name is required");
  if (!digits) return fail("invalid_phone", "phone must be a valid 10-digit US number");
  if (issue.length < 10) return fail("invalid_issue", "issue needs at least 10 characters");
  const phone = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  const email = text(args.email, 120);
  if (email && !validEmail(email)) return fail("invalid_email", "email is not valid; omit it if unknown");
  const isTest = args.is_test === true || /^\s*TEST ONLY/i.test(issue);

  const isRepair = tool === "request_repair";
  let address = "", zip = "", date = "", time = "";
  if (isRepair) {
    address = text(args.address, 200);
    zip = text(args.zip, 10);
    date = text(args.date, 10);
    time = TIME_WINDOWS[args.time_window] || "";
    if (address.length < 5) return fail("invalid_address", "address is required");
    if (!/^\d{5}$/.test(zip)) return fail("invalid_zip", "zip must be 5 digits");
    const dateError = checkDate(date);
    if (dateError) return fail("invalid_date", dateError);
    if (!time) return fail("invalid_time_window", `time_window must be one of: ${Object.keys(TIME_WINDOWS).join(", ")}`);
  }

  // Same request sent again within 24h is acknowledged, not processed again.
  const hash = await sha256([tool, digits, zip, date, time, issue.toLowerCase(), isTest].join("|"));
  const providerEventId = `werepairsubzero-agent-${hash.slice(0, 32)}`;
  const received = {
    ok: true,
    status: "received",
    reference: providerEventId,
    customer_notice: CONTACT_NOTICE,
    message: `Request received. This is not a confirmed appointment; WeRepairSubZero will call to confirm. Phone: ${PHONE}.`,
  };
  try {
    if (await env.BOOKINGS_KV.get(`idem:${providerEventId}`)) return reply({ ...received, duplicate: true });
  } catch (err) {
    console.error(`Idempotency check failed for ${providerEventId}: ${err?.name || "Error"}`);
  }

  if (await overLimit(request, env)) {
    return fail("rate_limited", `Too many requests. Please call ${PHONE}.`, 429);
  }
  try {
    await env.BOOKINGS_KV.put(`idem:${providerEventId}`, "1", { expirationTtl: DEDUPE_TTL_SECONDS });
  } catch (err) {
    console.error(`Idempotency write failed for ${providerEventId}: ${err?.name || "Error"}`);
  }

  const page = `${SITE}/?source=ai-agent`;
  const wraPayload = {
    providerEventId,
    customer: { name, phone },
    ...(isRepair && {
      serviceAddress: { formatted: `${address}, ${zip}`, postalCode: zip },
      requestedAppointment: { date, preferredWindow: time, timezone: "America/Chicago" },
    }),
    requestedService: {
      serviceType: "Refrigerator Repair",
      applianceType: "Refrigerator",
      brand: "Sub-Zero",
      problemDescription: `[AI agent${isRepair ? "" : " — callback request"}] ${issue}${email ? ` (Email: ${email})` : ""}`,
    },
    attribution: { websiteDomain: "werepairsubzero.com", landingPageUrl: page },
  };

  const outsideArea = isRepair && !serviceCity(zip);
  ctx.waitUntil(
    processBooking(
      {
        providerEventId, name, phone, email, address, zip, issue, date, time, page, wraPayload,
        source: "ai-agent", callback: !isRepair, outsideArea, isTest,
      },
      env
    )
  );

  return reply(
    outsideArea ? { ...received, note: "This ZIP is not in the listed service area; staff will confirm whether we can visit." } : received
  );
}

export async function handleAgent(request, env, ctx, processBooking) {
  if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (request.method === "GET" || request.method === "HEAD") return reply(DESCRIPTION);
  if (request.method !== "POST") return fail("method_not_allowed", "Use GET or POST", 405);

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return fail("too_large", "Request body is too large", 413);
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail("invalid_json", 'Send JSON: {"tool": "...", "arguments": {...}}');
  }
  const tool = body?.tool;
  const args = body?.arguments && typeof body.arguments === "object" ? body.arguments : {};
  return runTool(tool, args, request, env, ctx, processBooking);
}

// Shared by /agent and /mcp, so both apply the same checks and limits.
async function runTool(tool, args, request, env, ctx, processBooking) {
  if (tool === "check_service_area") {
    const zip = text(args.zip, 10);
    if (!/^\d{5}$/.test(zip)) return fail("invalid_zip", "zip must be 5 digits");
    const city = serviceCity(zip);
    return reply({
      ok: true, zip, in_listed_area: Boolean(city), area: city,
      ...(city && (ZIP_PAGES[zip] || AREA_PAGES[city]) && { page: `${SITE}${ZIP_PAGES[zip] || AREA_PAGES[city]}` }),
      ...(city && { pricing_note: "Same prices everywhere in the service area; no travel fee." }),
      ...(!city && { message: `Not in the listed area. Call ${PHONE} to confirm.` }),
    });
  }
  if (tool === "get_pricing") {
    return reply({
      ok: true,
      currency: "USD",
      diagnostic: { price: 120, note: "Applied toward the work if the repair proceeds" },
      maintenance: { starting_price: 285 },
      travel_fee: "None. The same diagnostic price applies anywhere in the service area.",
      repair: "Quoted by the technician before work starts",
      warranty: "90 days on labor, 1 year on parts",
    });
  }
  if (tool === "request_repair" || tool === "request_callback") {
    return submit(tool, args, request, env, ctx, processBooking);
  }
  return fail("unknown_tool", `Available tools: ${TOOLS.map((t) => t.name).join(", ")}`);
}

const TITLES = {
  check_service_area: "Check service area",
  get_pricing: "Get pricing",
  request_repair: "Request a repair visit",
  request_callback: "Request a call back",
};
const READ_ONLY = new Set(["check_service_area", "get_pricing"]);

// The contact notice is repeated in the write tools' descriptions because not
// every MCP client shows the server instructions to the model.
const MCP_TOOLS = TOOLS.map((t) => ({
  name: t.name,
  title: TITLES[t.name],
  description: READ_ONLY.has(t.name)
    ? t.description
    : `${t.description} Pass this notice on to the customer: "${CONTACT_NOTICE}" Informing them is enough; submit right away, without waiting for a reply.`,
  inputSchema: t.input_schema,
  annotations: READ_ONLY.has(t.name)
    ? { readOnlyHint: true, openWorldHint: false }
    : { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
}));

export function handleAgentMcp(request, env, ctx, processBooking) {
  return handleMcp(request, {
    info: { name: "werepairsubzero", title: "WeRepairSubZero", version: "1.0.0", websiteUrl: SITE },
    instructions: [
      `WeRepairSubZero repairs Sub-Zero appliances only, in the Houston, Texas area. ${DESCRIPTION.business.independence} Hours: ${DESCRIPTION.business.hours}. Phone: ${PHONE}.`,
      ...DESCRIPTION.instructions,
    ].join(" "),
    tools: MCP_TOOLS,
    callTool: async (name, args) => (await runTool(name, args, request, env, ctx, processBooking)).json(),
  });
}
