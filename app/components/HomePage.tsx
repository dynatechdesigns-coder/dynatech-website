import Link from "next/link";
import type { Insight, SiteContent } from "@/lib/types";
import { img, telLink, whatsappLink } from "@/lib/image";
import { brandName, businessName } from "@/lib/site";
import { LogoMark, Wordmark } from "./Logo";
import Nav from "./Nav";
import PublicCvs from "./PublicCvs";
import { projectPath } from "@/lib/projects";
import HireMeContent from "./HireMeContent";
import TechnologyLogo from "./TechnologyLogo";
import InsightsContent, { InsightArticle } from "./InsightsContent";
import CybersecurityContent from "./CybersecurityContent";
import Gallery from "./Gallery";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import AdminLauncher from "./AdminLauncher";
import BusinessContact from "./BusinessContact";
import LegalLinks from "./LegalLinks";
import { ArrowRight, ArrowUpRight, GitHub, IconCamera, IconCode, IconLayout, IconPalette, IconShield, IconWrench, Instagram, LinkedIn, Mail, Phone, WhatsApp, XLogo } from "./Icons";

const MARQUEE = ["Software engineering", "AI security", "Application security", "Web applications", "UI/UX design", "Brand identity"];

function ExploreVisual({ index }: { index: number }) {
  return <div className="explore-visual" aria-hidden="true">
    <svg viewBox="0 0 320 126" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g stroke="currentColor" strokeOpacity=".12">{[32,64,96].map(y=><path key={y} d={`M0 ${y}H320`}/>)}{[40,80,120,160,200,240,280].map(x=><path key={x} d={`M${x} 0V126`}/>)}</g>
      {index === 0 && <g stroke="currentColor" strokeWidth="1.5">
        <rect x="48" y="19" width="224" height="88" rx="8" fill="#0a1425"/><path d="M48 39H272M115 39V107" opacity=".5"/>
        <circle cx="60" cy="29" r="2" fill="currentColor"/><circle cx="69" cy="29" r="2"/><circle cx="78" cy="29" r="2"/>
        <path d="M62 53H99M62 65H90M62 77H102M62 89H82" opacity=".6"/>
        <path className="visual-trace" d="M134 89L154 73 174 81 194 51 214 65 250 46" strokeWidth="2.5"/>
        <path d="M134 95H250" opacity=".35"/>
      </g>}
      {index === 1 && <g stroke="currentColor" strokeWidth="1.5"><circle cx="160" cy="63" r="49" opacity=".25" strokeDasharray="4 7" className="visual-orbit"/><path d="M160 25L190 36V61C190 80 177 92 160 101C143 92 130 80 130 61V36Z" fill="#112440"/><path d="M147 63L156 72L175 51" strokeWidth="3"/><path d="M130 47H87L72 33M190 47H233L248 33M130 79H87L72 94M190 79H233L248 94" opacity=".5"/>{[[72,33],[248,33],[72,94],[248,94]].map(([x,y])=><circle key={x+','+y} cx={x} cy={y} r="4" className="visual-node" fill="currentColor"/>)}</g>}
      {index === 2 && <g stroke="currentColor" strokeWidth="1.5"><rect x="91" y="16" width="138" height="91" rx="8" fill="#0e1c32"/><path d="M107 35H213M107 47H180M107 60H195" opacity=".5"/><circle cx="195" cy="78" r="16" fill="#17365d" className="visual-node"/><path d="M187 78L193 84L203 72" strokeWidth="2.5"/><path d="M183 91L180 111L195 102L210 111L207 91" opacity=".7"/><path d="M107 84H153M107 92H140" opacity=".6"/></g>}
      {index === 3 && <g stroke="currentColor" strokeWidth="1.5"><rect x="69" y="22" width="118" height="82" rx="7" fill="#10213b" transform="rotate(-6 128 63)"/><rect x="142" y="19" width="107" height="88" rx="7" fill="#0b1628"/><circle cx="220" cy="43" r="9" fill="#254e84"/><path d="M151 95L179 61L195 77L210 58L240 95Z" fill="#17365d"/><path d="M87 44H131M87 55H119M87 68H129" opacity=".7"/><path className="visual-trace" d="M80 111H246" strokeWidth="2"/></g>}
    </svg>
  </div>;
}

