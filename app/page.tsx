import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Navigation } from '@/components/navigation';
import { WebsiteShowcase } from '@/components/website-showcase';
import { showcases } from '@/lib/showcases';
import { site } from '@/lib/site';
import { Footer } from '@/components/footer';
import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const services = [
  ['Strategie', 'Marken- und Wettbewerbsanalyse, Positionierung, Zielgruppen und eine klare Content-Strategie.'],
  ['Social Media & Content', 'Instagram, TikTok und LinkedIn: Redaktionsplanung, Community, Foto, Video und Reels.'],
  ['Kampagnen & Werbung', 'Kampagnenidee, Creatives, Meta & Google Ads, Events und Aktionen inklusive Auswertung.'],
  ['Webdesign & Branding', 'Websites, Landingpages, Logo und Corporate Design, mobil optimiert mit SEO-Grundlagen.'],
];
const steps = [
  ['Gespräch', 'Wir klären Ihre Ziele, den Umfang und den Zeitplan.'],
  ['Umsetzung', 'Wir entwickeln und gestalten die passenden Maßnahmen.'],
  ['Wachstum', 'Wir werten Ergebnisse aus und verbessern, was wirkt.'],
];

export default function Home() {
  return <div className="editorial">
    <Navigation />
    <main>
      <section id="top" className="ed-hero ed-brand-hero">
        <div className="ed-hero-content">
          <div className="ed-hero-meta"><span>Independent Creative Studio</span><span>Munich · Germany</span></div>
          <h1>WHERE<br/>STRATEGY<br/>MEETS<br/>CREATIVITY<span>.</span></h1>
          <div className="ed-hero-bottom">
            <p>Wir verbinden Strategie und Gestaltung. Für Marken, die nicht einfach sichtbar sein, sondern im Kopf bleiben wollen.</p>
            <a className="ed-cta" href="#work">Unsere Projekte <ArrowDown size={18}/></a>
          </div>
          <div className="ed-hero-strip"><span>Strategie</span><span>Content & Social Media</span><span>Kampagnen</span><span>Webdesign & Branding</span></div>
        </div>
        <div className="ed-hero-visual">
          <Image src="/studio/editorial/cups.webp" alt="Gelbe LL Collective Studio Kaffeebecher mit dem Studio-Claim" fill priority unoptimized sizes="(max-width: 700px) 100vw, 48vw"/>
          <span className="ed-visual-tag">LL / Studio Visuals</span>
        </div>
      </section>
      <section id="about" className="ed-about ed-pad">
        <div className="ed-about-copy">
          <div className="ed-label">Das Studio / München</div>
          <h2>NICHT EINFACH<br/>NOCH EINE<br/>AGENTUR<span className="ed-yellow-ink">.</span></h2>
          <p>Wir sind Luis Fried und Leander Ballhausen. Zwei angehende Marketingkommunikationskaufleute, die Strategie und kreative Umsetzung zusammenbringen. Persönlich, direkt und mit dem Blick für das, was Ihre Marke besonders macht.</p>
          <a className="ed-link" href="#contact">Lernen wir uns kennen <ArrowUpRight size={17}/></a>
        </div>
        <div className="ed-about-note"><span className="ed-label">Unabhängig. Kreativ. Direkt.</span><strong>GOOD<br/>IDEAS<br/>DON&apos;T<br/>BLEND IN.</strong><span>LL COLLECTIVE STUDIO / MUNICH</span></div>
      </section>
      <section className="ed-wall ed-pad" aria-labelledby="visuals-title">
        <div className="ed-wall-header"><div><div className="ed-label">Studio / Brand Study</div><h2 id="visuals-title">OUR VISUAL<br/>LANGUAGE.</h2></div><p>Eine Marke lebt auch außerhalb des Bildschirms. Farben, Materialien und alltägliche Objekte werden Teil ihrer Identität.</p></div>
        <div className="ed-metal-board">
          <div className="ed-metal-top"><span>LL COLLECTIVE STUDIO</span><span>VISUAL EXPLORATION</span></div>
          <div className="ed-visual-grid">
            <figure><Image src="/studio/editorial/lemons.webp" alt="Gelbe Zitronen mit LL Collective Studio Schriftzug" fill unoptimized sizes="(max-width: 700px) 90vw, 30vw"/><figcaption>01 / Colour</figcaption></figure>
            <figure><Image src="/studio/editorial/cups.webp" alt="Gelbe Becher mit dem Studio-Claim" fill unoptimized sizes="(max-width: 700px) 90vw, 30vw"/><figcaption>02 / Identity</figcaption></figure>
            <figure><Image src="/studio/editorial/boxes.webp" alt="Gelbe Verpackungsboxen mit LL Collective Studio Schriftzug" fill unoptimized sizes="(max-width: 700px) 90vw, 30vw"/><figcaption>03 / Packaging</figcaption></figure>
          </div>
          <div className="ed-metal-bottom"><span>OWN BRAND / CONCEPT VISUALS</span><span>WHERE STRATEGY MEETS CREATIVITY.</span></div>
        </div>
      </section>
      <div className="ed-banner" aria-label="Unser Ansatz"><span>STRATEGY.</span><span>CREATIVITY.</span><span>IMPACT.</span></div>
      <section id="work" className="ed-work ed-pad">
        <div className="ed-sectionhead"><div><div className="ed-label">Portfolio / Konzeptarbeiten</div><h2>SELECTED WORK.</h2></div><p>Vier digitale Markenwelten. Entworfen und umgesetzt als interaktive Konzept-Demos von LL Collective Studio.</p></div>
        <div className="ed-work-grid">{showcases.map((project,i)=><article key={project.slug}><WebsiteShowcase project={project} index={i} total={showcases.length} typographic/></article>)}</div>
      </section>
      <section id="services" className="ed-services">
        <div className="ed-services-art ed-services-type"><div><div className="ed-label">Was wir tun</div><h2>IDEAS<br/>INTO<br/>IMPACT<span>.</span></h2></div><span className="ed-service-stamp">LL / COLLECTIVE</span></div>
        <div className="ed-services-list">{services.map(([title,desc],i)=><article key={title}><span className="ed-no">{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{desc}</p><a className="ed-link" href="#contact">Projekt besprechen <ArrowUpRight size={15}/></a></div></article>)}</div>
      </section>
      <section id="process" className="ed-process ed-pad"><div className="ed-label">Unser Vorgehen</div><h2>GUTE ARBEIT BEGINNT<br/>MIT EINEM PLAN.</h2><ol>{steps.map(([title,desc],i)=><li key={title}><span>{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{desc}</p></li>)}</ol></section>
      <section id="contact" className="ed-contact ed-pad"><div><div className="ed-label">Ihr nächstes Projekt</div><h2>LET&apos;S<br/>TALK.</h2><p>Erzählen Sie uns von Ihrer Idee. Wir freuen uns auf den Austausch.</p><a href={`mailto:${site.email}`} className="ed-link">{site.email} <ArrowUpRight size={17}/></a></div><div className="cx-form"><ContactForm/></div></section>
    </main>
    <Footer/>
  </div>;
}
