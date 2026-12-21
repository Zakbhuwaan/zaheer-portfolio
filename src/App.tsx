import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import {
  ArrowUpRightIcon,
  ArrowDownIcon,
  ArrowDownTrayIcon,
  Bars2Icon,
  ClipboardDocumentIcon,
  CheckIcon,
  MapPinIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import {
  certifications,
  identity,
  projects,
  services,
  skills,
  testimonials,
  timeline,
} from "@/data";
import type { Project } from "@/data/project.model";
import { useScrollMotion } from "@/hooks/use-scroll-motion";

const navigation = [
  { href: "#projects", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];
const filters = [
  { id: "all", label: "All work" },
  { id: "ai", label: "AI / ML" },
  { id: "fullstack", label: "Full-stack" },
];
function number(index: number) {
  return String(index + 1).padStart(2, "0");
}
function projectFromLocation() {
  const parts = window.location.pathname.split("/").filter(Boolean);
  const id =
    parts[0] === "projects"
      ? parts[2]
      : parts[0] === "project"
        ? parts[1]
        : undefined;
  return (
    projects.find(
      (project) =>
        project.id === id &&
        (parts[0] !== "projects" || project.category === parts[1]),
    ) ?? null
  );
}

function ChapterLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="chapter-label">
      <span>
        {number} / {children}
      </span>
      <span aria-hidden="true">↗</span>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="reading-progress" aria-hidden="true" />
      <a href="/#home" className="brand">
        <span className="monogram" aria-hidden="true">
          zk<span>↗</span>
        </span>
        <span className="brand-caption">
          PRAXIS NORTH<span>INDEPENDENT ENGINEER</span>
        </span>
        <span className="sr-only"> — Zaheer Khan, home</span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <Button variant="outline" asChild className="resume-link">
        <a href={identity.resume} target="_blank" rel="noreferrer">
          Résumé <ArrowDownTrayIcon />
        </a>
      </Button>
      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogTrigger asChild>
          <Button
            variant="ghost"
            className="mobile-menu-button"
            aria-label="Open navigation"
            aria-expanded={menuOpen}
          >
            <Bars2Icon />
          </Button>
        </DialogTrigger>
        <DialogContent className="mobile-menu">
          <DialogHeader>
            <DialogTitle>Explore</DialogTitle>
            <DialogDescription>Praxis North / Zaheer Khan</DialogDescription>
          </DialogHeader>
          <nav aria-label="Mobile navigation">
            {navigation.map((link, index) => (
              <DialogClose asChild key={link.href}>
                <a href={link.href}>
                  <span className="mono">{number(index)}</span>
                  {link.label}
                  <ArrowUpRightIcon />
                </a>
              </DialogClose>
            ))}
          </nav>
          <Button variant="outline" asChild>
            <a href={identity.resume} target="_blank" rel="noreferrer">
              Download résumé <ArrowDownTrayIcon />
            </a>
          </Button>
        </DialogContent>
      </Dialog>
    </header>
  );
}

function NorthArt() {
  return (
    <div className="north-art" aria-hidden="true">
      <div className="north-orbit orbit-one" />
      <div className="north-orbit orbit-two" />
      <span className="north-n">N</span>
      <svg viewBox="0 0 200 200" fill="none">
        <path
          d="M48 152 149 51M58 51h91v91"
          stroke="currentColor"
          strokeWidth="8"
        />
        <path
          d="M100 12v18M100 170v18M12 100h18M170 100h18"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <span className="north-coordinate">19.0760° N · 72.8777° E</span>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero page-width">
      <div className="hero-meta mono">
        <span>GENAI ENGINEER & FULL-STACK DEVELOPER</span>
        <span>
          <MapPinIcon /> MUMBAI, INDIA / WORKING WORLDWIDE
        </span>
      </div>
      <div className="hero-grid">
        <h1 className="hero-name">
          <span>Zaheer</span>
          <span>
            Khan<span className="name-period">.</span>
          </span>
        </h1>
        <div className="hero-aside">
          <NorthArt />
          <div className="hero-intro">
            <p className="hero-statement">
              <TextGenerateEffect words="Ideas into working systems." />
            </p>
            <p>
              I build GenAI-powered tools and full-stack applications.
              Thoughtful interfaces. Reliable foundations. Real-world utility.
            </p>
            <div className="hero-actions">
              <Button asChild className="primary-cta">
                <a href="#projects">
                  Explore my work <ArrowDownIcon />
                </a>
              </Button>
              <a href="#contact" className="text-link">
                Let’s talk <ArrowUpRightIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-bottom mono">
        <span>
          <i className="status-dot" /> AVAILABLE FOR SELECT PROJECTS
        </span>
        <a href="#projects">
          SCROLL TO EXPLORE <ArrowDownIcon />
        </a>
        <span>ENGINEERING WITH INTENT.</span>
      </div>
    </section>
  );
}

