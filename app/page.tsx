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


export default function Home() {
  return <div className="editorial">
    <Navigation />
    <main>
      <section id="top" className="ed-hero ed-brand-hero">
        <div className="ed-hero-content">
          <div className="ed-hero-meta"><span>MARKETINGAGENTUR</span><span>MÜNCHEN · GERMANY</span></div>
          <h1>WHERE<br/>STRATEGY<br/>MEETS<br/>CREATIVITY<span>.</span></h1>
          <div className="ed-hero-bottom">
            <p>Strategie, Social Media, Kampagnen und Webdesign aus München. Wir machen Marken sichtbar, die im Kopf bleiben sollen.</p>
            <a className="ed-cta" href="#work">Unsere Projekte <ArrowDown size={18}/></a>
          </div>
          <div className="ed-hero-strip"><span>Strategie</span><span>Content & Social Media</span><span>Kampagnen</span><span>Webdesign & Branding</span></div>
        </div>
        <div className="ed-hero-visual">
          <Image src="/studio/editorial/colour-board.webp" alt="Gebürstete Metallplatte mit blauen, grünen und roten Produktmotiven" fill priority unoptimized sizes="(max-width: 700px) 100vw, 48vw"/>
          <span className="ed-visual-tag">Visual Inspiration</span>
        </div>
      </section>
      <section id="about" className="ed-about ed-pad">
        <div className="ed-about-copy">
          <div className="ed-label">Das Studio / München</div>
          <h2>NICHT EINFACH<br/>NOCH EINE<br/>AGENTUR<span className="ed-yellow-ink">.</span></h2>
          <p>Wir sind Luis Fried und Leander Ballhausen. Zwei angehende Marketingkommunikationskaufleute, die Strategie und kreative Umsetzung zusammenbringen. Persönlich, direkt und mit dem Blick für das, was Ihre Marke besonders macht.</p>
          <a className="ed-link" href="#contact">Lernen wir uns kennen <ArrowUpRight size={17}/></a>
        </div>
        <div className="ed-about-note ed-chair"><Image src="/studio/editorial/chair.webp" alt="Schwarz-weißer LL Collective Studio Regiestuhl mit Laptop und Printmotiven" fill unoptimized sizes="(max-width: 700px) 90vw, 45vw"/><div><span className="ed-label">Unabhängig. Kreativ. Direkt.</span><strong>GOOD IDEAS<br/>DON&apos;T BLEND IN<span>.</span></strong></div><span className="ed-chair-caption">LL COLLECTIVE STUDIO / CONCEPT VISUAL</span></div>
      </section>
      <section className="ed-wall ed-pad" aria-labelledby="visuals-title">
        <div className="ed-wall-header"><div><div className="ed-label">Studio / Brand Study</div><h2 id="visuals-title">OUR VISUAL<br/>LANGUAGE.</h2></div><p>Eine Marke lebt auch außerhalb des Bildschirms. Farben, Materialien und alltägliche Objekte werden Teil ihrer Identität. Unsere eigenen Markenstudien zeigen, wie vielseitig eine visuelle Identität sein kann.</p></div>
        <div className="ed-lookbook">
          <div className="ed-spread-label"><span>01 / COLOUR IN MOTION</span><span>OWN BRAND STUDIES</span></div>
          <div className="ed-colour-collage">
            <figure className="ed-collage-img ed-collage-cup"><Image src="/studio/editorial/cups.webp" alt="Gelbe LL Collective Studio Becher" fill unoptimized sizes="(max-width: 700px) 40vw, 30vw"/><figcaption>Identity / LL</figcaption></figure>
            <figure className="ed-collage-img ed-collage-box"><Image src="/studio/editorial/boxes.webp" alt="Gelbe LL Collective Studio Verpackungen" fill unoptimized sizes="(max-width: 700px) 40vw, 26vw"/><figcaption>Packaging / LL</figcaption></figure>
            <figure className="ed-collage-img ed-collage-lemon"><Image src="/studio/editorial/lemons.webp" alt="Gelbe Zitronen mit LL Collective Studio Schriftzug" fill unoptimized sizes="(max-width: 700px) 25vw, 16vw"/><figcaption>Colour / LL</figcaption></figure>
            <div className="ed-colour-accent" aria-hidden="true"><small>LL / 01</small><span>MAKE<br/>IT<br/>BOLD<span>.</span></span><i>COLOUR / IDENTITY</i></div>
            <div className="ed-collage-type ed-collage-type-colour"><span>VISUAL NOTE 01</span><strong>COLOUR <br/>IS A <br/>STATEMENT<span>.</span></strong></div>
          </div>
          <div className="ed-material-heading"><span>02 / MATERIAL MATTERS</span><h3>NOT JUST<br/>A SURFACE.</h3><span>Texture. Light. Detail.</span></div>
          <div className="ed-material-collage">
            <figure className="ed-collage-img ed-collage-crete"><Image src="/studio/editorial/ll-steel-cups.webp" alt="Silberne gestapelte LL Collective Studio Metallbecher" fill unoptimized sizes="(max-width: 700px) 34vw, 24vw"/><figcaption>Material / LL</figcaption></figure>
            <figure className="ed-collage-img ed-collage-ice"><Image src="/studio/editorial/bottles.webp" alt="LL Collective Studio Flaschen auf Eis" fill unoptimized sizes="(max-width: 700px) 48vw, 30vw"/><figcaption>Material / LL</figcaption></figure>
            <figure className="ed-collage-img ed-collage-bag"><Image src="/studio/editorial/ll-silver-bag.webp" alt="Silberne LL Collective Studio Tasche mit Designmagazin und Technik" fill unoptimized sizes="(max-width: 700px) 54vw, 33vw"/><figcaption>Editorial / LL</figcaption></figure>
            <p className="ed-collage-type ed-material-note">Details machen<br/>den Unterschied<span>.</span><small>Texture / Identity / Design</small></p>
          </div>
          <div className="ed-lookbook-foot"><span>LL COLLECTIVE STUDIO / OWN BRAND CONCEPTS</span><span>VISUELLE KONZEPTSTUDIEN, KEINE KUNDENARBEITEN</span></div>
        </div>
      </section>
      <section id="services" className="ed-service-editorial ed-pad">
        <div className="ed-service-head"><div className="ed-service-heading"><div className="ed-label">Leistungen / Full Service Studio</div><h2>WAS WIR<br/>MACHEN<span>.</span></h2></div><div className="ed-service-intro"><span className="ed-label">STRATEGIE TRIFFT GESTALTUNG</span><p>Vier Disziplinen, die sich gegenseitig ergänzen. Von der ersten Idee bis zum fertigen Auftritt.</p><a className="ed-link" href="#contact">Projekt anfragen <ArrowUpRight size={17}/></a></div></div>
        <div className="ed-service-rows">{services.map(([title,desc],i)=><article key={title}><span className="ed-service-number">{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{desc}</p><a className="ed-service-go" href="#contact" aria-label={`Projekt besprechen: ${title}`}><ArrowUpRight size={26}/></a></article>)}</div>
      </section>
      <section id="work" className="ed-work ed-work-featured ed-pad">
        <div className="ed-sectionhead"><div><div className="ed-label">Portfolio / Kundenprojekte & Konzeptarbeiten</div><h2>SELECTED WORK.</h2></div><p>Echte Kundenarbeit und digitale Markenwelten. Entdecken Sie unser Projekt für Skrabal sowie drei interaktive Konzept-Demos.</p></div>
        <div className="ed-work-grid">{showcases.map((project,i)=><article key={project.slug}><WebsiteShowcase project={project} index={i} total={showcases.length} framed/></article>)}</div>
      </section>
      <section id="contact" className="ed-contact ed-pad"><div><div className="ed-label">Ihr nächstes Projekt</div><h2>LET&apos;S<br/>TALK.</h2><p>Erzählen Sie uns von Ihrer Idee. Wir freuen uns auf den Austausch.</p><a href={`mailto:${site.email}`} className="ed-link">{site.email} <ArrowUpRight size={17}/></a></div><div className="cx-form"><ContactForm/></div></section>
    </main>
    <Footer/>
  </div>;
}
