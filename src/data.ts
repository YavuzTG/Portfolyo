export const profile = {
  name: 'Yavuz Türker Gürleyük',
  title: 'Software Developer | Computer Engineering Student',
  location: 'Balıkesir, Türkiye',
  email: 'yavuzturker@icloud.com',
  github: 'https://github.com/YavuzTG',
  linkedin: 'https://www.linkedin.com/in/yavuzturkerg%C3%BCrleyuk/',
}

export const projects = [
  {
    id: 'pointtask', year: '2025', role: 'Full-Stack Developer',
    type: 'Müşteri projesi / Ekip projesi', client: 'ExpoTürk', event: 'HIMSS', title: 'PointTask',
    summaryTr: 'Etkinlik görevleri, QR etkileşimleri, puanlama ve liderlik tablosu sunan mobil etkinlik yönetimi uygulaması.',
    summaryEn: 'A mobile event management app offering tasks, QR interactions, points and a leaderboard.',
    problemTr: 'Etkinlik katılımcılarının görevleri tamamlamasını ve stant etkileşimlerini eğlenceli, ölçülebilir bir deneyime dönüştürmek.',
    problemEn: 'Turning event participant tasks and booth interactions into an engaging, measurable experience.',
    roleTr: 'Ekip ile mobil arayüz, Firebase entegrasyonu ve gerçek zamanlı veri akışlarının geliştirilmesinde görev aldım.',
    roleEn: 'Worked with the team on the mobile interface, Firebase integration and real-time data flows.',
    features: ['QR kod entegrasyonu', 'Görev yönetimi', 'Puan sistemi', 'Liderlik tablosu', 'Mobil kullanıcı arayüzü', 'Firebase entegrasyonu', 'Gerçek zamanlı veri yönetimi'],
    tech: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore', 'Provider'],
    platforms: ['iOS', 'Android', 'App Store', 'Google Play'],
    website: 'https://pointtask.org',
    appStore: 'https://apps.apple.com/app/pointtask/id6754256779',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.pointtask.app',
  },
  {
    id: 'beed', year: '2026', role: 'Developer / Researcher', type: 'Lisans bitirme tezi', title: 'BEED Mobil Pro',
    summaryTr: 'EEG sinyalleriyle epilepsi nöbeti tespiti için makine öğrenmesi ve derin öğrenme tabanlı akademik mobil-masaüstü prototipi.',
    summaryEn: 'An academic mobile and desktop prototype for epilepsy seizure detection using machine learning and deep learning on EEG signals.',
    problemTr: 'EEG sinyallerinden nöbet tespit modellerini farklı yöntemlerle araştırmak ve mobil ortamda kullanılabilir bir prototip sunmak.',
    problemEn: 'Researching seizure detection models with multiple approaches and presenting a usable mobile prototype.',
    roleTr: 'Veri işleme, model araştırması, uygulama geliştirme ve entegrasyon çalışmalarında görev aldım.',
    roleEn: 'Worked on data processing, model research, application development and integrations.',
    features: ['EEG sinyali işleme', 'Model karşılaştırması', 'Mobil uygulama', 'Masaüstü uygulaması', 'TensorFlow Lite çevrimdışı model', 'OCR entegrasyonu', 'API entegrasyonu'],
    tech: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn', 'Flutter', 'Dart', 'PyQt5', 'FastAPI', 'TensorFlow Lite', 'Google ML Kit', 'Firebase', 'GitHub Actions'],
    platforms: ['Android', 'Windows'],
    noteTr: 'Bu proje akademik bir araştırma ve yazılım prototipidir; klinik olarak onaylanmış bir tıbbi cihaz veya kesin tanı sistemi değildir.',
    noteEn: 'This project is an academic research and software prototype, not a clinically approved medical device or definitive diagnostic system.',
  },
  {
    id: 'voice', year: '2024', role: 'Frontend Developer', type: 'Ekip projesi', team: '4 kişi', title: 'AI Voice Assistant',
    summaryTr: 'Gemini API ve Piper TTS destekli masaüstü sesli asistanın Svelte, Electron ve Tailwind CSS ile geliştirilmiş arayüzü.',
    summaryEn: 'A desktop voice assistant interface built with Svelte, Electron and Tailwind CSS, backed by Gemini API and Piper TTS.',
    problemTr: 'Dört kişilik ekipte sesli etkileşimi destekleyen masaüstü deneyimi için erişilebilir ve tutarlı bir kullanıcı arayüzü geliştirmek.',
    problemEn: 'Building a consistent, accessible desktop interface for voice interactions in a four-person team.',
    roleTr: 'Dört kişilik ekipte frontend geliştirme ve kullanıcı arayüzü sorumluluklarını üstlendim.',
    roleEn: 'Owned frontend development and user interface responsibilities within a four-person team.',
    features: ['Sesli kullanıcı etkileşimi', 'Masaüstü arayüzü', 'Modern bileşen sistemi', 'Backend ile entegrasyon'],
    tech: ['Svelte', 'Electron', 'JavaScript', 'Tailwind CSS'],
    backendTech: ['Python', 'Gemini API', 'Piper TTS'],
    platforms: ['Windows', 'macOS', 'Linux'],
    frontendRepo: 'https://github.com/bytescreator/ai-frontend',
    backendRepo: 'https://github.com/bytescreator/ai-backend',
  },
] as const

export const skills = [
  ['Programlama dilleri', ['Python', 'Dart', 'JavaScript', 'PHP']],
  ['Mobil geliştirme', ['Flutter', 'Provider', 'TensorFlow Lite', 'Google ML Kit']],
  ['Web ve masaüstü', ['React', 'Svelte', 'Electron', 'Tailwind CSS', 'PyQt5']],
  ['Backend ve veri', ['Firebase', 'Cloud Firestore', 'FastAPI', 'phpMyAdmin']],
  ['Yapay zekâ ve ML', ['TensorFlow', 'Keras', 'Scikit-learn', 'CNN', 'LSTM', 'SVM', 'PCA']],
  ['Geliştirme araçları', ['Git', 'GitHub', 'GitHub Actions', 'VS Code', 'Android Studio']],
] as const

export const cvFiles = [
  ['Türkçe Modern', 'Yavuz_Gurleyuk_TR_Modern.pdf'],
  ['Türkçe ATS', 'Yavuz_Gurleyuk_TR_ATS.pdf'],
  ['English Modern', 'Yavuz_Gurleyuk_EN_Modern.pdf'],
  ['English ATS', 'Yavuz_Gurleyuk_EN_ATS.pdf'],
] as const
