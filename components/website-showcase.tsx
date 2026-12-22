'use client';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ArrowUpRight, X } from 'lucide-react';
import type { ShowcaseProject } from '@/lib/showcases';

function DemoModal({ project, onClose }: { project: ShowcaseProject; onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);
  const titleId = `demo-modal-title-${project.slug}`;

  useEffect(() => {
    const root = dialog.current;
    const siblings = Array.from(document.body.children).filter(el => el !== root && !el.hasAttribute('inert')) as HTMLElement[];
    siblings.forEach(el => el.setAttribute('inert', ''));
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      siblings.forEach(el => el.removeAttribute('inert'));
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return createPortal(
    <div className="demo-modal" ref={dialog} role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <div className="demo-modal-bar">
        <div className="demo-modal-title"><span>LL Collective · Konzept-Demo</span><strong id={titleId}>{project.title}</strong></div>
        <div className="demo-modal-actions">
          <a href={project.demoUrl} target="_blank" rel="noopener">In neuem Tab <ArrowUpRight size={15} strokeWidth={1.5}/></a>
          <button ref={closeButton} type="button" onClick={onClose} aria-label="Demo schließen">Schließen <X size={16} strokeWidth={1.5}/></button>
        </div>
      </div>
      <div className="demo-modal-frame">
        {!loaded && <div className="demo-modal-loading" aria-hidden="true"><span/>Demo wird geladen</div>}
        <iframe src={project.demoUrl} title={`${project.title} – interaktive Konzept-Demo`} onLoad={() => setLoaded(true)}/>
      </div>
      <p className="demo-modal-note">{project.note}</p>
    </div>,
    document.body,
  );
}

function ProjectArt({ project }: { project: ShowcaseProject }) {
  if (project.slug === 'architektur') return <div className="pj-art pj-art-villa" aria-hidden="true">
    <div className="pj-villa-meta"><span>VILLA SERENA</span><span>ARCHITEKTUR / KONZEPT</span></div>
    <div className="pj-villa-copy"><span>ARCHITEKTUR, NEU GEDACHT.</span><strong>Räume für ein<br/>Leben mit<br/>Anspruch.</strong></div>
    <svg className="pj-villa-linework" viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round"><path d="M22 257L22 133L169 77L376 157L376 258M22 257L169 196L376 258M169 77V196M53 125V245M85 112V231M116 101V218M145 90V206M169 77L169 51L376 133V157M169 51L22 109V133M22 109L169 51M169 105L376 183M169 134L376 211M169 164L376 240M217 124V210M270 145V227M324 166V245"/><path d="M0 278L169 206L399 277M0 299L169 228L399 299M48 279L168 227L350 279M34 281L143 281L211 312L101 312M0 321H400" opacity=".65"/></g></svg>
    <span className="pj-art-foot">RAUM. FORM. IDENTITÄT.</span>
  </div>;
  if (project.slug === 'lematcha') return <div className="pj-art pj-art-matcha" aria-hidden="true">
    <div className="pj-art-meta"><span>LEMATCHA</span><span>BRAND EXPERIENCE</span></div>
    <div className="pj-matcha-copy"><strong>Die Ruhe<br/>des Grüns.</strong><span>Matcha Limonade · Konzept</span></div>
    <div className="pj-can pj-matcha-can"><span>Le<br/>Matcha<span className="pj-can-dot">.</span></span><i>SPARKLING<br/>MATCHA</i><small>330 ML</small></div>
    <div className="pj-matcha-orbit" />
  </div>;
  if (project.slug === 'eclat') return <div className="pj-art pj-art-eclat" aria-hidden="true">
    <div className="pj-art-meta"><span>ÉCLAT®</span><span>ENERGY / CONCEPT</span></div>
    <div className="pj-eclat-type">ÉCLAT<span>.</span></div><div className="pj-can pj-eclat-can pj-eclat-one"><span>ÉCLAT</span><i>ENERGY</i><small>APPLE RHUBARB</small></div><div className="pj-can pj-eclat-can pj-eclat-two"><span>ÉCLAT</span><i>ENERGY</i><small>APPLE RHUBARB</small></div>
    <span className="pj-art-foot">APPLE RHUBARB / 3D BRAND EXPERIENCE</span>
  </div>;
  return <div className="pj-art pj-art-oliva" aria-hidden="true">
    <div className="pj-art-meta"><span>CASA OLIVA</span><span>RISTORANTE ITALIANO</span></div>
    <div className="pj-oliva-copy"><span>LA CUCINA ITALIANA.</span><strong>Gute Abende<br/>beginnen<br/>bei Tisch.</strong><small>Webdesign / Gastronomie</small></div>
    <div className="pj-oliva-mark"><div><span>CASA</span><i>Oliva</i><span>RISTORANTE</span></div></div>
  </div>;
}

export function WebsiteShowcase({ project, index, total, typographic = false }: { project: ShowcaseProject; index: number; total: number; typographic?: boolean }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const pointer = useRef<number | null>(null);
  const pad = (n: number) => String(n).padStart(2, '0');

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }, []);

  return <div className="pj">
    <button
      ref={trigger}
      type="button"
      className={`pj-preview${typographic ? ` pj-typographic pj-${project.slug}` : ""}`}
      aria-haspopup="dialog"
      onPointerDown={e => { pointer.current = e.clientX; }}
      onClick={e => {
        const moved = pointer.current !== null && e.clientX !== 0 && Math.abs(e.clientX - pointer.current) > 6;
        pointer.current = null;
        if (!moved) setOpen(true);
      }}
    >
      {typographic ? <ProjectArt project={project}/> : <Image src={project.preview} alt={project.previewAlt} fill unoptimized sizes="(max-width: 700px) 86vw, 760px" className="pj-image"/>}
      <span className="pj-cta">Live-Demo öffnen <ArrowUpRight size={15} strokeWidth={1.5}/></span>
    </button>
    <div className="pj-info">
      <span className="pj-index">{pad(index + 1)} <i>/ {pad(total)}</i></span>
      <div>
        <span className="eyebrow">{project.category}</span>
        <h3>{project.title}</h3>
        <p className="pj-features">Konzept-Demo · {project.features.map((f, i) => <Fragment key={f}>{i > 0 && ' · '}{f}</Fragment>)}</p>
      </div>
    </div>
    {open && <DemoModal project={project} onClose={close}/>}
  </div>;
}
