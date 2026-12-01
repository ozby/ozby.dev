import {
  createContactFormHandler,
  type ContactFormConfig,
  type EmailBinding,
} from "@webpresso/forms";
import { createTurnstileVerifier } from "@webpresso/forms/adapters/turnstile";

export type WorkerEnv = Pick<Env, "ASSETS"> & {
  readonly EMAIL?: EmailBinding;
  readonly CONTACT_TURNSTILE_SITE_KEY?: string;
  readonly CONTACT_TURNSTILE_SECRET_KEY?: string;
};

const CONTACT_FORM_CONFIG: ContactFormConfig = {
  siteName: "ozby.dev",
  from: "info@ozby.dev",
  internalRecipients: ["ozberk@gmail.com"],
  customerEmailField: "email",
  customerNameField: "name",
  redirectPath: "/contact",
  subjects: {
    internal: "New ozby.dev contact message",
    confirmation: "I received your message",
  },
  internalIntro: "New ozby.dev contact form message.",
  confirmationText: (values) =>
    [
      `Hi ${values.name || "there"},`,
      "",
      "I received your message and will reply when I can.",
    ].join("\n"),
  fields: [
    { name: "name", label: "Name", required: true, maxLength: 120 },
    { name: "email", label: "Email", required: true, type: "email", maxLength: 254 },
    { name: "message", label: "Message", required: true, type: "textarea", maxLength: 2_000 },
  ],
};

const noStoreJsonHeaders = {
  "cache-control": "no-store",
  "content-type": "application/json; charset=utf-8",
} as const;

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      const contactFormHandler = createContactFormHandler(CONTACT_FORM_CONFIG, {
        captcha: createTurnstileVerifier({ secret: env.CONTACT_TURNSTILE_SECRET_KEY ?? "" }),
        logger: console,
      });
      return contactFormHandler(request, { email: env.EMAIL });
    }

    if (request.method === "GET" && url.pathname === "/api/contact/config") {
      return new Response(
        JSON.stringify({ turnstileSiteKey: env.CONTACT_TURNSTILE_SITE_KEY ?? "" }),
        {
          headers: noStoreJsonHeaders,
        },
      );
    }

    if (request.method === "GET" && url.pathname === "/health") {
      return new Response(JSON.stringify({ ok: true, service: "ozby.dev" }), {
        headers: noStoreJsonHeaders,
      });
    }

    return env.ASSETS.fetch(request);
  },
};
