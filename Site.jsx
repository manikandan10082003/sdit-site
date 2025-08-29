import { useState } from "react";

// SD IT Solutions - Complete React site (single-file)
// TailwindCSS classes are used for styling. Replace colors to purple palette (Accenture-like).
// To use: add Tailwind to your React project, paste this as src/Site.jsx and render <Site /> in App.jsx

export default function Site() {
  return (
    <div className="min-h-screen text-slate-800 bg-gradient-to-b from-white to-slate-50 scroll-smooth">
      <Header />
      <main>
        <Hero />
        <About />
        <VisionMission />
        <Services />
        <SupportServices />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const nav = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#support", label: "Support" },
    { href: "#why", label: "Why Us" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/85 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
          <div className="h-9 w-9 rounded-xl bg-purple-700 flex items-center justify-center text-white font-bold">SD</div>
          <span className="text-slate-900">SD IT Solutions</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-purple-700 transition-colors">{n.label}</a>
          ))}
          <a href="#contact" className="inline-flex items-center rounded-xl px-4 py-2 bg-purple-700 text-white hover:bg-purple-800 transition-colors">Get in touch</a>
        </nav>
        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-300"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span>{open ? "✕" : "☰"}</span>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200">
          <div className="px-4 py-3 space-y-2">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2">{n.label}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Section({ id, eyebrow, title, subtitle, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-20" aria-label={title}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(eyebrow || title) && (
          <div className="mb-8">
            {eyebrow && <div className="text-xs uppercase tracking-widest text-purple-700 font-semibold">{eyebrow}</div>}
            {title && <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">{title}</h2>}
            {subtitle && <p className="mt-3 text-slate-600 max-w-3xl">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden" id="top">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold text-purple-700">Microsoft Dynamics & AI Specialists</p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">Trusted partner for Dynamics 365, Power Platform, RPA & AI</h1>
            <p className="mt-4 text-slate-600 max-w-xl">
              We deliver end-to-end implementations, integrations, and SLA-driven support across Finance & Operations, CRM, Power Platform, RPA and Copilot Studio.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#services" className="rounded-xl px-5 py-3 bg-purple-700 text-white hover:bg-purple-800">Explore Services</a>
              <a href="#contact" className="rounded-xl px-5 py-3 border border-slate-300 hover:border-slate-400">Talk to us</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Stat value="12" label="Projects Completed" />
            <Stat value="5" label="Happy Customers" />
            <Badge text="Certified Professionals" />
            <Badge text="SLA-Driven Support" />
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 -top-24 -z-10 blur-3xl opacity-30" aria-hidden>
        <div className="mx-auto aspect-[3/1] max-w-5xl bg-gradient-to-tr from-purple-400 to-pink-400 rounded-full"></div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm">
      <div className="text-3xl font-bold text-slate-900">{value}</div>
      <div className="text-sm text-slate-600">{label}</div>
    </div>
  );
}

function Badge({ text }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm">
      <div className="text-sm font-medium text-slate-700">{text}</div>
    </div>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About Us" title="Company Overview" subtitle="SD IT Solutions is a trusted technology partner specializing in Microsoft Dynamics 365 Finance & Operations, CRM, Power Platform, RPA, and Copilot Studio.">
      <div className="prose prose-slate max-w-none">
        <p>
          Our goal is to help organizations streamline operations, enhance customer engagement, and drive digital transformation through the Microsoft ecosystem. With a team of certified professionals and a commitment to SLA-driven support, we deliver cost-effective, scalable, and innovative solutions aligned with your business goals.
        </p>
      </div>
    </Section>
  );
}

function VisionMission() {
  return (
    <Section id="vision" eyebrow="Vision & Mission" title="Where we're headed" subtitle="We aim to be a trusted global partner for innovative, reliable and scalable Microsoft technology solutions.">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Our Vision</h3>
          <p className="mt-2 text-slate-600">To be a trusted global partner for organizations seeking innovative, reliable, and scalable Microsoft technology solutions, driving growth and operational excellence.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Our Mission</h3>
          <p className="mt-2 text-slate-600">To empower businesses by delivering end-to-end Microsoft Dynamics 365 solutions—Finance & Operations, CRM, Power Platform, RPA, and Copilot Studio—enabling automation, efficiency, and digital transformation.</p>
        </div>
      </div>
    </Section>
  );
}

