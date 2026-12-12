import SEO from "../components/SEO";
import Footer from "../components/Footer";
import TransparentMoza from "../components/TransparentMoza";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const fade = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Terms = () => {
  return (
    <>
      <SEO
        title="Terms of Service — Zuup"
        description="Zuup's terms governing use of our platform, community guidelines, legal terms, account deletion, and data rights. India DPDP Act 2023 & US CCPA/CPRA compliance."
        path="/terms"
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
            Terms <span className="text-primary underline decoration-wavy underline-offset-[12px]">of Service.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-xl md:text-3xl text-muted-foreground font-medium max-w-3xl leading-relaxed mx-auto relative z-10"
          >
            Legal governance of the Zuup platform under India's Digital Personal Data Protection Act 2023 and United States' CCPA/CPRA. Your rights, responsibilities, and step-by-step procedures.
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

            {/* === 1. AGREEMENT TO TERMS === */}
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
                  1. Agreement to Terms
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  By accessing or using Zuup's platform (the "Service"), operated by Zuup ("we",
                  "us", "our"), you agree to be bound by these Terms of Service ("Terms"), all
                  applicable laws and regulations, and any other agreements or policies referenced
                  herein. If you disagree with any part of these terms, you may not access or use
                  this service.
                </p>
                <p>
                  These Terms govern your use of all Zuup properties, including but not limited to:
                  Validate (validate.zuup.dev), Dashboard (dash.zuup.dev), Code (zuup-code),
                  and any related mobile or web applications.
                </p>
              </div>
            </motion.div>

            {/* === 2. ACCOUNT CREATION AND USER CONDUCT === */}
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
                  2. Account Creation and User Conduct
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  To access certain features of the Service, you may be required to create an
                  account. By creating an account, you represent that:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    You are at least 15 years old (our core target audience is ages 15-25) or
                    have parental/guardian consent if under the age of majority in your jurisdiction.
                  </li>
                  <li>
                    You will provide true, accurate, current, and complete information about
                    yourself as prompted during the registration process.
                  </li>
                  <li>
                    You will update your registration information to keep it true, accurate,
                    current, and complete.
                  </li>
                  <li>
                    You are not a person prohibited from receiving services under applicable laws
                    in your jurisdiction of residence.
                  </li>
                </ul>
                <p>
                  You agree not to:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    Use the Service for any illegal or unauthorized purpose, including but not
                    limited to transmitting, storing, or posting content that contains software
                    viruses, worms, Trojan horses, or any other malicious code.
                  </li>
                  <li>
                    Attempt to gain unauthorized access to the Service or related systems or
                    networks.
                  </li>
                  <li>
                    Interfere with or disrupt the integrity or performance of the Service,
                    including but not limited to transmitting viruses or code of any sort, or
                    flooding the Service with information that may adversely affect the ability
                    of others to use the Service.
                  </li>
                  <li>
                    Impersonate any person or entity, or misrepresent your affiliation with a
                    person or entity.
                  </li>
                  <li>
                    Violate any applicable local, state, national, or international law or
                    regulation.
                  </li>
                  <li>
                    Use data mining, robots, or similar data gathering and extraction tools on
                    the Service.
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* === 3. INTELLECTUAL PROPERTY === */}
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
                  3. Intellectual Property
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  The Service and its original content, features, and functionality are owned by
                  Zuup and are protected by international copyright, trademark, patent, trade
                  secret, and other intellectual property or proprietary rights laws. The Service
                  is also protected by trade dress and unfair competition laws. The following
                  content, among others, is the property of Zuup:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    Zuup's trademarks and trade dress.
                  </li>
                  <li>
                    All copyrights, trademarks, service marks, and other proprietary information
                    used in connection with the Service.
                  </li>
                  <li>
                    All designs, text, graphics, pictures, video, and other materials on or
                    available through the Service.
                  </li>
                  <li>
                    The compilation of all content contained on or available through the Service,
                    which is the exclusive property of Zuup and is protected by copyright law.
                  </li>
                  <li>
                    Computer code used by Zuup to operate the Service, including but not limited
                    to any software used on the Service's server(s) that may be downloaded
                    through the Service or made available through the Service.
                  </li>
                </ul>
                <p>
                  The Service is also subject to the terms of use of third-party content, APIs,
                  and services that may be displayed, accessed, or available through the Service.
                  Such third-party content, APIs, and services have their own terms of use that
                  also govern your use thereof.
                </li>
              </div>
            </motion.div>

            {/* === 4. USER GENERATED CONTENT === */}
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
                  4. User Generated Content
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  The Service may allow you to post, link, share, or otherwise make available
                  user-generated content, including but not limited to: reviews, comments, feedback,
                  submissions, and other content (collectively, "UGC"). By posting UGC on or
                  through the Service, you represent that you have all necessary rights to grant
                  the licenses described below, and that your UGC does not violate any applicable
                  law or regulation or the rights of any third party.
                </p>
                <p>
                  By posting UGC, you grant Zuup a worldwide, non-exclusive, royalty-free,
                  sublicenseable, and transferable license to use, reproduce, modify, adapt,
                  publish, translate, create derivative works from, distribute, and display such
                  UGC in connection with the Service. You also grant other users of the Service
                  a non-exclusive license to view, use, and share your UGC as enabled by the
                  Service features. This license survives even after you remove your UGC from
                  the Service or delete your account.
                </p>
                <p>
                  Zuup is not responsible for any UGC posted by you or other users, including
                  but not limited to any errors, omissions, defamacy, offensive content, or
                  accuracy of any UGC. You use UGC at your own risk.
                </p>
                <p>
                  Zuup reserves the right, but has no obligation, to monitor, edit, or remove
                  any UGC for any reason, including but not limited to content that violates these
                  Terms, is offensive, or may expose us to liability.
                </p>
              </div>
            </motion.div>

            {/* === 5. PRIVACY AND DATA COLLECTION === */}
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
                  5. Privacy and Data Collection
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  Your privacy is important to us. Our Privacy Policy, which can be found at
                  <a href="/privacy">/privacy</a>, governs our collection, use, and disclosure of
                  your personal data. Please review the Privacy Policy alongside these Terms.
                  By using the Service, you agree to the data practices described in the Privacy
                  Policy. In the event of any inconsistency between these Terms and the Privacy
                  Policy, the Privacy Policy controls with respect to personal data handling.
                </p>
                <p>
                  The types of data we collect, how we use it, and your rights regarding it are
                  described in detail in the Privacy Policy, including rights under India's
                  Digital Personal Data Protection Act 2023 and US CCPA/CPRA, as described
                  therein.
                </p>
              </div>
            </motion.div>

            {/* === 6. LINKS TO THIRD-PARTY WEBSITES === */}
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
                  6. Links to Third-Party Websites
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  The Service may contain links to third-party websites, products, or services
                  that are not owned or controlled by Zuup. Zuup has no control over, and assumes
                  no responsibility for, the content, privacy policies, or practices of any
                  third-party websites or services. You acknowledge and agree that Zuup is not
                  responsible or liable for any content, accuracy, availability, opinions, advice,
                  or statements made on or available through any third-party websites. Further,
                  your interactions with third-party websites or services are at your own risk
                  and are subject to the terms and policies of those third parties.
                </p>
                <p>
                  We strongly advise you to read the terms and privacy policies of any
                  third-party websites or services you visit.
                </p>
              </div>
            </motion.div>

            {/* === 7. DISCLAIMER === */}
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
                  7. Disclaimer
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  The Service is provided "as is" and "as available" without any representations
                  or warranties of any kind, either express or implied. To the fullest extent
                  permissible pursuant to applicable law, Zuup and its licensors disclaim all
                  warranties, express or implied, including but not limited to:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    Warranties of merchantability, fitness for a particular purpose, title and
                    non-infringement, or that the Service will be uninterrupted, timely, secure,
                    or error-free.
                  </li>
                  <li>
                    Warranties that any results obtained from using the Service will be accurate
                    or reliable.
                  </li>
                  <li>
                    Warranties that the quality of any products, services, information, or other
                    content purchased or obtained through the Service will meet your expectations.
                  </li>
                  <li>
                    Warranties regarding the accuracy, completeness, or timeliness of any content
                    available through the Service.
                  </li>
                </ul>
                <p>
                  Zuup does not warrant, endorse, guarantee, or make any statements about
                  products or services available through the Service or any third-party websites
                  or services, and Zuup shall not be a party to or in any way be responsible for
                  any transaction between you and third-party providers of products or services.
                  You solely bear the risk of any damage or loss arising from your use of or
                  reliance on any such content, goods, or services.
                </p>
              </div>
            </motion.div>

            {/* === 8. LIMITATION OF LIABILITY === */}
            <motion.div
              variants={fade}
              custom={8}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10 mb-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  8. Limitation of Liability
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  To the fullest extent permissible pursuant to applicable law, Zuup, its
                  directors, employees, affiliates, agents, contractors, interns, suppliers,
                  service providers, licensors, and other parties involved in creating,
                  producing, or delivering the Service shall not be liable for any injury,
                  loss, claim, or any direct, indirect, incidental, punitive, special, or
                  consequential damages of any kind, including but not limited to:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    Loss of profits, revenue, data, or anticipated savings.
                  </li>
                  <li>
                    Cost of substitute products, services, or information.
                  </li>
                  <li>
                    Replacement of equipment or data.
                  </li>
                  <li>
                    Loss of goodwill, reputation, or other intangible losses.
                  </li>
                  <li>
                    Damages resulting from: (a) your use of or inability to use the Service;
                    (b) any content obtained from the Service; (c) any unauthorized access to
                    or alteration of your transmissions or content, whether based in contract,
                    tort (including negligence), strict liability, or otherwise.
                  </li>
                  <li>
                    Any other matter relating to the Service.
                  </li>
                </ul>
                <p>
                  Some states or jurisdictions do not allow the exclusion or limitation of
                  liability for consequential or incidental damage, so the above limitations
                  may not apply to you. In such jurisdictions, our liability shall be limited to
                  the maximum extent permitted by law.
                </p>
              </div>
            </motion.div>

            {/* === 9. INDEMNIFICATION === */}
            <motion.div
              variants={fade}
              custom={9}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10 mb-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  9. Indemnification
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  You agree to indemnify, defend, and hold harmless Zuup, its parent company,
                  subsidiaries, affiliates, partners, officers, directors, employees, agents,
                  contractors, licensors, service providers, and any of their employees, from
                  and against any and all claims, losses, damages, liabilities, costs, and
                  expenses, including but not limited to reasonable attorneys' fees, arising
                  from or related to: (a) your use of or access to the Service; (b) your breach
                  of these Terms; (c) any UGC you post or transmit through the Service; or (d)
                  your violation of any applicable law or regulation or the rights of any third
                  party. Zuup reserves the right, at your expense, to assume the exclusive
                  defense and control of any matter otherwise subject to indemnification by you,
                  and you agree to cooperate with Zuup in the defense of any such claim.
                </p>
              </div>
            </motion.div>

            {/* === 10. ACCOUNT DELETION & DATA RIGHTS === */}
            <motion.div
              variants={fade}
              custom={10}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10 mb-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  10. Account Deletion & Data Rights
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  You have the right to close your account and request deletion of your personal
                  data at any time. To do so, please follow these steps:
                </p>
                <ol className="list-decimal pl-6 mt-4 space-y-3 text-muted-foreground font-medium">
                  <li>
                    <strong>Email support@zuup.dev</strong> with the subject line "Account
                    Deletion Request" and your account email address in the body. Include a
                    clear statement that you wish to close your account and delete your personal
                    data.
                  </li>
                  <li>
                    <strong>Verification:</strong> Our team may verify your identity by sending a
                    confirmation email to the address on file or requesting additional
                    identification. This is to ensure we are deleting the correct account and
                    protecting your data from unauthorized deletion.
                  </li>
                  <li>
                    <strong>Data export (before deletion):</strong> Before your account is deleted,
                    you may request a copy of your personal data in a structured, machine-readable
                    format (such as JSON). To request a data export, email
                    <code>support@zuup.dev</code> with the subject line "Data Export Request."
                    We will provide your data within 15 business days.
                  </li>
                  <li>
                    <strong>Deletion timeline:</strong> Once your account deletion request is
                    verified, your account and all associated personal data will be scheduled for
                    deletion within 24 hours. Complete deletion from all our systems and backup
                    systems will be accomplished within 30 days. We will retain certain records
                    (such as audit logs, fraud prevention records) as necessary for legitimate
                    business purposes or as required by law.
                  </li>
                  <li>
                    <strong>India (DPDP Act 2023):</strong> As a Data Fiduciary operated from
                    India, we honor your right to erasure under the DPDP Act 2023. Your right
                    to erasure may be restricted in certain cases, such as when we must retain
                    data to comply with a legal obligation, fulfill a contract, or protect
                    legitimate interests (such as fraud prevention or security). If we cannot
                    delete your data for one of these reasons, we will inform you of the basis
                    for refusal and your options.
                  </li>
                  <li>
                    <strong>US (CCPA/CPRA):</strong> California residents have the right to request
                    deletion of their personal information. We will delete your personal information
                    as requested, subject to the same exceptions described above under US law.
                  </li>
                  <li>
                    <strong>Confirmation:</strong> After deletion is complete, you will receive a
                    confirmation email at support@zuup.dev confirming that your account and
                    personal data have been deleted, to the extent possible.
                  </li>
                </ol>
                <p className="text-sm text-zinc-400 mt-4">
                  <strong>Contact:</strong> support@zuup.dev
                </p>
              </div>
            </motion.div>

            {/* === 11. CHANGES TO THESE TERMS === */}
            <motion.div
              variants={fade}
              custom={11}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  11. Changes to These Terms
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  We may update these Terms from time to time. We will notify you of any
                  material changes by:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-2 text-muted-foreground font-medium">
                  <li>
                    Posting the new Terms on this page with an updated "Last updated" date.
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
                  Your continued use of the Service after the effective date of any changes
                  constitutes your acceptance of the new Terms. We encourage you to review this
                  page periodically.
                </p>
              </div>
            </motion.div>

            {/* === 12. CONTACT INFORMATION === */}
            <motion.div
              variants={fade}
              custom={12}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-[2rem] border border-white/10 p-6 md:p-10"
            >
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Caveat', cursive" }}>
                  12. Contact Information
                </h2>
              </div>
              <div className="text-muted-foreground font-medium text-lg leading-relaxed">
                <p>
                  For any questions, concerns, or to exercise your data rights under India's
                  DPDP Act 2023 or US CCPA/CPRA, please contact:
                </p>
                <p>
                  <strong>Data Protection Officer / Grievance Officer:</strong>
                  <a href="mailto:support@zuup.dev">support@zuup.dev</a>
                </p>
                <p>
                  <strong>Mailing Address:</strong> Zuup, a Zylon Labs initiative, c/o Zylon
                  Labs, 11368172199, India. (Please mark your correspondence "Data Protection
                  Officer" attention.)
                </p>
                <p>
                  <strong>Last updated:</strong> December 12, 2026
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

export default Terms;