function SecurityMotion() {
  const lines = ["import security.pipeline", "validate(input, schema)", "review(trust_boundary)", "scan_dependencies()", "check_access_policy()", "evaluate(model_response)", "verify(output_integrity)", "return security_report"];
  return <div className="security-motion" aria-hidden="true"><div className="security-code-window"><div className="security-code-stream">{[...lines,...lines].map((line,i)=><div key={i}><span>{String(i%lines.length+1).padStart(2,"0")}</span> {line}</div>)}</div></div><svg className="security-network" viewBox="0 0 320 200" preserveAspectRatio="none"><g fill="none" stroke="#50e5e5" strokeWidth=".8"><path d="M130 180L177 95 226 135 286 48 312 152 226 135 270 195 130 180 226 135M177 95L286 48"/></g>{[[130,180],[177,95],[226,135],[286,48],[312,152],[270,195]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="3" fill="#70ffff" style={{animationDelay:i*.37+"s"}}/>)}</svg><div className="security-scan"/></div>;
}
export default function HomePage({ content, view = "home", article, portfolio }: { content: SiteContent; article?: Insight; portfolio?: React.ReactNode; view?: "hire-me" | "insights" | "home" | "projects" | "creative" | "services" | "about" | "contact" | "cybersecurity" }) {
  const { profile, projects, designs, photos, services } = content;
  const artwork = { projects: projects.find(p => p.images[0])?.images[0] || "/work/web/profitpocket-landing.webp", services: "/work/web/toylad-home.webp", about: profile.photo, creative: designs[0]?.image || "/work/design/tehila-concert.webp", contact: "", cybersecurity: "", ...Object.fromEntries(Object.entries(profile.sectionImages ?? {}).filter(([,v])=>Boolean(v))) } as Record<string,string>;
  const wa = whatsappLink(profile.phone, "Hi Daniel, I found you on Dynatech Labs and I'd like to talk about a project.");
  const year = new Date().getFullYear();
  const featured = profile.featuredProjectIds ? profile.featuredProjectIds.map(id=>projects.find(p=>p.id===id)).filter((p): p is (typeof projects)[number]=>Boolean(p)).slice(0,3) : [...projects].sort((a,b)=>Number(Boolean(b.images[0]))-Number(Boolean(a.images[0]))).slice(0,3);
  const technologies = profile.technologyLabels ?? ["React","Next.js","Node.js","Python","MongoDB","Figma","GitHub"];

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
            <div className="hero-copy">
              {profile.available && (
                <span className="hero-badge">
                  <span className="dot" /> {profile.availabilityText || "Available for freelance and contract work"}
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
                {profile.intro.replace(/\bDynatech Labs\b/gi, brandName)}
              </p>
              <div className="hero-actions">
                <Link className="btn btn-primary" href="/projects">
                  View My Work <ArrowRight />
                </Link>
                <Link className="btn btn-ghost" href="/hire-me">Hire Me</Link>
                <a className="hero-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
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
                  <span>Founder, Dynatech Labs</span>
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
                { href: "/cybersecurity", title: "Cybersecurity & AI security", text: "Threat modelling, application security, AI evaluation and embedded security research." },
              ].map((item, i) => <div className={"explore-reveal reveal"+(item.href==="/cybersecurity"?" explore-security":"")} key={item.href} style={{ transitionDelay: `${i * 65}ms` }}><a className="explore-card" href={item.href}><div className={"artwork-frame artwork-" + item.href.slice(1)}>{artwork[item.href.slice(1)] ? <img src={img(artwork[item.href.slice(1)], 1000)} alt="" loading="lazy" /> : <ExploreVisual index={item.href==="/cybersecurity"?1:i} />}{item.href==="/cybersecurity" && <SecurityMotion />}</div><span className="explore-index">0{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p><span className="explore-action">Explore <ArrowUpRight /></span></a></div>)}
            </div>
          </div>
        </section>
        {featured.length > 0 && <section className="section home-highlight" aria-label="Featured projects">
          <div className="container">
            <div className="section-head reveal"><div><span className="eyebrow">Selected work</span><h2 className="section-title">Built <span className="thin">to make a difference.</span></h2></div><Link className="btn btn-ghost" href="/projects">All projects <ArrowRight /></Link></div>
            <div className="featured-grid">{featured.map(p=><article className="featured-card reveal" key={p.id}>
              <a href={projectPath(p.id)} className="featured-media">{p.images[0]?<img src={img(p.images[0],900)} alt={p.title+" screenshot"} loading="lazy"/>:<div className="featured-fallback"><LogoMark size={58}/><span>{p.category}</span></div>}</a>
              <div className="featured-copy"><span className="eyebrow">{p.category}</span><h3>{p.title}</h3><p>{p.summary}</p><a className="explore-action" href={projectPath(p.id)}>View project <ArrowUpRight/></a></div>
            </article>)}</div>
          </div>
        </section>}
        {technologies.length>0 && <section className="section home-tools" aria-label="Tools and technologies"><div className="container reveal"><span className="eyebrow">My toolkit</span><h2 className="section-title">Tools &amp; <span className="thin">technologies</span></h2><div className="technology-grid">{technologies.map((t,i)=><span className="technology-tile" key={i}><TechnologyLogo name={t}/>{t}</span>)}</div></div></section>}
        <section className="section"><div className="container"><span className="eyebrow">Research &amp; insights</span><h2 className="section-title">Notes from the lab.</h2><p>Explore my original security research, software engineering and creative practice.</p><Link className="btn btn-ghost" href="/insights">Read insights <ArrowRight/></Link></div></section>
        <section className="section home-collaboration"><div className="container"><div className={"collaboration-panel reveal"+(artwork.contact?" has-art":"")}>
          {artwork.contact && <img className="collaboration-art" src={img(artwork.contact,1000)} alt="" loading="lazy"/>}
          <div className="collaboration-copy"><span className="eyebrow">Work with me</span><h2>{profile.collaborationTitle || "Let's build something great."}</h2><p>{profile.collaborationText || "Open to remote roles, freelance projects and global collaborations."}</p><div className="hero-actions"><a className="btn btn-primary" href="/contact">Let&apos;s talk <ArrowRight/></a><a className="btn btn-ghost" href={wa} target="_blank" rel="noopener noreferrer"><WhatsApp/> WhatsApp</a></div></div>
        </div></div></section>
        </>}
        {view === "insights" && (
          <section className="section insights-section">
            <div className="container">
              {article ? <InsightArticle article={article} /> : <InsightsContent articles={content.insights} />}
            </div>
          </section>
        )}
        {view === "cybersecurity" && <CybersecurityContent content={content} />}
        {view === "projects" && portfolio}
        {view === "hire-me" && <HireMeContent content={content} />}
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
              {services.map((s, i) => {
                const icons = [IconCode, IconShield, IconLayout, IconPalette, IconWrench, IconCamera] as const;
                const Icon = icons[i % icons.length];
                const quoteHref = `/contact?service=${encodeURIComponent(s.title)}`;
                return (
                <div className="service reveal" key={s.title}>
                  <div className="service-icon" aria-hidden="true"><Icon /></div>
                  <h3>{s.title}</h3>
                  <p className="service-desc">{s.text}</p>
                  <ul>
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  <div style={{ flex: 1 }} />
                  {s.pricing && (s.pricing.fromNGN || s.pricing.fromUSD) && (
                    <div className="service-pricing">
                      <div className="service-pricing-label">Starting from</div>
                      <div className="service-price-main">
                        {s.pricing.fromNGN ? (
                          <span className="service-price-ngn">
                            {new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(s.pricing.fromNGN)}
                            {s.pricing.unit ? <span className="service-price-unit"> {s.pricing.unit}</span> : null}
                          </span>
                        ) : null}
                        {s.pricing.fromUSD ? <span className="service-price-usd">{new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(s.pricing.fromUSD)}</span> : null}
                      </div>
                      {s.pricing.note && <p className="service-pricing-note">{s.pricing.note}</p>}
                    </div>
                  )}
                  {s.pricing && !s.pricing.fromNGN && !s.pricing.fromUSD && s.pricing.note && (
                    <p className="service-pricing-note">{s.pricing.note}</p>
                  )}
                  <Link className="btn btn-ghost service-cta" href={quoteHref}>Request a Quote <ArrowRight /></Link>
                </div>
                );
              })}
            </div>
            <div className="pricing-disclaimer reveal">
              <p>Final quotations depend on scope, complexity and deliverables. No payment is taken on this site; invoices reference the agreed quote. See <a href="/terms-and-conditions">Terms and Conditions</a> and <a href="/refund-policy">Refund Policy</a> for payment and refund details.</p>
            </div>
          </div>
        </section>

        </>}
        {view === "about" && <>
        {/* ---------------- ABOUT ---------------- */}
        <section className="section about-page" id="about">
          <div className="container">
            {/* 1. Founder intro — two-column only for this block */}
            <div className="about-intro-grid reveal">
              <div className={"about-photo about-portrait"+(profile.sectionImages?.about?" about-custom-art":"")}>
                <img src={img(artwork.about, 1000)} alt={`Portrait of ${profile.name}`} loading="lazy" />
                {!profile.sectionImages?.about && <div className="about-photo-caption">
                  <b>{brandName}</b>
                  Software · AI · Security
                </div>}
              </div>
              <div className="about-intro-copy">
                <span className="eyebrow">About the Founder</span>
                <h1 className="section-title">Meet Nathaniel Daniel</h1>
                <p className="about-role">{profile.role}</p>
                <div className="about-bio">
                  {profile.bio.map((para, i) => (
                    <p key={i}>{para.replace(/\bDynatech Labs\b/gi, brandName)}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. About Dynatech Labs — distinct from personal bio */}
            <section className="about-company reveal" aria-labelledby="about-dynatech-heading">
              <h2 id="about-dynatech-heading">About Dynatech Labs</h2>
              <p>
                {businessName} is a Nigerian sole proprietorship registered with the Corporate Affairs Commission (CAC), founded by {profile.name}. We build websites, web applications and admin dashboards, develop AI solutions, and provide cybersecurity services focused on application security. Our graphic design and digital services include brand identity, UI/UX design, and graphics for print and social media.
              </p>
            </section>

            {/* 3. Skills and expertise — grouped, priority to engineering/security */}
            <section className="about-block reveal" id="about-skills" aria-labelledby="skills-heading">
              <h2 id="skills-heading" className="about-section-heading">Skills and expertise</h2>
              <div className="skills-grid">
                <div className="skill-group">
                  <h3>Software Engineering</h3>
                  <div className="chips">
                    {["Web application development","Frontend & backend workflows","REST APIs","Debugging & testing","SQL","Python automation"].filter(s=>profile.skills.includes(s)).map(s=><span className="chip" key={s}>{s}</span>)}
                  </div>
                </div>
                <div className="skill-group">
                  <h3>AI &amp; Application Security</h3>
                  <div className="chips">
                    {["Secure coding","Application security","AI security (focus area)","Vulnerability assessment","SIEM & IDS fundamentals","Incident response"].filter(s=>profile.skills.includes(s)).map(s=><span className="chip" key={s}>{s}</span>)}
                  </div>
                </div>
                <div className="skill-group">
                  <h3>Creative Design</h3>
                  <div className="chips">
                    {["UI/UX design","Figma","Adobe Photoshop","Adobe Illustrator","Brand identity","Print & digital design"].filter(s=>profile.skills.includes(s)).map(s=><span className="chip" key={s}>{s}</span>)}
                  </div>
                </div>
                <div className="skill-group">
                  <h3>Development Tools &amp; Technologies</h3>
                  <div className="chips">
                    {["MongoDB","Cloudinary","Git / GitHub","Linux"].filter(s=>profile.skills.includes(s)).map(s=><span className="chip" key={s}>{s}</span>)}
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Professional CVs — full-width */}
            <section className="about-block about-cvs reveal" aria-labelledby="cvs-heading">
              <h2 id="cvs-heading" className="about-section-heading">Professional CVs</h2>
              <PublicCvs />
            </section>

            {/* 5. Certifications and education — two-column desktop */}
            <div className="about-credentials-grid">
              <section className="about-block about-panel reveal" aria-labelledby="certs-heading">
                <h2 id="certs-heading" className="about-section-heading">Certifications</h2>
                <ul className="cert-list cert-list--single">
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
              </section>
              <section className="about-block about-panel reveal" id="about-education" aria-labelledby="education-heading">
                <h2 id="education-heading" className="about-section-heading">Education</h2>
                <div className="cert">
                  <b>{profile.education.degree}</b>
                  <span>
                    {profile.education.school} · {profile.education.year}
                  </span>
                </div>
              </section>
            </div>

            <div className="about-panel reveal"><span className="eyebrow">Next steps</span><h3>Explore my work</h3><div className="hero-actions"><Link className="btn btn-ghost" href="/projects">Projects <ArrowUpRight/></Link><a className="btn btn-ghost" href="/cybersecurity">Cybersecurity <ArrowUpRight/></a></div></div>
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
                  Tell me about your website, web application, or application security project. I also welcome freelance contracts, agency collaborations, and employment enquiries.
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
          <div className="footer-directory"><div><b>Build. Secure. Design.</b><p>Software engineering, cybersecurity and visual creativity.</p></div><nav aria-label="Footer navigation">{[["Home","/"],["Projects","/projects"],["Cybersecurity","/cybersecurity"],["Services","/services"],["Creative","/creative"],["About","/about"],["Contact","/contact"],["Hire Me","/hire-me"],["Insights","/insights"],["Official links","/links"]].map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav><div><BusinessContact profile={profile} /><span>Working worldwide</span></div></div>
          <LegalLinks />
          <div className="footer-bottom">
            <span>
              © {year} Dynatech Labs · {profile.name} · <a href="/links">Official profile links</a>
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