function Services() {
  return (
    <Section id="services" eyebrow="Our Services" title="Implementation Services" subtitle="End-to-end projects across Dynamics 365 Finance & Operations, CRM (CE), and Power Platform—plus Automation & AI.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ServiceCard title="D365 Finance & Operations (ERP)" bullets={["End-to-end implementation: finance, supply chain, HR, projects, procurement, manufacturing","Configuration & customization (X++, workflows, SSRS reports, Power BI dashboards)","Data migration & integration (DMF, OData, dual-write)","Post-go-live support & troubleshooting"]} />
        <ServiceCard title="Dynamics 365 CRM (CE)" bullets={["Implementation of Sales, Service, Marketing and Project modules","Custom entities, workflows, plugins, forms and dashboards","Data migration & integration with ERP & Power Platform","Post-go-live support & troubleshooting"]} />
        <ServiceCard title="Power Platform" bullets={["Power Apps (Canvas, Model-driven, Portals)","Power Automate workflows & RPA automation","Power BI dashboards and analytics","AI Builder solutions & CoE setup"]} />
        <ServiceCard title="RPA (Robotic Process Automation)" bullets={["Automating repetitive finance, HR, procurement and sales tasks","Integration with D365 FO, CRM, Microsoft 365 and third-party apps","Continuous monitoring, error handling & optimization"]} />
        <ServiceCard title="Copilot Studio" bullets={["AI-powered chatbots for customer service, IT support and internal ops","Integrations with CRM/FO, Teams, Web, Mobile and other channels","Knowledge base management, training datasets and improvement"]} />
        <ServiceCard title="Azure OpenAI & Autonomous Agents" bullets={["Natural language understanding, decision-making and process automation","Automate complex workflows and repetitive tasks","Data-driven recommendations and predictive insights","Continuous learning & optimization"]} />
      </div>
    </Section>
  );
}

function SupportServices() {
  return (
    <Section id="support" eyebrow="Support Services" title="SLA-driven application & platform support" subtitle="Flexible L1–L3 coverage across Dynamics 365, Power Platform, RPA and AI/Agents.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ServiceCard title="Dynamics 365 Finance & Operations" bullets={["L1/L2/L3 support: issue resolution, troubleshooting and bug fixes","Environment & release mgmt (LCS, DevOps, hotfixes)","Regulatory & compliance updates (GST, e-Invoicing, statutory)","Performance optimization & process improvements"]} />
        <ServiceCard title="Dynamics 365 CRM (CE)" bullets={["Functional & technical support for Sales, Service & Marketing","Security role management and user administration","Workflow & plugin troubleshooting; dashboards & Power BI","Enhancements to existing CRM processes"]} />
        <ServiceCard title="Power Platform" bullets={["Maintenance of Power Apps, Power Automate & Power BI","Monitoring and troubleshooting automation workflows","Updating apps, dashboards and analytics reports","Licensing, governance advisory and CoE support"]} />
        <ServiceCard title="RPA (PAD & Cloud Flows)" bullets={["Monitoring & error handling for automated workflows","Integration maintenance with D365/CRM and third-party systems","Scaling automation across business units"]} />
        <ServiceCard title="Copilot Studio" bullets={["Monitoring virtual agents and chatbots","Updating knowledge bases, intents and topics","Adding new automation scenarios; performance tuning & analytics"]} />
        <ServiceCard title="Azure OpenAI & Autonomous Agents" bullets={["Support for AI-driven agents and chatbots","Model fine-tuning and knowledge updates","Integration maintenance (D365 FO/CRM, Power Platform)","Monitoring, error handling & predictive insights"]} />
      </div>
    </Section>
  );
}

function ServiceCard({ title, bullets }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm h-full">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <ul className="mt-3 space-y-2 text-slate-600 list-disc pl-5">
        {bullets.map((b, i) => (<li key={i}>{b}</li>))}
      </ul>
    </div>
  );
}

function WhyChooseUs() {
  const items = [
    { title: "Certified Professionals", desc: "Skilled functional and technical consultants delivering reliable solutions." },
    { title: "Proven Delivery & Best Practices", desc: "Industry-tested methodologies and successful Dynamics 365 rollouts." },
    { title: "Innovation & Automation", desc: "Leveraging AI, Power Platform and RPA to optimize processes and drive growth." },
    { title: "Customer-Centric Approach", desc: "Dedicated support and tailored solutions aligned with your business goals." },
  ];
  return (
    <Section id="why" eyebrow="Why Choose Us" title="What sets us apart">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-slate-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Get in touch" subtitle="For more information or to discuss your Dynamics 365 implementation and support needs, contact SD IT Solutions.">
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="font-medium text-slate-900">Address</dt>
              <dd className="text-slate-600">SD IT Solutions, 22A, Sri Devi Nagar, Chennai – 600 056</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-900">Phone</dt>
              <dd className="text-slate-600">+91 8825771177</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-900">Email</dt>
              <dd className="text-slate-600">sdit.solutions@outlook.com</dd>
            </div>
          </dl>
          <p className="mt-6 text-xs text-slate-500">*This form sends an email via your configured handler. Replace the onSubmit handler with your backend/API.</p>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}

function ContactForm() {
  function handleSubmit(e) {
    e.preventDefault();
    // Replace with API / mailer integration
    alert("Thanks! We'll get back to you shortly.");
  }
  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-900">Name</label>
          <input required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-600" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-900">Email</label>
          <input type="email" required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-600" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-900">Company</label>
        <input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-600" />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-900">Message</label>
        <textarea rows={5} required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-600" />
      </div>
      <button type="submit" className="inline-flex items-center rounded-xl px-5 py-3 bg-purple-700 text-white hover:bg-purple-800">Send Message</button>
    </form>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <p className="text-slate-500">© {new Date().getFullYear()} SD IT Solutions. All rights reserved.</p>
        <nav className="flex items-center gap-4">
          <a href="#about" className="hover:text-purple-700">About</a>
          <a href="#services" className="hover:text-purple-700">Services</a>
          <a href="#support" className="hover:text-purple-700">Support</a>
          <a href="#contact" className="hover:text-purple-700">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