function ProjectList({
  list,
  onOpen,
}: {
  list: Project[];
  onOpen: (project: Project, event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.from(".project-row", {
          y: 26,
          opacity: 0.35,
          duration: 0.6,
          stagger: 0.08,
          immediateRender: false,
          scrollTrigger: {
            trigger: root.current,
            start: "top 95%",
            once: true,
          },
        });
      }, root);
      return () => context.revert();
    });
    ScrollTrigger.refresh();
    return () => media.revert();
  }, []);
  return (
    <div ref={root} className="project-list">
      {list.map((project) => {
        const index = projects.findIndex((item) => item.id === project.id);
        return (
          <article
            className={`project-row ${index === 0 ? "featured-project" : ""}`}
            data-testid="project"
            key={project.id}
          >
            <div className="project-number" aria-hidden="true">
              <span>{number(index)}</span>
              {index === 0 && (
                <>
                  <div className="route-path" />
                  <ArrowUpRightIcon className="route-arrow" />
                  <span className="project-art-label mono">
                    SEARCH → BOOK → GO
                  </span>
                </>
              )}
            </div>
            <div className="project-information">
              <div className="project-meta mono">
                <span>
                  {project.category === "ai"
                    ? "AI / MACHINE LEARNING"
                    : "FULL-STACK APPLICATION"}
                </span>
                <span className="project-status">{project.status}</span>
              </div>
              <h3>
                <a
                  id={`project-${project.id}`}
                  href={`/projects/${project.category}/${project.id}`}
                  onClick={(event) => onOpen(project, event)}
                >
                  {project.title}
                  <span className="sr-only"> — view project</span>
                </a>
              </h3>
              <p>{project.description}</p>
              <div className="project-tech mono">
                {project.techStack.slice(0, 4).join(" / ")}
              </div>
            </div>
            <Button variant="outline" asChild className="project-open">
              <a
                href={`/projects/${project.category}/${project.id}`}
                onClick={(event) => onOpen(project, event)}
                aria-label={`View ${project.title}`}
              >
                <ArrowUpRightIcon />
              </a>
            </Button>
          </article>
        );
      })}
    </div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <DialogHeader>
        <div className="mono detail-eyebrow">
          {project.category === "ai" ? "AI / MACHINE LEARNING" : "FULL-STACK"} ·{" "}
          {project.status}
        </div>
        <DialogTitle className="detail-title">{project.title}</DialogTitle>
        <DialogDescription className="detail-description">
          {project.description}
        </DialogDescription>
      </DialogHeader>
      <div className="detail-links">
        {project.githubUrl && (
          <Button asChild variant="outline">
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              {project.githubUrl.replace(/\/$/, "") === identity.github
                ? "GitHub profile"
                : "Source repository"}{" "}
              <ArrowUpRightIcon />
            </a>
          </Button>
        )}
        {project.liveUrl && (
          <Button asChild>
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              Live demo <ArrowUpRightIcon />
            </a>
          </Button>
        )}
        {project.videoUrl && (
          <Button asChild variant="outline">
            <a href={project.videoUrl} target="_blank" rel="noreferrer">
              Demo video <ArrowUpRightIcon />
            </a>
          </Button>
        )}
      </div>
      <div className="detail-section">
        <h3 className="mono">THE BUILD</h3>
        {(project.longDescription ?? project.description)
          .split("\n\n")
          .map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
      </div>
      <div className="detail-section">
        <h3 className="mono">TECHNOLOGY</h3>
        <p>{project.techStack.join(" / ")}</p>
      </div>
      {project.features && (
        <div className="detail-section">
          <h3 className="mono">KEY FEATURES</h3>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      )}
      {project.businessImpact && (
        <div className="detail-section">
          <h3 className="mono">PROJECT OUTCOMES</h3>
          <ul>
            {project.businessImpact.map((impact) => (
              <li key={impact}>{impact}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

function Work() {
  const [selected, setSelected] = useState<Project | null>(projectFromLocation);
  const [filter, setFilter] = useState("all");
  const trigger = useRef<HTMLElement | null>(null);
  const pushed = useRef(false);
  useEffect(() => {
    function sync() {
      pushed.current = false;
      setSelected(projectFromLocation());
    }
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  function openProject(project: Project, event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    trigger.current = event.currentTarget;
    window.history.pushState(
      { project: project.id },
      "",
      `/projects/${project.category}/${project.id}`,
    );
    pushed.current = true;
    setSelected(project);
  }
  function closeProject(open: boolean) {
    if (open) return;
    setSelected(null);
    if (pushed.current) {
      window.history.back();
      pushed.current = false;
    } else window.history.replaceState(null, "", "/#projects");
  }
  return (
    <section id="projects" tabIndex={-1} className="work section page-width">
      <ChapterLabel number="01">SELECTED WORK</ChapterLabel>
      <div className="chapter-rule" />
      <div className="section-heading reveal">
        <h2>
          Built to be
          <br />
          <span className="serif-word">used.</span>
        </h2>
        <p>
          A selection of full-stack platforms, intelligent tools, and
          experiments that made it out of the notebook.
        </p>
      </div>
      <Tabs value={filter} onValueChange={setFilter} className="work-tabs">
        <div className="filter-bar">
          <TabsList variant="line" aria-label="Filter projects">
            {filters.map((item) => (
              <TabsTrigger value={item.id} key={item.id}>
                {item.label}
                <span className="filter-count">
                  {item.id === "all"
                    ? projects.length
                    : projects.filter((project) => project.category === item.id)
                        .length}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
          <span className="mono work-index">
            INDEX / {String(projects.length).padStart(2, "0")} PROJECTS
          </span>
        </div>
        {filters.map((item) => (
          <TabsContent key={item.id} value={item.id}>
            <ProjectList
              list={
                item.id === "all"
                  ? projects
                  : projects.filter((project) => project.category === item.id)
              }
              onOpen={openProject}
            />
          </TabsContent>
        ))}
      </Tabs>
      <Dialog open={selected !== null} onOpenChange={closeProject}>
        <DialogContent
          className="project-dialog"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            (trigger.current ?? document.getElementById("projects"))?.focus({
              preventScroll: true,
            });
          }}
        >
          {selected && <ProjectDetails project={selected} />}
        </DialogContent>
      </Dialog>
      <a
        className="text-link work-github"
        href={identity.github}
        target="_blank"
        rel="noreferrer"
      >
        More experiments on GitHub <ArrowUpRightIcon />
      </a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="blue-chapter section">
      <div className="page-width">
        <ChapterLabel number="02">THE PERSON BEHIND THE CODE</ChapterLabel>
        <div className="chapter-rule" />
        <div className="about-grid">
          <h2 className="reveal">
            Good systems.
            <br />
            <span className="serif-word">Human outcomes.</span>
          </h2>
          <div className="about-copy reveal">
            <p className="large-copy">
              I’m Zaheer. An engineer who connects AI capability with everyday
              usefulness.
            </p>
            <p>
              I build intelligent solutions and modern web experiences that
              solve real-world problems. My work brings together GenAI,
              full-stack development, and the infrastructure that makes it all
              dependable.
            </p>
            <p>
              Based in Mumbai, I work across .NET, Angular, and Azure — always
              learning, always asking how the technology can serve the people
              using it.
            </p>
            <a href="#timeline" className="text-link">
              A little more about my journey <ArrowDownIcon />
            </a>
          </div>
        </div>
        <div id="skills" className="skills-block">
          <div className="skills-heading">
            <h3>My working toolkit</h3>
            <span className="mono">LANGUAGES → SYSTEMS → SHIPPED</span>
          </div>
          <div className="skill-groups" data-stagger>
            {skills.groups.map((group) => (
              <div key={group.id} className="skill-group">
                <h4 className="mono">{group.title}</h4>
                <p>{group.skills.join(" · ")}</p>
              </div>
            ))}
            <div className="skill-group ai-skill">
              <h4 className="mono">AI & GenAI</h4>
              <p>
                MCP Server Integration · LangChain · Groq / Llama 3.3 · Azure
                AI-900
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="timeline" className="section page-width">
      <ChapterLabel number="03">EXPERIENCE & EDUCATION</ChapterLabel>
      <div className="chapter-rule" />
      <div className="experience-grid">
        <div className="experience-intro reveal">
          <h2>
            Always
            <br />
            <span className="serif-word">building.</span>
            <br />
            Always learning.
          </h2>
          <p>From machine learning foundations to enterprise-scale systems.</p>
          <a
            className="text-link"
            href={identity.resume}
            target="_blank"
            rel="noreferrer"
          >
            The full résumé <ArrowDownTrayIcon />
          </a>
        </div>
        <div className="timeline" data-stagger>
          {timeline.map((entry, index) => (
            <article
              className="timeline-entry"
              key={`${entry.company}-${entry.year}`}
            >
              <div className="timeline-top mono">
                <span>{entry.year}</span>
                <span>
                  {entry.type === "education" ? "EDUCATION" : "EXPERIENCE"}
                </span>
              </div>
              <h3>{entry.role}</h3>
              <p className="company">{entry.company}</p>
              <p className="mono timeline-location">{entry.location}</p>
              <p>{entry.description}</p>
              <Accordion type="single" collapsible className="timeline-details">
                <AccordionItem value={`experience-${index}`}>
                  <AccordionTrigger>
                    Achievements & technologies
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul>
                      {entry.achievements.map((achievement) => (
                        <li key={achievement}>{achievement}</li>
                      ))}
                    </ul>
                    <p className="mono">{entry.technologies.join(" / ")}</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section blue-chapter">
      <div className="page-width">
        <ChapterLabel number="04">WAYS TO WORK TOGETHER</ChapterLabel>
        <div className="chapter-rule" />
        <div className="section-heading reveal">
          <h2>
            Find the gap.
            <br />
            <span className="serif-word">Build the bridge.</span>
          </h2>
          <p>{services.header.subtitle}</p>
        </div>
        <Accordion
          type="single"
          collapsible
          defaultValue={services.services[0]?.id}
          className="services-accordion"
        >
          {services.services.map((service, index) => (
            <AccordionItem
              className="service-item reveal"
              key={service.id}
              value={service.id}
            >
              <AccordionTrigger className="service-trigger">
                <span className="service-number mono">{number(index)}</span>
                <span>{service.title}</span>
              </AccordionTrigger>
              <AccordionContent className="service-content">
                <div>
                  <p className="service-description">{service.description}</p>
                  <p className="mono">{service.technologies.join(" / ")}</p>
                </div>
                <div>
                  <ul>
                    {service.deliverables.map((deliverable) => (
                      <li key={deliverable}>
                        <CheckIcon />
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                  <div className="service-terms mono">
                    <span>{service.timeline}</span>
                    <span>{service.startingPrice}</span>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="process-header">
          <h3>{services.process.title}</h3>
          <span className="mono">CLEAR SCOPE. OPEN COMMUNICATION.</span>
        </div>
        <div className="process-grid" data-stagger>
          {services.process.steps.map((step) => (
            <div className="process-step" key={step.number}>
              <span className="mono">{step.number} /</span>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section id="certifications" className="section page-width">
      <ChapterLabel number="05">CONTINUED PRACTICE</ChapterLabel>
      <div className="chapter-rule" />
      <div className="section-heading reveal">
        <h2>
          Learning,
          <br />
          <span className="serif-word">applied.</span>
        </h2>
        <p>
          Certifications and training that support the work — not a substitute
          for doing it.
        </p>
      </div>
      <div className="certifications" data-stagger>
        {certifications.map((cert, index) => (
          <article className="certification" key={cert.id}>
            <div className="mono cert-top">
              <span>
                {number(index)} / {cert.issuer}
              </span>
              <PlusIcon />
            </div>
            <h3>{cert.title}</h3>
            <p>{cert.description}</p>
            <div className="mono cert-bottom">
              <span>{cert.program}</span>
              <span>{cert.date}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials section page-width">
      <ChapterLabel number="06">IN GOOD COMPANY</ChapterLabel>
      <div className="chapter-rule" />
      <div className="testimonial-heading reveal">
        <h2>
          A few words
          <br />
          <span className="serif-word">from others.</span>
        </h2>
        <p className="mono">COLLEAGUES. MENTORS. PEOPLE WHO USE THE WORK.</p>
      </div>
      <div className="quotes" data-stagger>
        {testimonials.map((testimonial) => (
          <figure className="quote" key={testimonial.id}>
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <blockquote>{testimonial.text}</blockquote>
            <figcaption>
              <strong>{testimonial.name}</strong>
              <span>
                {testimonial.role} · {testimonial.company}
              </span>
              <span className="mono">
                {testimonial.project} / {testimonial.date}
              </span>
              <span className="mono quote-rating">
                {testimonial.rating} / 5
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }
  return (
    <section id="contact" className="contact blue-chapter section">
      <div className="page-width">
        <ChapterLabel number="07">THE NEXT CHAPTER</ChapterLabel>
        <div className="chapter-rule" />
        <div className="contact-heading reveal">
          <h2>
            Have something
            <br />
            <span className="serif-word">in mind?</span>
          </h2>
          <a
            href={`mailto:${identity.email}?subject=Project%20Inquiry`}
            className="contact-arrow"
            aria-label="Email Zaheer about a project"
          >
            <ArrowUpRightIcon />
          </a>
        </div>
        <div className="contact-body">
          <div className="reveal">
            <p className="large-copy">Let’s make it work.</p>
            <p>
              Tell me what you’re building, what’s getting in the way, or where
              you’d like to go next.
            </p>
            <a className="email-link" href={`mailto:${identity.email}`}>
              {identity.email}
            </a>
            <Button
              variant="outline"
              className="copy-email"
              onClick={copyEmail}
            >
              {copyState === "copied" ? (
                <CheckIcon />
              ) : (
                <ClipboardDocumentIcon />
              )}
              {copyState === "copied" ? "Email copied" : "Copy email"}
            </Button>
            <p role="status" aria-live="polite" className="copy-feedback">
              {copyState === "copied"
                ? "Email copied to your clipboard."
                : copyState === "failed"
                  ? "Automatic copy is unavailable. Select the email below, or use the email link."
                  : "\u00a0"}
            </p>
            {copyState === "failed" && (
              <label className="fallback-label">
                Email to copy
                <input
                  readOnly
                  value={identity.email}
                  onFocus={(event) => event.currentTarget.select()}
                />
              </label>
            )}
          </div>
          <div className="contact-availability">
            <span className="mono">
              <i className="status-dot" /> {services.availability.status}
            </span>
            <p>
              {services.availability.location}
              <br />
              Mumbai, India
            </p>
            <p className="mono">{services.availability.workingHours}</p>
            <p className="small-copy">
              Email: {services.availability.responseTime.toLowerCase()}.
              LinkedIn messages: typically 24–48 hours.
            </p>
            <div className="contact-socials">
              <a href={identity.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRightIcon />
              </a>
              <a href={identity.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRightIcon />
              </a>
            </div>
          </div>
        </div>
        <div className="contact-word-wrap" aria-hidden="true">
          <span className="chapter-word">ONWARDS↗</span>
        </div>
        <footer className="site-footer mono">
          <a href="/#home">PRAXIS NORTH / ZAHEER KHAN</a>
          <span>© {new Date().getFullYear()}</span>
          <a href="#home">
            BACK TO TOP <ArrowUpRightIcon />
          </a>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  useScrollMotion(root);
  return (
    <div ref={root}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Work />
        <About />
        <Experience />
        <Services />
        <Credentials />
        <Testimonials />
        <Contact />
      </main>
    </div>
  );
}
