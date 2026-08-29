import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy & Data Handling | Dalessandro & Guarascio LLC",
  description:
    "How we collect, use, and protect your information. AI disclosure, data retention, and your rights.",
};

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 text-gray-900 dark:text-gray-100">
      <h1 className="text-4xl font-bold mb-2 tracking-tight">Privacy & Data Handling</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-12">
        Version 1.0 &mdash; Last updated February 19, 2026
      </p>

      <section className="mb-10">
        <p className="text-lg leading-relaxed">
          Dalessandro &amp; Guarascio LLC (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) operates this
          website (the &ldquo;Site&rdquo;). This page explains how we collect, use, and protect information when you
          visit our Site or contact us.
        </p>
      </section>

      <Section title="1. Information We Collect">
        <p className="font-semibold mb-1">Information you provide:</p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>Name, email address, company name, and message content submitted through contact forms or booking links</li>
          <li>Any additional information you choose to include in your inquiry</li>
        </ul>
        <p className="font-semibold mb-1">Information collected automatically:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>IP address, browser type, pages visited, and time spent on site (via standard web analytics)</li>
          <li>Cookies and similar tracking technologies (see Section 5)</li>
        </ul>
      </Section>

      <Section title="2. How We Use Your Information">
        <p className="mb-3">We use the information we collect to:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Respond to your inquiry or service request</li>
          <li>Schedule and conduct discovery calls</li>
          <li>Send project proposals and service information</li>
          <li>Improve our website and services</li>
        </ul>
        <p className="mt-4">
          We do <strong>not</strong> sell, rent, or share your personal information with third parties for marketing purposes.
        </p>
      </Section>

      <Section title="3. AI Disclosure">
        <p>
          Our agency uses artificial intelligence systems in our operations and service delivery. If you engage us for
          services, you will be informed of how AI is used in your specific project.{" "}
          <strong>Information submitted through our website is not used to train AI models.</strong>
        </p>
      </Section>

      <Section title="4. Data Retention">
        <p>
          We retain contact form submissions for <strong>12 months</strong> after your last interaction with us, unless
          you request deletion sooner.
        </p>
      </Section>

      <Section title="5. Cookies">
        <p>
          Our Site may use cookies for analytics purposes. You can disable cookies in your browser settings. We do{" "}
          <strong>not</strong> use cookies for advertising or cross-site tracking.
        </p>
      </Section>

      <Section title="6. Your Rights">
        <p className="mb-3">Depending on your location, you may have the right to:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Access the personal information we hold about you</li>
          <li>Request correction or deletion of your information</li>
          <li>Opt out of marketing communications</li>
        </ul>
        <p className="mt-4">
          To exercise these rights, contact us at{" "}
          <a href="mailto:t@mrcto.ai" className="underline text-blue-600 dark:text-blue-400">
            t@mrcto.ai
          </a>
          .
        </p>
      </Section>

      <Section title="7. Security">
        <p>
          We implement reasonable technical and organizational measures to protect your information. No method of
          transmission over the internet is 100% secure.
        </p>
      </Section>

      <Section title="8. Third-Party Services">
        <p>
          Our Site may use third-party services (e.g., calendar booking, analytics). These services have their own
          privacy policies; we encourage you to review them.
        </p>
      </Section>

      <Section title="9. Changes to This Policy">
        <p>
          We may update this Privacy Policy periodically. We will post the updated policy on this page with a revised date.
        </p>
      </Section>

      <Section title="10. Contact">
        <address className="not-italic leading-relaxed">
          <strong>Dalessandro &amp; Guarascio LLC</strong>
          <br />
          276 Lewiston Rd
          <br />
          Grosse Pointe Farms, MI 48236
          <br />
          <a href="mailto:t@mrcto.ai" className="underline text-blue-600 dark:text-blue-400">
            t@mrcto.ai
          </a>
        </address>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-semibold mb-3 border-b border-gray-200 dark:border-gray-700 pb-2">{title}</h2>
      <div className="leading-relaxed text-gray-800 dark:text-gray-200 space-y-2">{children}</div>
    </section>
  );
}
