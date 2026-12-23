import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  tr: { translation: {
    navHome: 'Ana Sayfa', navAbout: 'Hakkımda', navProjects: 'Projeler', navExperience: 'Deneyim', navEducation: 'Eğitim', navContact: 'İletişim',
    eyebrow: 'SOFTWARE DEVELOPMENT & COMPUTER ENGINEERING', hello: 'Merhaba, ben', name: 'Yavuz Türker Gürleyük.',
    headline: 'Fikirleri dijital ürünlere dönüştürüyorum.',
    intro: 'Bilgisayar mühendisliği eğitimime devam ederken mobil uygulamalar, web teknolojileri ve yapay zekâ alanlarında projeler geliştiriyorum.',
    explore: 'Projeleri Keşfet', resume: 'Özgeçmişi İndir', viewDetails: 'Detayları İncele', close: 'Kapat',
    achievements: 'Öne çıkanlar', appStore: 'App Store & Google Play', published: 'Yayınlanmış mobil uygulama',
    thesisAccuracy: 'Bitirme tezi test doğruluğu', vex: 'VEX Robotics Türkiye Şampiyonluğu',
    aboutTitle: 'Hakkımda', projectsTitle: 'Seçili projeler', experienceTitle: 'Deneyim', educationTitle: 'Eğitim',
    skillsTitle: 'Teknik yetenekler', achievementsTitle: 'Başarılar ve sertifikalar', contactTitle: 'Birlikte bir şeyler geliştirelim.',
    contactText: 'Yazılım geliştirme alanındaki iş fırsatları, yeni projeler ve iş birlikleri için benimle iletişime geçebilirsiniz.',
    copyEmail: 'E-postayı kopyala', copied: 'E-posta kopyalandı', role: 'Rol', type: 'Tür',
    summary: 'Özet', problem: 'Çözülen problem', features: 'Geliştirilen özellikler', tech: 'Teknik altyapı',
    platforms: 'Platformlar', result: 'Sonuç', links: 'Bağlantılar',
    missingCv: 'CV dosyaları henüz eklenmemiş', missingCvText: 'Aşağıdaki dosyalar public/cv klasöründe bekleniyor:',
    cvTitle: 'Özgeçmiş seçin', present: 'Devam ediyor', graduated: 'Mezun',
  } },
  en: { translation: {
    navHome: 'Home', navAbout: 'About', navProjects: 'Projects', navExperience: 'Experience', navEducation: 'Education', navContact: 'Contact',
    eyebrow: 'SOFTWARE DEVELOPMENT & COMPUTER ENGINEERING', hello: 'Hello, I’m', name: 'Yavuz Türker Gürleyük.',
    headline: 'Turning ideas into digital products.',
    intro: 'While continuing my computer engineering studies, I build projects in mobile applications, web technologies and artificial intelligence.',
    explore: 'Explore Projects', resume: 'Download Resume', viewDetails: 'View Details', close: 'Close',
    achievements: 'Highlights', appStore: 'App Store & Google Play', published: 'Published mobile application',
    thesisAccuracy: 'Thesis model test accuracy', vex: 'VEX Robotics Turkey Championship',
    aboutTitle: 'About', projectsTitle: 'Selected projects', experienceTitle: 'Experience', educationTitle: 'Education',
    skillsTitle: 'Technical skills', achievementsTitle: 'Achievements and certificates', contactTitle: 'Let’s build something together.',
    contactText: 'For software engineering opportunities, new projects and collaborations, feel free to contact me.',
    copyEmail: 'Copy email', copied: 'Email copied', role: 'Role', type: 'Type',
    summary: 'Summary', problem: 'Problem solved', features: 'Key features', tech: 'Technical stack',
    platforms: 'Platforms', result: 'Results', links: 'Links',
    missingCv: 'CV files have not been added yet', missingCvText: 'The following files are expected in the public/cv folder:',
    cvTitle: 'Choose a resume', present: 'Present', graduated: 'Graduated',
  } },
}

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem('portfolio-language') || 'tr',
  fallbackLng: 'tr',
  interpolation: { escapeValue: false },
})

export default i18n
