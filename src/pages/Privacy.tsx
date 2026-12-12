import SEO from "../components/SEO";
import Footer from "../components/Footer";
import TransparentMoza from "../components/TransparentMoza";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const fade = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Privacy = () => {
  return (
    <>
      <SEO
        title="Privacy Policy — Zuup"
        description="How we handle data, media, and privacy for our community. India DPDP Act 2023 & US CCPA/CPRA compliance."
        path="/privacy"
      />

      <div className="min-h-screen bg-[#050505] relative overflow-hidden">
        <Navbar />

        {/* Hero Section */}
        <section className="pt-40 pb-12 px-4 relative flex flex-col items-center justify-center text-center">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-6xl sm:text-7xl md:text-[8rem] font-bold text-foreground leading-[0.9] mb-6 relative z-10"
            style={{ fontFamily: "'Caveat', cursive", letterSpacing: "1px" }}
          >
            Privacy <span className="text-primary underline decoration-wavy underline-offset-[12px]">Policy.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-xl md:text-3xl text-muted-foreground font-medium max-w-3xl leading-relaxed mx-auto relative z-10"
          >
            Comprehensive privacy governance under India's Digital Personal Data Protection Act 2023 and United States' CCPA/CPRA. Your rights, our obligations, and step-by-step procedures for account deletion and data download.
          </motion.p>
        </section>

        {/* Floating Background Mozas */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [5, 10, 5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-40 right-[-10%] md:right-10 w-64 h-64 md:w-96 md:h-96 opacity-10"
          >
            <TransparentMoza src="/moza-cool-inverted.png" alt="Moza" className="w-full h-full object-contain" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0], rotate: [-5, -15, -5] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 left-[-15%] md:left-[-5%] w-72 h-72 md:w-[400px] md:h-[400px] opacity-[0.08]"
          >
            <TransparentMoza src="/moza-rocket-skateboard-inverted.png" alt="Moza" className="w-full h-full object-contain" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-40 right-[-5%] md:right-20 w-80 h-80 md:w-[500px] md:h-[500px] opacity-10"
          >
            <TransparentMoza src="/moza-building-inverted.png" alt="Moza" className="w-full h-full object-contain" />
          </motion.div>
        </div>

        {/* Content Section */}
        <section className="py-12 px-4 relative z-10">
          <div className="max-w-4xl mx-auto space-y-8">

            {/* === 1. INFORMATION WE COLLECT === */}
            <motion.div
              variants={fade}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10 mb-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  1. Information We Collect
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  Zuup collects only the personal data that is strictly necessary to provide,
                  maintain, and improve our services. The categories of information we collect
                  include:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    <strong>Account data:</strong> Email address, display name, and authentication
                    tokens (access tokens, refresh tokens) when you sign in via Zuup Auth using
                    Google, GitHub, or other identity providers. We also store profile pictures
                    and user IDs from the identity provider.
                  </li>
                  <li>
                    <strong>Usage data:</strong> Information about how you interact with our
                    platforms — including but not limited to: pages visited, features used, time
                    spent, error logs, crash reports, and diagnostic data. This data is collected
                    via cookies, server logs, and analytics (Plausible, self-hosted) to help us
                    improve the service.
                  </li>
                  <li>
                    <strong>Payment data:</strong> When you make a purchase or subscribe to a paid
                    plan, we collect payment-related information necessary for transaction
                    processing, such as payment method identifiers (but not full credit card numbers,
                    which are handled by our payment processor). We store Razorpay order IDs and
                    payment session references for idempotency and receipt generation.
                  </li>
                  <li>
                    <strong>Cookie data:</strong> See our <a href="/cookies">Cookie &amp; Tracking
                    Policy</a> for detailed information about cookies and tracking technologies we
                    use, including essential, preferences, analytics, and marketing cookies.
                  </li>
                  <li>
                    <strong>Communications data:</strong> Records of your communications with us,
                    including support tickets, feedback, and grievances. This includes the content
                    of your messages, your email address, and any attached files.
                  </li>
                  <li>
                    <strong>Device information:</strong> IP address, browser type, operating system,
                    device model, and mobile network carrier information. This helps us detect
                    fraud, enforce rate limits, and deliver content compatible with your device.
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* === 2. HOW WE USE YOUR INFORMATION === */}
            <motion.div
              variants={fade}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10 mb-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  2. How We Use Your Information
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  We process your personal data for the following purposes, each of which is
                  based on a lawful basis under both Indian and US law:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    <strong>Service provision:</strong> To provide, maintain, and improve our
                    platforms (Validate, dash, Code, and all Zuup properties). This includes
                    account creation, authentication, authorization, and delivering the features
                    you sign up for. This is necessary for the performance of our contract with
                    you.
                  </li>
                  <li>
                    <strong>Security and fraud prevention:</strong> To detect, prevent, and respond
                    to security incidents, unauthorized access, fraud, and other malicious
                    activity. This includes using IP analysis, device fingerprinting, and anomaly
                    detection. Under India's DPDP Act 2023, this constitutes a legitimate use
                    where necessary for security. Under CCPA/CPRA, this is a business purpose.
                  </li>
                  <li>
                    <strong>Communication:</strong> To contact you about your account, respond to
                    your inquiries, send administrative notices, and provide customer support.
                    This includes email support at support@zuup.dev. You may opt-out of
                    non-essential communications at any time.
                  </li>
                  <li>
                    <strong>Improvement and analytics:</strong> To understand how our services are
                    used, measure performance, and improve the user experience. This includes
                    aggregated analytics, A/B testing, and product research. We use
                    Plausible Analytics (self-hosted) which does not store IP addresses or
                    track individuals. Under CCPA/CPRA, we honor the "opt-out of sale/share"
                    requirement.
                  </li>
                  <li>
                    <strong>Legal compliance:</strong> To comply with applicable laws, regulations,
                    legal processes, court orders, or government requests. This includes responding
                    to data access requests, preserving data for litigation, and cooperating with
                    law enforcement. Under India's DPDP Act 2023, we must respond to grievances
                    and regulator inquiries within the prescribed timeframe.
                  </li>
                  <li>
                    <strong>Payment processing:</strong> To process payments, generate invoices, and
                    manage refunds or disputes. We work with Razorpay as our payment processor,
                    and we share necessary transaction data with them solely for the purpose of
                    completing the payment transaction. We do not store full payment card details.
                  </li>
                  <li>
                    <strong>Account management:</strong> To manage your account, enforce terms of
                    service, process account deletion requests, and maintain audit logs. This
                    includes sending you important notifications about your account status.
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* === 3. DATA RIGHTS UNDER INDIA'S DPDP ACT 2023 === */}
            <motion.div
              variants={fade}
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10 mb-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  3. Data Rights Under India's Digital Personal Data Protection Act 2023
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  As a Data Fiduciary operating from India, Zuup complies with the Digital
                  Personal Data Protection Act, 2023 (DPDP Act). You have the following rights
                  regarding your personal data:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    <strong>Right to access:</strong> You may request confirmation about whether
                    Zuup is processing your personal data, and if so, a summary of the personal
                    data we process about you, the purposes of processing, the categories of data
                    shared, and the recipients to whom the data has been or may be disclosed.
                  </li>
                  <li>
                    <strong>Right to correction:</strong> You may request that we correct any
                    inaccurate, incomplete, or out-of-date personal data we hold about you. You
                    can request updates to your email, display name, or other profile information.
                  </li>
                  <li>
                    <strong>Right to erasure ("right to be forgotten"):</strong> You may request
                    that we delete your personal data, subject to certain exceptions (such as when
                    we must retain data to comply with law, fulfill contractual obligations, or
                    protect legitimate interests). We honor account deletion requests within 30
                    days as described below.
                  </li>
                  <li>
                    <strong>Right to data portability:</strong> You may request to receive your
                    personal data in a structured, commonly used, machine-readable format (such
                    as JSON), or have it transmitted directly to another data fiduciary, where
                    technically feasible.
                  </li>
                  <li>
                    <strong>Right to withdraw consent:</strong> Where we process your data based
                    on consent (such as optional analytics cookies), you may withdraw your consent
                    at any time, and we will cease such processing unless we have another lawful
                    basis to continue.
                  </li>
                  <li>
                    <strong>Right to lodge a grievance:</strong> If you have any concern regarding
                    the processing of your personal data, you may file a grievance with our
                    Grievance Officer at support@zuup.dev. We commit to resolving all grievances
                    within 30 days. If you are not satisfied with the resolution, you may approach
                    the appropriate Indian data protection authority.
                  </li>
                  <li>
                    <strong>Right to nominate a digital heir:</strong> You may designate a person
                    who should have access to your personal data in the event of your death or
                    incapacity.
                  </li>
                </ul>
                <p className="text-sm text-zinc-400 mt-4">
                  <strong>Grievance Officer:</strong> support@zuup.dev
                </p>
              </div>
            </motion.div>

            {/* === 4. DATA RIGHTS UNDER US CCPA/CPRA === */}
            <motion.div
              variants={fade}
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10 mb-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  4. Data Rights Under US CCPA/CPRA
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  For residents of California, we comply with the California Consumer Privacy
                  Act (CCPA), as amended by the California Privacy Rights Act (CPRA). You have
                  the following rights:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    <strong>Right to know:</strong> You may request that Zuup disclose what
                    personal information we have collected about you, the categories of sources
                    from which the information was collected, the business or commercial purpose
                    for collecting or selling the information, and the categories of third parties
                    with whom we share personal information.
                  </li>
                  <li>
                    <strong>Right to delete:</strong> You may request that Zuup delete any personal
                    information we have collected from you, subject to certain exceptions (such as
                    completing a transaction, detecting security incidents, or complying with a
                    legal obligation). We honor deletion requests consistent with our account
                    deletion procedure described below.
                  </li>
                  <li>
                    <strong>Right to opt-out of sale/share:</strong> You may direct us not to sell
                    or share your personal information. "Sale" under CCPA/CPRA has a broad
                    definition that includes exchanging personal information for business purposes.
                    Zuup does not "sell" or "share" personal information as defined by CCPA/CPRA,
                    but we honor opt-out requests through our cookie banner and account settings.
                  </li>
                  <li>
                    <strong>Right to non-discrimination:</strong> We will not discriminate against
                    you for exercising any of your CCPA/CPRA rights. You will receive the same
                    quality of service, price, and level of function regardless of whether you
                    exercise your rights.
                  </li>
                  <li>
                    <strong>Right to correct:</strong> Under the CPRA (effective January 1, 2023),
                    you have the right to correct inaccurate personal information that we hold about
                    you.
                  </li>
                  <li>
                    <strong>Right to limit use of sensitive personal information:</strong> You may
                    limit the use of sensitive personal information (such as health, biometric, and
                    precise geolocation data) to cases where it is strictly necessary.
                  </li>
                </ul>
                <p className="text-sm text-zinc-400 mt-4">
                  <strong>Contact:</strong> support@zuup.dev
                </p>
              </div>
            </motion.div>

            {/* === 5. INTERNATIONAL DATA TRANSFERS === */}
            <motion.div
              variants={fade}
              custom={5}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10 mb-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  5. International Data Transfers
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  Zuup is operated from India. As part of providing our services, your personal
                  data may be processed on servers and infrastructure located outside India,
                  including in the United States, European Union, and Asia-Pacific region. When
                  data is transferred internationally, we ensure appropriate protections are in
                  place:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    <strong>United States:</strong> Data may be stored and processed on cloud
                    infrastructure (Supabase, Cloudflare) located in the US. For transfers to the
                    US, we rely on standard contractual clauses (SCCs) or the US Executive Order
                    on signals of executive branch signals intelligence, as applicable under the
                    DPDP Act 2023.
                  </li>
                  <li>
                    <strong>European Union / United Kingdom:</strong> Data may be transferred to
                    EU/UK jurisdictions with appropriate safeguards, including adequacy decisions,
                    standard contractual clauses, or binding corporate rules.
                  </li>
                  <li>
                    <strong>Asia-Pacific region:</strong> Data may be processed in other countries
                    in the region. We ensure that all third-party processors comply with Zuup's
                    data protection obligations and provide at least the minimum protections
                    required under the DPDP Act 2023.
                  </li>
                  <li>
                    <strong>Your rights regardless of location:</strong> Regardless of where your
                    data is processed, you retain all the rights described in sections 3 and 4
                    above. International transfers do not diminish your data rights.
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* === 6. DATA SECURITY === */}
            <motion.div
              variants={fade}
              custom={6}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10 mb-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  6. Data Security
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  We implement appropriate technical and organizational measures to protect your
                  personal data against accidental or unlawful destruction, loss, alteration,
                  disclosure, or access. Our security measures include:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    <strong>Encryption:</strong> All data in transit is encrypted using TLS 1.2+
                    or higher. Data at rest is encrypted using industry-standard encryption (AES-256
                    or equivalent). Authentication tokens and session data are protected with
                    HttpOnly cookies and secure flag where applicable.
                  </li>
                  <li>
                    <strong>Infrastructure security:</strong> Our systems are built on top-tier
                    infrastructure including Cloudflare (WAF, DDoS protection) and Supabase (PostgreSQL
                    with RLS, network isolation). We regularly audit our processors and infrastructure
                    providers.
                  </li>
                  <li>
                    <strong>Access controls:</strong> Access to personal data is restricted to authorized
                    personnel on a need-to-know basis. We use role-based access control (RBAC) and
                    multi-factor authentication for internal systems.
                  </li>
                  <li>
                    <strong>Monitoring and testing:</strong> We conduct regular security assessments,
                    penetration testing, and vulnerability scanning. We maintain audit logs of access
                    to personal data and review them periodically.
                  </li>
                  <li>
                    <strong>Incident response:</strong> In the event of a data breach, we have an
                    incident response plan in place. Under the DPDP Act 2023, we will notify the
                    relevant Indian data protection authority and affected data subjects within the
                    prescribed timeframes (60 hours for significant breaches, where applicable).
                    Under CCPA/CPRA, we will notify California residents in accordance with the
                    law's timelines and procedures.
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* === 7. INTERNATIONAL TRANSFERS & YOUR RIGHTS (SUMMARY) === */}
            <motion.div
              variants={fade}
              custom={7}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10 mb-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  7. Summary of Your Rights Across Jurisdictions
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  The table below summarizes how your data rights vary under the three primary
                  legal frameworks that apply to Zuup users:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    <strong>India (DPDP Act 2023):</strong> Right to access, correct, erase,
                    port data; withdraw consent; nominate a digital heir; file grievance with
                    Grievance Officer at support@zuup.dev.
                  </li>
                  <li>
                    <strong>United States (CCPA/CPRA):</strong> Right to know what data we
                    collect, delete personal information, opt-out of sale/share, correct
                    inaccurate data, limit use of sensitive data, and non-discrimination.
                  </li>
                  <li>
                    <strong>European Union/UK (GDPR):</strong> Right to access, rectify, erase
                    (right to be forgotten), data portability, object to processing, restrict
                    processing, and right to lodge complaint with supervisory authority.
                  </li>
                </ul>
                <p className="text-sm text-zinc-400 mt-4">
                  If you have questions about how your rights apply based on your location, please
                  contact us at support@zuup.dev.
                </p>
              </div>
            </motion.div>

            {/* === 8. CHANGES TO THIS PRIVACY POLICY === */}
            <motion.div
              variants={fade}
              custom={8}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  8. Changes to This Privacy Policy
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of
                  any material changes by:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    Posting the new Privacy Policy on this page with an updated "Last updated"
                    date.
                  </li>
                  <li>
                    Sending an email to the address associated with your account (if you have
                    one) if the changes are significant.
                  </li>
                  <li>
                    Displaying a prominent notice on our platforms when the changes take effect.
                  </li>
                </ul>
                <p>
                  Your continued use of Zuup services after the effective date of any changes
                  constitutes your acceptance of the new Privacy Policy. We encourage you to
                  review this page periodically.
                </p>
              </div>
            </motion.div>

          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Privacy;