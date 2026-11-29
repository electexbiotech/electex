import { ArrowLeft, Mail } from 'lucide-react'
import { CONTACT_EMAIL } from './data'

function PrivacyLogo() { return <a className="logo" href="/"><span className="logo-mark"><i /><i /><i /><b /></span><span><strong><em>elec</em>tex</strong><small>TECHNICAL SOLUTIONS</small></span></a> }

export function PrivacyPolicy() {
  return <div className="terms-page">
    <header className="site-header"><div className="container header-inner"><PrivacyLogo /><a className="text-link" href="/">Back to Home <ArrowLeft size={15} /></a></div></header>
    <main>
      <section className="terms-hero"><div className="container"><p className="kicker">ELECTEX / PRIVACY POLICY</p><h1>Clear information.<br /><span>Respectful handling.</span></h1><p>This policy describes how ELECTEX handles information provided through this website and related service inquiries. It is written for the current mailto-based website and may be updated as business practices change.</p></div></section>
      <section className="terms-content"><div className="container terms-layout">
        <aside><p className="mini-label">On this page</p><a href="#collection">Information we receive</a><a href="#use">How we use it</a><a href="#sharing">Sharing and providers</a><a href="#safeguards">Safeguards and retention</a><a href="#choices">Your choices</a><a href="#contact">Privacy questions</a></aside>
        <div className="terms-copy">
          <section id="collection"><p className="kicker">01 / INFORMATION WE RECEIVE</p><h2>Only what a service inquiry provides.</h2><p>The website form prepares an email in your device’s email application. Depending on what you choose to include, ELECTEX may receive your name, email address, phone number, preferred contact method, service category, equipment or furniture details, symptoms, project requirements, location and product links.</p><p>The website does not ask for passwords, payment details, health information or other sensitive personal information. Please do not include those details in an inquiry.</p></section>
          <section id="use"><p className="kicker">02 / PURPOSE</p><h2>Used to review and respond.</h2><p>We use inquiry information to understand the request, assess service suitability, communicate with you, prepare a quote or next step, arrange approved work and maintain reasonable business records related to the inquiry.</p></section>
          <section id="sharing"><p className="kicker">03 / SHARING & SERVICE PROVIDERS</p><h2>Email is part of the request flow.</h2><p>Your request is not sent until you review and send the email. Once sent, your email provider and ELECTEX receive and process the message. Necessary technology and hosting providers may process limited technical information needed to deliver and secure the website, according to their own policies.</p><p>ELECTEX does not add an inquiry to a marketing subscription or sell customer information. Information may be disclosed where reasonably necessary to provide an approved service, comply with law or protect legitimate business and safety interests.</p></section>
          <section id="safeguards"><p className="kicker">04 / SAFEGUARDS & RETENTION</p><h2>Handled with reasonable care.</h2><p>ELECTEX uses reasonable administrative, technical and physical safeguards appropriate to the information handled. No online or email transmission can be guaranteed to be risk-free.</p><p>Inquiry information is retained only as long as reasonably needed for the identified service, communication, business-record, legal or dispute-resolution purpose. Retention practices may vary with the circumstances; we do not publish an artificial fixed period.</p></section>
          <section id="choices"><p className="kicker">05 / ACCESS, CORRECTION & DELETION</p><h2>You can ask about your information.</h2><p>You may contact ELECTEX to ask what inquiry information we hold about you, request a correction, or ask that information be deleted where appropriate. Some information may need to be retained for legal, accounting, safety or dispute-resolution reasons.</p></section>
          <section id="contact"><p className="kicker">06 / PRIVACY QUESTIONS</p><h2>Contact ELECTEX directly.</h2><p>For privacy questions or requests, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Please describe the request without including passwords, payment details or other sensitive information.</p><div className="terms-callout"><Mail size={18} /><span>Current website operation: a mailto-based inquiry form, with no server-side form backend, database, customer account or file-upload storage.</span></div></section>
        </div>
      </div></section>
    </main>
    <footer><div className="container footer-bottom"><span>© {new Date().getFullYear()} ELECTEX. All rights reserved.</span><span className="footer-legal"><a href="/service-terms.html">Service Terms</a><a href="/privacy-policy.html">Privacy Policy</a></span><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div></footer>
  </div>
}

