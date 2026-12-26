import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRightIcon, ArrowDownTrayIcon, Bars2Icon, ClipboardDocumentIcon, CheckIcon, SunIcon, MoonIcon, BriefcaseIcon, EnvelopeIcon, ArrowUpIcon, EllipsisHorizontalIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { TextGenerateEffect } from '@/components/ui/text-generate-effect';
import { identity, projects as olderProjects } from '@/data';
import { useScrollMotion } from '@/hooks/use-scroll-motion';
import { usePagePosition } from '@/hooks/use-page-position';

type Case = {
  id: string; title: string; category: string; slug?: string; type: string; description: string;
  image?: string; alt?: string; caption?: string; secondaryImage?: string; secondaryAlt?: string; secondaryCaption?: string; liveUrl?: string; liveLabel?: string;
  challenge: string; build: string; role: string; status: string; stack?: string;
};
const cases: Case[] = [
  {
    id: 'pocketware', title: 'Pocketware', category: 'Product · wardrobe', slug: 'product', type: 'Independent product',
    description: 'A wardrobe organizer that starts with the clothes you actually own.',
    image: '/assets/images/pocketware-demo-wardrobe.webp', alt: 'Pocketware wardrobe grid showing nine illustrative garment cards in the real app',
    caption: 'Actual app with an isolated demo wardrobe and original illustrative garment art — not customer data.',
    secondaryImage: '/assets/images/pocketware-demo-today.webp', secondaryAlt: 'Pocketware Today view composing an outfit from illustrative demo garments', secondaryCaption: 'Today view with the same fictional local wardrobe; the live public app starts empty.',
    liveUrl: 'https://pocketware.pocketware.workers.dev', liveLabel: 'Open Pocketware',
    challenge: 'Make it easier to see what is in a wardrobe and keep track of what gets worn, washed or set aside.',
    build: 'An installable web app with a Today view, wardrobe, laundry and insights. Clothes are stored on-device in IndexedDB; optional account features and photo analysis use a separate API. These screenshots show the real app with isolated illustrative data, not a live customer wardrobe.',
    role: 'Independent design and development across the interface, local storage and backend.',
    status: 'Live product · public app starts with an empty wardrobe; screenshots use an isolated demo.', stack: 'React · IndexedDB · Cloudflare Workers',
  },
  {
    id: 'getmyplot', title: 'GetMyPlot', category: 'Tool · property', slug: 'tool', type: 'Proof of concept',
    description: 'A structured way to explore redevelopment assumptions and assemble a report.',
    image: '/assets/images/getmyplot-demo-report.webp', alt: 'GetMyPlot proof-of-concept report builder showing a sample report cover in the app’s AEC-branded interface',
    caption: 'Actual app, local sample project. The interface currently uses the AEC name; the figures are illustrative.',
    secondaryImage: '/assets/images/getmyplot-demo-feasibility.webp', secondaryAlt: 'GetMyPlot sample summary displaying area calculations and a visible unreviewed-rules warning', secondaryCaption: 'Illustrative feasibility figures from built-in sample assumptions; rules have not been expert-reviewed.',
    liveUrl: 'https://getmyplot.vercel.app', liveLabel: 'Open login-gated app',
    challenge: 'Feasibility work spans property inputs, area calculations, financial assumptions and a report people can review.',
    build: 'A multi-tenant proof of concept with project forms, deterministic calculations, report customization, preview and PDF export. Inputs, estimates and calculated values are differentiated in the product. The screenshot comes from a separate local account using the app’s built-in sample project; the public URL opens at login.',
    role: 'Full-stack implementation of the web app, API, calculation and report flow.',
    status: 'Login-gated POC · DCPR scheme and simplified formulas have not been reviewed by a qualified professional. Not validated financial or regulatory advice.',
    stack: 'React · TypeScript · Fastify · SQL · Playwright PDF',
  },
  {
    id: 'prakash-interiors', title: 'Prakash Interiors', category: 'Website · interiors', slug: 'website', type: 'Concept / practice project',
    description: 'An editorial, responsive website concept for an interior design practice.',
    image: '/assets/images/prakash-public.webp', alt: 'Prakash Interiors concept website hero, with editorial typography and an illustrative interior photograph',
    caption: 'Actual public concept page. Interior photography is illustrative imagery sourced from Unsplash.',
    liveUrl: 'https://prakash-interiors-mumbai.vercel.app', liveLabel: 'Explore concept site',
    challenge: 'Explore how a warm visual identity could make an interiors portfolio feel personal and easy to navigate.',
    build: 'A responsive concept with an editorial project gallery, material swatches, dialogs and motion controls. Project stories and photography are illustrative, not client commissions.',
    role: 'Independent concept, design and front-end development.',
    status: 'Concept / practice project · not a delivered client commission', stack: 'HTML · CSS · GSAP',
  },
];
const archiveDescriptions: Record<string, string> = {
  'flight-booking-portal': 'Flight search and booking application exercise with a simulated checkout.',
  'okr-tracker-api': 'Goal and check-in tracking application in development.',
  'sentiment-recommendation-system': 'Machine-learning capstone exploring recommendation and review sentiment.',
  'linkedin-post-generator': 'Writing assistant experiment using prompts and a Streamlit interface.',
  'deadlift-rep-counter': 'Computer-vision exercise for counting lift repetitions from a webcam.',
};
const archive: Case[] = olderProjects.map((project) => ({
  id: project.id, title: project.title, category: project.category, type: 'Earlier technical project',
  description: archiveDescriptions[project.id] ?? 'Earlier development project.',
  challenge: 'An earlier technical exploration, retained here for existing project links.',
  build: archiveDescriptions[project.id] ?? 'Earlier development project.',
  role: 'Development project.', status: 'Archive · no public demo linked',
}));
const allCases = [...cases, ...archive];
const projectMail = `mailto:${identity.email}?subject=${encodeURIComponent('Project inquiry')}&body=${encodeURIComponent('Hi Zaheer,\n\nWhat I need help with: \n\nMy timeframe: \n\nA little context or a useful link: \n\nThanks,\n')}`;
const nav = [{ href: '/#projects', label: 'Work' }, { href: '/#approach', label: 'What I do' }, { href: '/#about', label: 'About' }, { href: '/#contact', label: 'Contact' }];
function fromLocation(): Case | null {
  const parts = window.location.pathname.split('/').filter(Boolean);
  if (parts[0] === 'project') return allCases.find((item) => item.id === parts[1]) ?? null;
  if (parts[0] === 'projects') return allCases.find((item) => item.id === parts[2] && (item.slug ?? item.category) === parts[1]) ?? null;
  return null;
}
function pathFor(item: Case) { return `/projects/${item.slug ?? item.category}/${item.id}`; }
function Header() {
  const [open, setOpen] = useState(false);
  const [blueCanvas, setBlueCanvas] = useState(() => document.documentElement.dataset.theme === 'blue');
  function toggleTheme() {
    const next = !blueCanvas;
    document.documentElement.dataset.theme = next ? 'blue' : 'cream';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#014BAA' : '#F8F3F0');
    try { localStorage.setItem('portfolio-theme', next ? 'blue' : 'cream'); } catch { /* Keep the in-memory preference. */ }
    setBlueCanvas(next);
  }
  return <header className="site-header">
    <div className="reading-progress" role="progressbar" aria-label="Page reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} />
    <a className="brand" href="/#home"><span className="brand-mark" aria-hidden="true">zk<span>↗</span></span><span>Zaheer Khan<small>Independent developer</small></span></a>
    <nav className="desktop-nav" aria-label="Main navigation">{nav.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
    <a className="header-cta" href={projectMail}>Start a conversation <ArrowUpRightIcon /></a>
    <button type="button" className="theme-switch" onClick={toggleTheme} aria-label="Blue canvas theme" aria-pressed={blueCanvas} title={blueCanvas ? 'Switch to cream canvas' : 'Switch to blue canvas'}>{blueCanvas ? <SunIcon aria-hidden="true" /> : <MoonIcon aria-hidden="true" />}</button>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button variant="outline" className="mobile-menu-button" aria-label="Open navigation" aria-expanded={open}><Bars2Icon /></Button></DialogTrigger>
      <DialogContent className="mobile-menu"><DialogHeader><DialogTitle>Navigate</DialogTitle><DialogDescription>Zaheer Khan · independent developer</DialogDescription></DialogHeader>
        <nav aria-label="Mobile navigation">{nav.map(link => <DialogClose asChild key={link.href}><a href={link.href}>{link.label}<ArrowUpRightIcon /></a></DialogClose>)}</nav>
        <a className="button-link" href={projectMail}>Tell me about your project <ArrowUpRightIcon /></a>
      </DialogContent>
    </Dialog>
  </header>;
}
function QuickNav() {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);
  const navigateTo = (id: 'projects' | 'contact' | 'home') => {
    setOpen(false);
    requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }));
  };
  return <nav ref={container} className="quick-nav" aria-label="Quick navigation" onKeyDown={event => {
    if (event.key === 'Escape' && open) { event.preventDefault(); setOpen(false); button.current?.focus(); }
  }}>
    <button ref={button} type="button" aria-label={open ? 'Close quick navigation' : 'Open quick navigation'} aria-expanded={open} aria-controls={open ? 'quick-nav-links' : undefined} onClick={() => setOpen(!open)}>{open ? <XMarkIcon aria-hidden="true" /> : <EllipsisHorizontalIcon aria-hidden="true" />}</button>
    {open && <div id="quick-nav-links" className="quick-nav-links"><a href="#projects" onClick={() => navigateTo('projects')}><BriefcaseIcon aria-hidden="true" /> Work</a><a href="#contact" onClick={() => navigateTo('contact')}><EnvelopeIcon aria-hidden="true" /> Email</a><a href="#home" onClick={() => navigateTo('home')}><ArrowUpIcon aria-hidden="true" /> Top</a></div>}
  </nav>;
}
function ProjectImage({ item, eager = false }: { item: Case; eager?: boolean }) {
  if (!item.image) return null;
  return <figure className={`project-visual visual-${item.id}`}><img src={item.image} alt={item.alt} loading={eager ? 'eager' : 'lazy'} /><figcaption>{item.caption}</figcaption></figure>;
}
function CaseDetails({ item }: { item: Case }) {
  return <>
    <DialogHeader><p className="eyebrow">CASE STUDY / {item.type}</p><DialogTitle className="detail-title">{item.title}</DialogTitle><DialogDescription className="detail-description">{item.description}</DialogDescription></DialogHeader>
    <ProjectImage item={item} eager />
    <div className="detail-facts"><div><h3>Challenge</h3><p>{item.challenge}</p></div><div><h3>The build</h3><p>{item.build}</p></div><div><h3>My role</h3><p>{item.role}</p></div><div><h3>Status & context</h3><p>{item.status}</p></div></div>
    {item.secondaryImage && <figure className="project-visual detail-secondary"><img src={item.secondaryImage} alt={item.secondaryAlt ?? ''} loading="lazy" /><figcaption>{item.secondaryCaption}</figcaption></figure>}
    {item.stack && <p className="detail-stack">{item.stack}</p>}
    <div className="detail-actions">{item.liveUrl && <a className="button-link" href={item.liveUrl} target="_blank" rel="noreferrer">{item.liveLabel} <ArrowUpRightIcon /></a>}<a href={projectMail} className="underlined-link">Tell me about your project <ArrowUpRightIcon /></a></div>
  </>;
}
function App() {
  const root = useRef<HTMLDivElement>(null);
  useScrollMotion(root);
  const showQuickNav = usePagePosition();
  const [selected, setSelected] = useState<Case | null>(fromLocation);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const trigger = useRef<HTMLElement | null>(null);
  const pushed = useRef(false);
  useEffect(() => { const sync = () => { pushed.current = false; setSelected(fromLocation()); }; window.addEventListener('popstate', sync); return () => window.removeEventListener('popstate', sync); }, []);
  function openProject(item: Case, event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault(); trigger.current = event.currentTarget; window.history.pushState({ project: item.id }, '', pathFor(item)); pushed.current = true; setSelected(item);
  }
  function closeProject(open: boolean) {
    if (open) return;
    setSelected(null);
    if (pushed.current) { pushed.current = false; window.history.back(); }
    else window.history.replaceState(null, '', '/#projects');
  }
  async function copyEmail() { try { await navigator.clipboard.writeText(identity.email); setCopyState('copied'); } catch { setCopyState('failed'); } }
  useEffect(() => {
    if (copyState !== 'copied') return;
    const timer = window.setTimeout(() => setCopyState('idle'), 2800);
    return () => window.clearTimeout(timer);
  }, [copyState]);
  return <div ref={root}>
    <a className="skip-link" href="#main-content">Skip to content</a><Header />
    <main id="main-content" tabIndex={-1}>
      <section className="hero page-width" id="home" tabIndex={-1}>
        <div className="hero-copy"><p className="eyebrow">MUMBAI, INDIA · WORKING ACROSS DOMAINS</p><h1>Useful things,<br /><em>thoughtfully built.</em></h1><p className="hero-lead">I’m Zaheer Khan, an independent developer. I build custom web apps and practical AI automation for people with problems worth solving.</p><div className="hero-actions"><a className="button-link" href={projectMail}>Tell me about your project <ArrowUpRightIcon /></a><a className="underlined-link" href="#projects">See the work <span aria-hidden="true">↓</span></a></div><p className="hero-note"><TextGenerateEffect words="From an early idea to a working product." /></p></div>
        <div className="hero-project"><div className="hero-frame"><img src={cases[0].secondaryImage} alt={cases[0].secondaryAlt} fetchPriority="high" /></div><div className="hero-project-bottom"><span>POCKETWARE / ILLUSTRATIVE DEMO DATA</span><a href={pathFor(cases[0])} onClick={event => openProject(cases[0], event)}>Explore the case study <ArrowUpRightIcon /></a></div><span className="hero-stamp" aria-hidden="true">01 / MADE REAL</span></div>
      </section>
      <section className="work page-width" id="projects" tabIndex={-1}><div className="work-intro"><p className="eyebrow">SELECTED WORK / 01—03</p><h2>Proof is in<br /><em>the product.</em></h2><p>Real interfaces from shipped work and prototypes. Demo inputs and concept imagery are labeled.</p></div>
        <div className="case-list">{cases.map((item, index) => <article className={`case-card case-${item.id}`} data-testid="featured-project" key={item.id}>
          <div className="case-copy"><p className="eyebrow">0{index + 1} / {item.category}</p><h3><a href={pathFor(item)} onClick={event => openProject(item, event)}>{item.title}<span className="sr-only"> — view case study</span></a></h3><p className="case-type">{item.type}</p><p className="case-description">{item.description}</p><a className="case-more" href={pathFor(item)} onClick={event => openProject(item, event)}>Read the case study <ArrowUpRightIcon /></a></div>
          <ProjectImage item={item} eager={index === 0} />
        </article>)}</div>
        <div className="archive"><div><p className="eyebrow">THE ARCHIVE</p><h3>Earlier experiments</h3><p>More technical explorations, kept separate from the featured work.</p></div><div className="archive-list">{archive.map(item => <a key={item.id} href={pathFor(item)} onClick={event => openProject(item, event)}>{item.title}<ArrowUpRightIcon /></a>)}</div></div>
      </section>
      <section className="approach" id="approach"><div className="page-width approach-grid"><div><p className="eyebrow">WHAT I CAN HELP WITH</p><h2>Build the thing<br />that <em>needs to exist.</em></h2></div><div className="offer-list"><article><span>01</span><div><h3>Custom web applications</h3><p>Interfaces, APIs and workflows designed around your actual use case — not a generic template.</p></div></article><article><span>02</span><div><h3>Practical AI automation</h3><p>Targeted integrations and tools where automation genuinely helps people do their work.</p></div></article><a href={projectMail} className="underlined-link">Tell me about your project <ArrowUpRightIcon /></a></div></div></section>
      <section id="about" className="about page-width"><div><p className="eyebrow">A LITTLE ABOUT ME</p><h2>One builder.<br /><em>Many kinds of problems.</em></h2></div><div className="about-copy"><p>I’m based in Mumbai and work across full-stack development and AI. My experience includes .NET, Angular and Azure alongside independent product work. I care about the details people notice and the foundations they don’t have to.</p><a className="underlined-link" href={identity.resume} target="_blank" rel="noreferrer">Read my résumé <ArrowDownTrayIcon /></a><div className="about-links"><a href={identity.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={identity.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div></section>
      <section id="contact" className="contact" tabIndex={-1}><div className="page-width"><p className="eyebrow">THE NEXT CONVERSATION</p><h2>Have a project<br /><em>in mind?</em></h2><p className="contact-intro">Tell me what you need and when you’re hoping to start. A few lines is enough.</p><a className="contact-main" href={projectMail}>Tell me about your project <ArrowUpRightIcon /></a><div className="contact-fallback"><span>Or email directly</span><a href={`mailto:${identity.email}`}>{identity.email}</a><Button variant="outline" onClick={copyEmail} data-state={copyState}>{copyState === 'copied' ? <CheckIcon aria-hidden="true" /> : <ClipboardDocumentIcon aria-hidden="true" />}{copyState === 'copied' ? 'Email copied' : copyState === 'failed' ? 'Try copying again' : 'Copy email'}</Button><p role="status" aria-live="polite">{copyState === 'copied' ? 'Email copied to your clipboard.' : copyState === 'failed' ? 'Automatic copy is unavailable. Select the email below, or use the email link.' : '\u00a0'}</p>{copyState === 'failed' && <label>Email to copy<input readOnly value={identity.email} onFocus={event => event.currentTarget.select()} /></label>}</div>
        <footer className="site-footer"><a href="/#home">Zaheer Khan ↗</a><span>Independent developer · Mumbai, India</span><span>Praxis North · future studio</span><a href="#home">Back to top ↑</a></footer></div></section>
    </main>
    {showQuickNav && selected === null && <QuickNav />}
    <Dialog open={selected !== null} onOpenChange={closeProject}><DialogContent className="project-dialog" onCloseAutoFocus={event => { event.preventDefault(); (trigger.current ?? document.getElementById('projects'))?.focus({ preventScroll: true }); }}>{selected && <CaseDetails item={selected} />}</DialogContent></Dialog>
  </div>;
}
export default App;
