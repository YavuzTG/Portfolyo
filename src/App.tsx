import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, Award, BriefcaseBusiness, Check, Copy, ExternalLink, Github,
  GraduationCap, Linkedin, Mail, Menu, Moon, Sun, Trophy, X,
} from 'lucide-react'
import { cvFiles, profile, projects, skills } from './data'

type Project = (typeof projects)[number]

function App() {
  const { t, i18n } = useTranslation()
  const reduceMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('portfolio-theme') as 'dark' | 'light') || 'dark')
  const [project, setProject] = useState<Project | null>(null)
  const [cvOpen, setCvOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const en = i18n.language === 'en'

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const changeLanguage = () => {
    const next = en ? 'tr' : 'en'
    i18n.changeLanguage(next)
    localStorage.setItem('portfolio-language', next)
    document.documentElement.lang = next
  }

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const reveal = {
    initial: reduceMotion ? {} : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
  }

  const navItems = [
    ['home', t('navHome')], ['about', t('navAbout')], ['projects', t('navProjects')],
    ['experience', t('navExperience')], ['education', t('navEducation')], ['contact', t('navContact')],
  ]

  return (
    <div className="app-shell">
      <header className="navbar">
        <button className="brand" onClick={() => scrollTo('home')} aria-label={t('navHome')}>
          <span className="brand-mark">Y</span>
          <span>Yavuz TG</span>
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {navItems.map(([id, label]) => (
            <button key={id} onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-button language" onClick={changeLanguage} aria-label="Change language">
            {en ? 'TR' : 'EN'}
          </button>
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Change theme">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="resume-button" onClick={() => setCvOpen(true)}>{t('resume')}</button>
          <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section">
          <motion.div className="hero-copy" {...reveal}>
            <div className="eyebrow"><span />{t('eyebrow')}</div>
            <h1>{t('hello')} <span>{t('name')}</span></h1>
            <h2>{t('headline')}</h2>
            <p className="hero-intro">{t('intro')}</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => scrollTo('projects')}>{t('explore')} <ArrowRight size={17} /></button>
              <button className="secondary-button" onClick={() => setCvOpen(true)}>{t('resume')}</button>
            </div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            </div>
          </motion.div>

          <motion.div className="portrait-card" {...reveal}>
            <div className="portrait-frame">
              <div className="portrait-placeholder" role="img" aria-label="Yavuz Türker Gürleyük">
                <span>YT</span>
              </div>
              <div className="portrait-status"><span /> Available for opportunities</div>
            </div>
          </motion.div>

          <motion.div className="achievement-grid" {...reveal}>
            <article className="achievement-card">
              <span className="achievement-icon"><BriefcaseBusiness size={20} /></span>
              <div><strong>{t('appStore')}</strong><p>{t('published')}</p></div>
            </article>
            <article className="achievement-card">
              <span className="achievement-icon"><Award size={20} /></span>
              <div><strong>%89,12</strong><p>{t('thesisAccuracy')}</p></div>
            </article>
            <article className="achievement-card">
              <span className="achievement-icon"><Trophy size={20} /></span>
              <div><strong>2020</strong><p>{t('vex')}</p></div>
            </article>
          </motion.div>
        </section>

        <motion.section id="about" className="section about-section" {...reveal}>
          <div className="section-heading"><span>01</span><h2>{t('aboutTitle')}</h2></div>
          <div className="about-grid">
            <p>
              {en
                ? 'Computer Engineering student focused on building practical, sustainable and user-centered software across mobile, web and artificial intelligence.'
                : 'Mobil, web ve yapay zekâ alanlarında kullanıcı odaklı, işlevsel ve sürdürülebilir yazılım çözümleri geliştirmeye odaklanan bir bilgisayar mühendisliği öğrencisiyim.'}
            </p>
            <div className="about-facts">
              <div><span>Konum / Location</span><strong>{profile.location}</strong></div>
              <div><span>E-posta / Email</span><strong>{profile.email}</strong></div>
              <div><span>İngilizce / English</span><strong>B1</strong></div>
            </div>
          </div>
        </motion.section>

        <motion.section id="projects" className="section" {...reveal}>
          <div className="section-heading"><span>02</span><h2>{t('projectsTitle')}</h2></div>
          <div className="project-grid">
            {projects.map((item, index) => (
              <article className={`project-card ${index === 0 ? 'featured' : ''}`} key={item.id}>
                <div className="project-visual">
                  <div className="device-mock">
                    <div className="device-screen">
                      <div className="screen-logo">{item.title.slice(0, 1)}</div>
                      <div className="screen-line wide" />
                      <div className="screen-line" />
                      <div className="screen-grid"><i /><i /><i /></div>
                    </div>
                  </div>
                  {index === 0 && <span className="featured-label">Featured</span>}
                </div>
                <div className="project-content">
                  <div className="project-meta"><span>{item.year}</span><span>{item.type}</span></div>
                  <h3>{item.title}</h3>
                  <p>{en ? item.summaryEn : item.summaryTr}</p>
                  <div className="tag-row">{item.tech.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <button className="text-button" onClick={() => setProject(item)}>{t('viewDetails')} <ArrowRight size={16} /></button>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section id="experience" className="section" {...reveal}>
          <div className="section-heading"><span>03</span><h2>{t('experienceTitle')}</h2></div>
          <article className="timeline-card">
            <div className="timeline-marker"><BriefcaseBusiness size={20} /></div>
            <div>
              <div className="timeline-head"><div><h3>Altıeylül Belediyesi</h3><p>{en ? 'Software Intern' : 'Yazılım Stajyeri'}</p></div><time>23 Haz – 21 Tem 2025<br />28 Tem – 22 Ağu 2025</time></div>
              <p>{en ? 'Worked on software processes and the registration system used for summer sports courses.' : 'Belediyenin yazılım süreçlerinde görev aldım ve yaz spor kursları için kullanılan kayıt sisteminin geliştirilmesi üzerine çalıştım.'}</p>
              <div className="tag-row"><span>PHP</span><span>phpMyAdmin</span></div>
            </div>
          </article>
        </motion.section>

        <motion.section id="education" className="section" {...reveal}>
          <div className="section-heading"><span>04</span><h2>{t('educationTitle')}</h2></div>
          <div className="education-grid">
            <article className="education-card current">
              <GraduationCap size={22} /><span className="status">{t('present')}</span>
              <h3>Balıkesir Üniversitesi</h3><p>{en ? 'Computer Engineering' : 'Bilgisayar Mühendisliği'} · Lisans</p><time>2022 — {t('present')}</time>
            </article>
            <article className="education-card">
              <GraduationCap size={22} /><span className="status graduated">{t('graduated')}</span>
              <h3>Anadolu Üniversitesi</h3><p>{en ? 'Web Design and Coding' : 'Web Tasarımı ve Kodlama'} · Önlisans</p><time>2022 — 2024</time>
            </article>
            <article className="education-card current">
              <GraduationCap size={22} /><span className="status">{t('present')}</span>
              <h3>Anadolu Üniversitesi</h3><p>{en ? 'Occupational Health and Safety' : 'İş Sağlığı ve Güvenliği'} · Önlisans</p><time>2024 — {t('present')}</time>
            </article>
          </div>
        </motion.section>

        <motion.section className="section" {...reveal}>
          <div className="section-heading"><span>05</span><h2>{t('skillsTitle')}</h2></div>
          <div className="skills-grid">
            {skills.map(([category, items]) => (
              <article className="skill-card" key={category}>
                <h3>{category}</h3>
                <div>{items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section className="section" {...reveal}>
          <div className="section-heading"><span>06</span><h2>{t('achievementsTitle')}</h2></div>
          <div className="award-grid">
            <article className="award-card featured-award"><Trophy size={28} /><div><h3>VEX Robotics VRC</h3><p>{t('vex')}</p></div><time>2020</time></article>
            <article className="award-card"><Award size={24} /><div><h3>CyberEge&apos;23</h3><p>{en ? 'Participation Certificate' : 'Katılım Sertifikası'}</p></div><time>31 May 2023</time></article>
          </div>
        </motion.section>

        <motion.section id="contact" className="section contact-section" {...reveal}>
          <div className="contact-copy"><span className="contact-kicker">NEXT PROJECT</span><h2>{t('contactTitle')}</h2><p>{t('contactText')}</p></div>
          <div className="contact-actions">
            <a className="primary-button" href={`mailto:${profile.email}`}><Mail size={17} /> E-posta / Email</a>
            <button className="secondary-button" onClick={copyEmail}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? t('copied') : t('copyEmail')}</button>
            <div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a></div>
          </div>
        </motion.section>
      </main>

      <footer><p>© {new Date().getFullYear()} {profile.name}</p><button onClick={() => scrollTo('home')}>Back to top ↑</button></footer>

      {project && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setProject(null)}>
          <motion.article className="modal" initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }} animate={{ opacity: 1, y: 0 }} role="dialog" aria-modal="true">
            <button className="modal-close" onClick={() => setProject(null)} aria-label={t('close')}><X size={20} /></button>
            <div className="modal-head"><div><span>{project.year} · {project.type}</span><h2>{project.title}</h2></div></div>
            <div className="project-image-placeholder"><div className="device-mock large"><div className="device-screen"><div className="screen-logo">{project.title.slice(0, 1)}</div></div></div><p>{en ? 'Project imagery pending' : 'Proje görselleri bekleniyor'}</p></div>
            <div className="modal-grid">
              <div><h3>{t('summary')}</h3><p>{en ? project.summaryEn : project.summaryTr}</p></div>
              <div><h3>{t('problem')}</h3><p>{en ? project.problemEn : project.problemTr}</p></div>
              <div><h3>{t('role')}</h3><p>{en ? project.roleEn : project.roleTr}</p></div>
            </div>
            <div className="modal-section"><h3>{t('features')}</h3><div className="feature-list">{project.features.map((feature) => <span key={feature}><Check size={14} />{feature}</span>)}</div></div>
            <div className="modal-section"><h3>{t('tech')}</h3><div className="tag-row">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
            <div className="modal-section"><h3>{t('platforms')}</h3><div className="tag-row">{project.platforms.map((platform) => <span key={platform}>{platform}</span>)}</div></div>
            {'noteTr' in project && <p className="project-note">{en ? project.noteEn : project.noteTr}</p>}
            <div className="modal-links">
              {'website' in project && <a href={project.website} target="_blank" rel="noreferrer">Website <ExternalLink size={15} /></a>}
              {'appStore' in project && <a href={project.appStore} target="_blank" rel="noreferrer">App Store <ExternalLink size={15} /></a>}
              {'googlePlay' in project && <a href={project.googlePlay} target="_blank" rel="noreferrer">Google Play <ExternalLink size={15} /></a>}
              {'frontendRepo' in project && <a href={project.frontendRepo} target="_blank" rel="noreferrer">Frontend Repo <ExternalLink size={15} /></a>}
              {'backendRepo' in project && <a href={project.backendRepo} target="_blank" rel="noreferrer">Backend Repo <ExternalLink size={15} /></a>}
            </div>
          </motion.article>
        </div>
      )}

      {cvOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setCvOpen(false)}>
          <motion.article className="cv-modal" initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} role="dialog" aria-modal="true">
            <button className="modal-close" onClick={() => setCvOpen(false)} aria-label={t('close')}><X size={20} /></button>
            <h2>{t('cvTitle')}</h2>
            <div className="cv-grid">
              {cvFiles.map(([, file]) => {
                const label = file.includes('_TR_')
                  ? `Türkçe ${file.includes('_ATS') ? 'ATS' : 'Modern'}`
                  : `English ${file.includes('_ATS') ? 'ATS' : 'Modern'}`
                return (
                  <a key={file} href={`/cv/${file}`} download={file}>
                    <span>{en && file.includes('_TR_') ? `Turkish ${file.includes('_ATS') ? 'ATS' : 'Modern'}` : en ? `English ${file.includes('_ATS') ? 'ATS' : 'Modern'}` : label}</span>
                    <small>{file}</small>
                  </a>
                )
              })}
            </div>
          </motion.article>
        </div>
      )}
    </div>
  )
}

export default App
