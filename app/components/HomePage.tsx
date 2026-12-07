import type { SiteContent } from "@/lib/types";
import { img, telLink, whatsappLink } from "@/lib/image";
import { LogoMark, Wordmark } from "./Logo";
import Nav from "./Nav";
import Gallery from "./Gallery";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import AdminLauncher from "./AdminLauncher";
import { ArrowRight, ArrowUpRight, GitHub, Instagram, LinkedIn, Mail, Phone, WhatsApp, XLogo } from "./Icons";

const MARQUEE = ["Software engineering", "AI security", "Application security", "Web applications", "UI/UX design", "Brand identity"];

function hostOf(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

export default function HomePage({ content, view = "home" }: { content: SiteContent; view?: "home" | "projects" | "creative" | "services" | "about" | "contact" }) {
  const { profile, projects, designs, photos, services } = content;
  const wa = whatsappLink(profile.phone, "Hi Daniel, I found you on Dynatech Labs and I'd like to talk about a project.");
  const year = new Date().getFullYear();

  const socials = [
    profile.socials.x && { href: profile.socials.x, label: "X (Twitter)", icon: <XLogo /> },
    profile.socials.linkedin && { href: profile.socials.linkedin, label: "LinkedIn", icon: <LinkedIn /> },
    profile.socials.github && { href: profile.socials.github, label: "GitHub", icon: <GitHub /> },
    profile.socials.instagram && { href: profile.socials.instagram, label: "Instagram", icon: <Instagram /> },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];


  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <Reveal />

      <main id="main" className={view === "home" ? "home-main" : "inner-page"} style={view === "home" ? undefined : { paddingTop: 100 }}>
        {view === "home" && <>
        {/* ---------------- HERO ---------------- */}
        <section className="hero" id="top">
          <div className="hero-grid" />
          <div className="hero-glow" />
          <div className="container hero-inner">
            <div>
              {profile.available && (
                <span className="hero-badge">
                  <span className="dot" /> Available for new projects · {profile.location}
                </span>
              )}
              <h1>
                {splitHeadline(profile.headline).map((line, i) => (
                  <span key={i} className={i === 1 ? "accent" : undefined} style={{ display: "block" }}>
                    {line}
                  </span>
                ))}
              </h1>
              <p className="hero-intro">
                {profile.intro}
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="/projects">
                  Explore my work <ArrowRight />
                </a>
                <a className="btn btn-ghost" href={wa} target="_blank" rel="noopener noreferrer">
                  <WhatsApp /> WhatsApp me
                </a>
              </div>
              {profile.stats.length > 0 && (
                <div className="hero-stats">
                  {profile.stats.map((s) => (
                    <div key={s.label}>
                      <div className="stat-value">{s.value}</div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="hero-visual">
              <div className="portrait">
                <img src={img(profile.photo, 800)} alt={`Portrait of ${profile.name}`} fetchPriority="high" />
                <div className="portrait-caption">
                  <b>{profile.name}</b>
                  <span>Founder, DynaTech Labs</span>
                </div>
              </div>
              <div className="hero-mark">
                <LogoMark size={52} />
              </div>
              <div className="hero-chip">
                <b>Build → Secure</b>
                <span>Software · AI · Security</span>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((m, i) => (
              <span className="marquee-item" key={i}>
                {m}
              </span>
            ))}
          </div>
        </div>

        <section className="section" aria-label="Explore the website">
          <div className="container">
            <div className="section-head reveal"><div><span className="eyebrow">Explore</span><h2 className="section-title">Work &amp; <span className="thin">expertise</span></h2></div></div>
            <div className="explore-grid">
              {[
                { href: "/projects", title: "Software projects", text: "Security-focused applications, AI tools and client websites." },
                { href: "/services", title: "Services", text: "Software development, security-aware engineering and design." },
                { href: "/about", title: "About & credentials", text: "Professional background, technical skills and certifications." },
                { href: "/creative", title: "Creative portfolio", text: "Graphic design, visual identity and photography." },
              ].map((item, i) => <div className="explore-reveal reveal" key={item.href} style={{ transitionDelay: `${i * 65}ms` }}><a className="explore-card" href={item.href}><span className="explore-index">0{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p><span className="explore-action">Explore <ArrowUpRight /></span></a></div>)}
            </div>
          </div>
        </section>
        </>}
        {view === "projects" && <>
        {/* ---------------- WEB WORK ---------------- */}
        <section className="section" id="work">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow">Selected work</span>
                <h2 className="section-title">
                  Software <span className="thin">projects</span>
                </h2>
              </div>
              <p className="section-lead">
                Independent software projects, security-focused development and responsive client websites.
              </p>
            </div>

            <div className="projects">
              {projects.map((p, i) => (
                <article className="project reveal" key={p.id}>
                  <div className="project-media">
                    <a className="browser" href={p.url} target="_blank" rel="noopener noreferrer" style={{ display: "block" }}>
                      <div className="browser-bar">
                        <i />
                        <i />
                        <i />
                        <span className="browser-url">{hostOf(p.url)}</span>
                      </div>
                      {p.images[0] ? <img src={img(p.images[0], 1400)} alt={`${p.title} — project screenshot`} loading="lazy" /> : <div style={{ minHeight: 220, display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}><div><LogoMark size={64} /><h3>{p.title}</h3><p>{p.category}</p></div></div>}
                    </a>
                    {p.images.length > 1 && (
                      <Gallery
                        layout="thumbs"
                        items={p.images.slice(1).map((src, k) => ({
                          src: img(src, 500),
                          full: img(src, 1800),
                          title: `${p.title} — screen ${k + 2}`,
                        }))}
                      />
                    )}
                  </div>
                  <div>
                    <span className="project-index">{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                    <h3>{p.title}</h3>
                    <div className="project-category">{p.category}</div>
                    <p className="project-summary">{p.summary}</p>
                    {p.features.length > 0 && (
                      <ul className="feature-list">
                        {p.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    )}
                    {p.stack.length > 0 && (
                      <div className="chips">
                        {p.stack.map((s) => (
                          <span className="chip" key={s}>
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                    <a className="btn btn-ghost project-link" href={p.url} target="_blank" rel="noopener noreferrer">
                      {hostOf(p.url) === "github.com" ? "View repository" : "Visit live site"} <ArrowUpRight />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        </>}
        {view === "creative" && <>
        {/* ---------------- DESIGN ---------------- */}
        <section className="section section-alt" id="design">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow">Graphic design</span>
                <h2 className="section-title">
                  Design <span className="thin">work</span>
                </h2>
              </div>
              <p className="section-lead">
                Event flyers, posters, billboards and social media designs for churches, ministries and organisations.
              </p>
            </div>
            <div className="reveal">
              <Gallery
                layout="masonry"
                items={designs.map((d) => ({
                  src: img(d.image, 700),
                  full: img(d.image, 1800),
                  title: d.title,
                  subtitle: [d.category, d.client].filter(Boolean).join(" · "),
                }))}
              />
            </div>
          </div>
        </section>

        {/* ---------------- PHOTOGRAPHY ---------------- */}
        {photos.length > 0 && (
          <section className="section" id="photography">
            <div className="container">
              <div className="section-head reveal">
                <div>
                  <span className="eyebrow">Media</span>
                  <h2 className="section-title">
                    Photo<span className="thin">graphy</span>
                  </h2>
                </div>
                <p className="section-lead">
                  A growing passion. Events, culture and portraits, shot and edited by me.
                </p>
              </div>
              <div className="reveal">
                <Gallery
                  layout="photo"
                  items={photos.map((p) => ({ src: img(p.image, 900), full: img(p.image, 2000), title: p.title }))}
                />
              </div>
            </div>
          </section>
        )}

        </>}
        {view === "services" && <>
        {/* ---------------- SERVICES ---------------- */}
        <section className="section section-alt" id="services">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow">What I do</span>
                <h2 className="section-title">
                  Services
                </h2>
              </div>
              <p className="section-lead">Software development, security-aware engineering and creative design for real-world needs.</p>
            </div>
            <div className="services">
              {services.map((s, i) => (
                <div className="service reveal" key={s.title}>
                  <div className="service-num">{String(i + 1).padStart(2, "0")}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul>
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        </>}
        {view === "about" && <>
        {/* ---------------- ABOUT ---------------- */}
        <section className="section" id="about">
          <div className="container about">
            <div className="about-photo about-brand reveal" aria-hidden="true">
              <div className="hero-grid" />
              <LogoMark size={190} />
              <div className="about-photo-caption">
                <b>DYNATECH LABS</b>
                Software · AI · Security
              </div>
            </div>
            <div className="reveal">
              <span className="eyebrow">About me</span>
              <h2 className="section-title" style={{ marginBottom: 28 }}>
                Meet Nathaniel Daniel
              </h2>
              <div className="about-bio">
                {profile.bio.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="about-block">
                <h4>Skills</h4>
                <div className="chips" style={{ marginTop: 0 }}>
                  {profile.skills.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="about-block">
                <h4 id="certifications" style={{ scrollMarginTop: 110 }}>Certifications</h4>
                <ul className="cert-list">
                  {profile.certifications.map((c) => (
                    <li className="cert" key={c.title}>
                      <b>{c.title}</b>
                      <span>
                        {c.issuer}
                        {c.year ? ` · ${c.year}` : ""}
                        {c.title === "Google Cybersecurity Professional Certificate" && <> · <a href="https://www.credly.com/badges/df90510f-faf5-47bc-bebb-0ed3b15ac007" target="_blank" rel="noopener noreferrer">Verify credential</a></>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="about-block">
                <h4>Education</h4>
                <div className="cert">
                  <b>{profile.education.degree}</b>
                  <span>
                    {profile.education.school} · {profile.education.year}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        </>}
        {view === "contact" && <>
        {/* ---------------- CONTACT ---------------- */}
        <section className="section" id="contact" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="contact-card reveal">
              <div>
                <span className="eyebrow">Contact</span>
                <h2>
                  Let&apos;s build <span>something.</span>
                </h2>
                <p className="contact-lead">
                  Looking for a software developer, a web application or a creative partner? I welcome project enquiries, career opportunities and collaboration. WhatsApp is the fastest way to reach me.
                </p>
                <div className="contact-methods">
                  <a className="contact-method" href={wa} target="_blank" rel="noopener noreferrer">
                    <span className="icon">
                      <WhatsApp />
                    </span>
                    <span>
                      <small>WhatsApp</small>
                      <b>Chat with me now</b>
                    </span>
                  </a>
                  <a className="contact-method" href={`mailto:${profile.email}`}>
                    <span className="icon">
                      <Mail />
                    </span>
                    <span>
                      <small>Email</small>
                      <b>{profile.email}</b>
                    </span>
                  </a>
                  <a className="contact-method" href={telLink(profile.phone)}>
                    <span className="icon">
                      <Phone />
                    </span>
                    <span>
                      <small>Call</small>
                      <b>{formatPhone(profile.phone)}</b>
                    </span>
                  </a>
                </div>
              </div>
              <ContactForm whatsapp={wa} />
            </div>
          </div>
        </section>
        </>}
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <Wordmark size={34} showName />
            <div className="socials">
              {socials.map((s) => (
                <a className="social" key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {year} DynaTech Labs · {profile.name} · <a href="/links">Official profile links</a>
            </span>
            <span>
              Designed &amp; built in {profile.location} · <AdminLauncher />
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}

/** "Design that speaks. Websites that work." → two lines, the second gets the accent colour. */
function splitHeadline(h: string): string[] {
  const parts = h.split(/(?<=\.)\s+/).filter(Boolean);
  return parts.length >= 2 ? [parts[0], parts.slice(1).join(" ")] : [h];
}

function formatPhone(p: string): string {
  const d = p.replace(/\D/g, "");
  return d.length === 11 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : p;
}
