import SEO from "../components/SEO";
import Footer from "../components/Footer";
import TransparentMoza from "../components/TransparentMoza";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const fade = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Cookies = () => {
  return (
    <>
      <SEO
        title="Cookie & Tracking Policy — Zuup"
        description="Zuup's cookie and tracking policy under India's DPDP Act 2023 and US CCPA/CPRA. Categories, purposes, third-party cookies, retention, and your choices."
        path="/cookies"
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
            Cookie <span className="text-primary underline decoration-wavy underline-offset-[12px]">&amp; Tracking.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-xl md:text-3xl text-muted-foreground font-medium max-w-3xl leading-relaxed mx-auto relative z-10"
          >
            How Zuup and our partners use cookies and tracking technologies, your choices, and your rights under Indian and US law.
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
            animate={{ y: [0, -30, 0]}}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-40 right-[-5%] md:right-20 w-80 h-80 md:w-[500px] md:h-[500px] opacity-10"
          >
            <TransparentMoza src="/moza-building-inverted.png" alt="Moza" className="w-full h-full object-contain" />
          </motion.div>
        </div>

        {/* Content Section */}
        <section className="py-12 px-4 relative z-10">
          <div className="max-w-4xl mx-auto space-y-8">

            {/* === 1. WHAT ARE COOKIES === */}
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
                  1. What Are Cookies
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  Cookies are small text files stored on your device (computer, smartphone, or
                  tablet) when you visit a website. They are widely used to make websites work
                  more efficiently, improve the user experience, and provide information to the
                  website owner. Cookies can be placed by the website you're visiting (first-party
                  cookies) or by third parties that serve content or analytics on the website
                  (third-party cookies).
                </p>
                <p>
                  Cookies may be:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    <strong>Session cookies:</strong> Temporary cookies that expire when you
                    close your web browser. They are used to remember what you selected during
                    your current visit (e.g., items in a shopping cart, login status).
                  </li>
                  <li>
                    <strong>Persistent cookies:</strong> Cookies that remain on your device for
                    a defined period after you close your browser. They are used to remember
                    your preferences, login status across visits, or to deliver targeted
                    advertising.
                  </li>
                  <li>
                    <strong>First-party cookies:</strong> Cookies set by the website you are
                    visiting. The website owner can read these cookies.
                  </li>
                  <li>
                    <strong>Third-party cookies:</strong> Cookies set by a domain other than the
                    one you are visiting. These are often used for advertising, analytics, and
                    web tracking across multiple websites.
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* === 2. CATEGORIES OF COOKIES WE USE === */}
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
                  2. Categories of Cookies We Use
                </h2>
              </div>
              <p className="text-muted-foreground font-medium text-sm mb-4">
                Zuup uses the following categories of cookies and tracking technologies on our
                platforms:
              </p>
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left p-2 font-semibold">Category</th>
                    <th className="text-left p-2 font-semibold">Purpose</th>
                    <th className="text-left p-2 font-semibold">Examples</th>
                    <th className="text-left p-2 font-semibold">Consent Required</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/5">
                    <td className="p-2 font-mono text-[#FF3D7F]">Essential</td>
                    <td>Keep you signed in, CSRF protection, load balancing, fraud prevention, session management</td>
                    <td><code>session_id</code>, <code>csrf_token</code>, <code>auth_token</code>, <code>zuup_visit</code></td>
                    <td className="p-2 text-zinc-400">No (strictly necessary)</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-2 font-mono text-[#FF3D7F]">Preferences</td>
                    <td>Remember your theme, language, layout, consent choices, font size</td>
                    <td><code>editor_theme</code>, <code>preferred_lang</code>, <code>cookie_consent</code>, <code>zuup_prefs</code></td>
                    <td className="p-2">Yes (opt-in)</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-2 font-mono text-[#FF3D7F]">Analytics</td>
                    <td>Aggregate usage stats (pages viewed, verify runs, errors) to improve the product; Plausible Analytics (self-hosted, IP-anonymized)</td>
                    <td><code>_pk_*</code>, <code>_ga</code> (if Google Analytics were used), <code>_clck</code></td>
                    <td className="p-2">Yes (opt-in)</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-2 font-mono text-[#FF3D7F]">Marketing</td>
                    <td>Campaign attribution, referral tracking (only if you opt in to emails), remarketing</td>
                    <td><code>utm_*</code>, <code>ref_code</code>, <code>fb_pixel</code>, <code>google_ad_tokens</code></td>
                    <td className="p-2">Yes (opt-in)</td>
                  </tr>
                </tbody>
              </table>
            </motion.div>

            {/* === 3. THIRD-PARTY COOKIES === */}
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
                  3. Third-Party Cookies
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  While Zuup does not directly set third-party cookies, the following third-party
                  services may set cookies on your device when you use our platforms:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    <strong>Google OAuth:</strong> Sets cookies during sign-in flow (session,
                    CSRF). We do not control these cookies. Google's privacy policy applies.
                  </li>
                  <li>
                    <strong>GitHub OAuth:</strong> Sets cookies during sign-in flow (session,
                    CSRF). We do not control these cookies. GitHub's privacy policy applies.
                  </li>
                  <li>
                    <strong>Cloudflare:</strong> Sets <code>__cf_bm</code> (bot management) and
                    <code>cf_clearance</code> (challenge bypass). Essential for security and
                    DDoS protection. These are strictly necessary cookies.
                  </li>
                  <li>
                    <strong>Plausible Analytics:</strong> Self-hosted web analytics that sets
                    <code>_pk_*</code> cookies. We do not store IP addresses or track individuals.
                    These are used for aggregate usage measurement only.
                  </li>
                  <li>
                    <strong>Stripe/Razorpay:</strong> May set cookies during payment processing
                    for fraud prevention and transaction completion. Essential for payment
                    functionality.
                  </li>
                </ul>
                <p>
                  We do not sell or share personal information with third parties for
                  behavioral advertising under CCPA/CPRA. However, third parties may independently
                  track your visits across multiple sites, as described in their own policies.
                </p>
              </div>
            </motion.div>

            {/* === 4. LOCAL STORAGE & SESSION STORAGE === */}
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
                  4. Local Storage & Session Storage
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  In addition to cookies, Zuup may use <code>localStorage</code> and
                  <code>sessionStorage</code> on your device for the following purposes:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    <strong>Admin panel preferences:</strong> Your theme (light/dark), layout
                    configuration, filter settings, and pagination preferences. This data stays
                    entirely on your device and never leaves your browser.
                  </li>
                  <li>
                    <strong>Authentication tokens:</strong> Short-lived tokens for maintaining
                    your signed-in state. These are HttpOnly-equivalent and are rotated on use.
                    They are cleared when you log out or your session expires (typically 15 minutes
                    for access tokens, 30 days for refresh tokens).
                  </li>
                  <li>
                    <strong>Consent state:</strong> Your cookie consent preferences (which
                    categories you have accepted or rejected). This is stored so that your
                    choices are remembered on subsequent visits.
                  </li>
                  <li>
                    <strong>Editor state:</strong> Your code editor content, cursor position,
                    and settings within the Zuup Code editor. This data is stored on your device
                    and is part of the saved state of your session.
                  </li>
                </ul>
                <p>
                  You can clear localStorage and sessionStorage via your browser's developer
                  tools or by using the "Clear site data" feature. Note that clearing this data
                  may sign you out and reset your preferences.
                </p>
              </div>
            </motion.div>

            {/* === 5. YOUR CHOICES === */}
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
                  5. Your Choices
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  You have the following choices regarding cookies and tracking technologies:
                </p>
                <ol className="list-decimal pl-6 mt-4 space-y-3 text-muted-foreground font-medium">
                  <li>
                    <strong>Essential cookies:</strong> Essential cookies (Category 1) cannot be
                    disabled. The Service will not function properly without them. These include
                    session management, security, and load-balancing cookies.
                  </li>
                  <li>
                    <strong>Optional categories:</strong> You may opt-in or opt-out of the
                    following optional cookie categories via the cookie banner that appears on
                    your first visit to Zuup:
                  </li>
                  <ul className="list-disc pl-4 mt-2 space-y-1 text-muted-foreground font-medium">
                    <li>
                      <strong>Preferences:</strong> Remember your language, theme, and consent
                      choices across visits.
                    </li>
                    <li>
                      <strong>Analytics:</strong> Allow us to measure how the Service is used
                      through aggregate, anonymized data (Plausible Analytics). Opt-out will
                      stop usage statistics collection.
                    </li>
                    <li>
                      <strong>Marketing:</strong> Allow campaign attribution, referral tracking,
                      and remarketing. Opt-out means you will not receive targeted ads based
                      on your visits to Zuup, and we will not campaign-track your journey.
                    </li>
                  </ul>
                  <li>
                    <strong>Browser controls:</strong> You can block or delete cookies through
                    your browser's settings. Note that blocking essential cookies may impair
                    the functionality of the Service. Each browser has a different method for
                    disabling cookies; you can check your browser's "Help" section for
                    instructions.
                  </li>
                  <li>
                    <strong>Do Not Track:</strong> We respect the <code>DNT: 1</code> header. If
                    you enable this setting, we disable analytics cookies automatically, treated
                    as an opt-out.
                  </li>
                  <li>
                    <strong>Cookie consent revocation:</strong> You may revoke your consent at
                    any time by revisiting the cookie banner and adjusting your choices, or by
                    clearing your browser's cookies and preferences.
                  </li>
                </ol>
              </div>
            </motion.div>

            {/* === 6. RETENTION === */}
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
                  6. Retention
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  The retention periods for cookies and tracking technologies we use are as
                  follows:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    <strong>Session cookies:</strong> Deleted when you close your web browser.
                    These include essential session identification and CSRF tokens.
                  </li>
                  <li>
                    <strong>Persistent cookies:</strong> Up to 13 months for analytics cookies
                    (such as Plausible _pk_* identifiers), or until you withdraw consent.
                    Preference cookies may persist for up to 2 years.
                  </li>
                  <li>
                    <strong>Auth tokens:</strong> Access tokens: 15 minutes (rotated on use).
                    Refresh tokens: 30 days (rotated on use or upon password change).
                  </li>
                  <li>
                    <strong>Consent preferences:</strong> Your cookie consent choices are
                    retained until you revoke them or clear your browser data. We store a
                    <code>cookie_consent</code> preference cookie to remember your choices.
                  </li>
                  <li>
                    <strong>Browser local storage:</strong> Retained until you clear it. Your
                    preferences, editor state, and admin settings are stored until you take
                    action to remove them.
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* === 7. DO NOT TRACK (DNT) === */}
            <motion.div
              variants={fade}
              custom={7}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  7. Do Not Track (DNT)
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  Zuup respects the <code>DNT: 1</code> HTTP header sent by some browsers.
                  When we detect that you have enabled DNT, we:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    Disable all analytics cookies automatically, treating DNT as an opt-out.
                  </li>
                  <li>
                    Stop collecting aggregate usage statistics for product improvement
                    purposes.
                  </li>
                  <li>
                    Continue to use essential cookies for security, login, and site
                    functionality.
                  </li>
                </ul>
                <p>
                  Please note that not all browsers support DNT, and our response to DNT may
                  change as industry standards evolve. You can learn more about DNT at
                  <a href="https://allaboutdnt.org" target="_blank" rel="noopener noreferrer">
                    allaboutdnt.org
                  </a>.
                </p>
              </div>
            </motion.div>

            {/* === 8. LEGAL BASIS (INDIA & US) === */}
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
                  8. Legal Basis (India & US)
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  The use of cookies and tracking technologies by Zuup is governed by the
                  following legal frameworks:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    <strong>India (DPDP Act 2023):</strong> Essential cookies (legitimate
                    interest / contract performance) may be placed without explicit consent.
                    Optional cookies (preferences, analytics, marketing) require explicit
                    opt-in consent. We honor the DPDP Act's requirement for consent
                    management and provide clear mechanisms to accept or reject optional
                    categories.
                  </li>
                  <li>
                    <strong>US (CCPA/CPRA, ePrivacy-like state laws):</strong> "Sale/share" of
                    data via tracking opt-out is honored via our cookie banner. We do not
                    engage in cross-context behavioral advertising without consent. California
                    residents' opt-out preferences are respected. We do not sell personal
                    information as defined by CCPA/CPRA.
                  </li>
                  <li>
                    <strong>EU/UK (ePrivacy Directive + GDPR):</strong> Prior consent is required
                    for non-essential cookies. Granular controls are provided, allowing users
                    to accept or reject each category separately. We provide a consent
                    management platform (CMP) that reflects these requirements.
                  </li>
                </ul>
                <p>
                  Regardless of your location, you may exercise the rights described in this
                  policy. Your choices are honored across all jurisdictions.
                </p>
              </div>
            </motion.div>

            {/* === 9. CHANGES TO THIS COOKIE POLICY === */}
            <motion.div
              variants={fade}
              custom={9}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  9. Changes to This Cookie Policy
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  We may update this Cookie Policy from time to time. We will notify you of
                  any material changes by:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    Posting the new Cookie Policy on this page with an updated "Last updated"
                    date.
                  </li>
                  <li>
                    Displaying a prominent notice on our platforms when the changes take effect.
                  </li>
                  <li>
                    If the changes are significant, sending an email to the address associated
                    with your account (if you have one).
                  </li>
                </ul>
                <p>
                  Your continued use of Zuup services after the effective date of any changes
                  constitutes your acceptance of the new Cookie Policy. We encourage you to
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

export default Cookies;