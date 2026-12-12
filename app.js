/* ==========================================================================
   KONSEPT A — INTERACTIVE CHOREOGRAPHY, i18n, GSAP SCROLL STORY & MICRO-UX
   ========================================================================== */
(function () {
  'use strict';

  const DICT = {
    TR: {
      title: 'Mert Hasan Yılmaz — Yazılım Geliştirici',
      navAbout: 'hakkımda', navSkills: 'yetenekler', navExp: 'deneyim', navEdu: 'eğitim', navContact: 'iletişim',
      available: 'Müsait', portfolio: 'PORTFÖY / CV', role: 'Yazılım Geliştirici', phrase: 'hızlı öğrenen, problem çözen',
      city: 'İstanbul', statusCode: 'Müsait', cityDash: '— İstanbul', loc: 'İstanbul, Türkiye',
      hAbout: 'HAKKIMDA',
      aboutText: 'Güçlü problem çözme ve hızlı öğrenme yeteneklerine sahip, gelişime açık bir yazılım geliştiricisiyim. Sürdürülebilir ve verimli çözümler üretmeye odaklanır, yeni teknolojileri yakından takip ederim. Kullanıcı odaklı yazılımlar geliştirmeye ve hem bireysel hem ekip projelerinde değer katmaya hevesliyim.',
      tag1: 'Problem Çözme', tag2: 'Sürekli Öğrenme', tag3: 'Kullanıcı Odaklı Geliştirme',
      hExp: 'DENEYİM',
      okTitle: 'Stajyer', okDate: 'Eyl 2026 — Kas 2026',
      ok1: 'Görüntü ve videodan Türk plakalarını okuyan bir plaka tanıma sistemi geliştirdim (Python).',
      ok2: 'Plakaları YOLOv9 ile tespit edip OCR ile okuyan, GPU olmadan CPU’da çalışan bir işlem hattı kurdum; Türk plaka formatı kurallarıyla OCR hatalarını (O↔0, B↔8) düzelten bir modül yazdım.',
      ok3: 'Araçları video kareleri boyunca takip edip okumaları oylamayla birleştirdim; sentetik plakalarla yapılan testlerde zor koşullardaki doğruluk %78,5’ten %97,5’e çıktı.',
      ok4: 'Sonuçları göstermek için Streamlit ile bir web arayüzü geliştirdim.',
      cvTag: 'Bilgisayarlı Görü',
      spTitle: 'Yazılım Stajyeri', spDate: 'Haz 2026 — Tem 2026',
      sp1: 'React ve Tailwind CSS ile şirketlerin staj ilanlarını ekleyip düzenleyip silebildiği "CodeCampus Staj Modülü" yönetim panelini geliştirdim.',
      sp2: 'Zorunlu alanlar, kontenjan ve 0–100 ATS uyum eşiği için form doğrulaması ile silme işlemlerine onay diyaloğu ekledim.',
      sp3: 'Verileri ayrı bir servis katmanıyla LocalStorage üzerinde yönettim; son başvuru tarihine göre "kaç gün kaldı" etiketleri ve ilan istatistikleri ekledim.',
      projLink: 'CodeCampus · GitHub',
      e1Title: 'Yazılım Geliştirme Stajyeri', e1Date: 'Eki 2025 — Ara 2025',
      e1b1: 'Sentia Bilişim ekosistemi içinde C# kullanarak kapsamlı bir "Mağaza & Depo Stok Kontrol Sistemi" geliştirdim ve otomatize ettim.',
      e1b2: 'SQL tabanlı veri işlemleri ve nesne yönelimli programlama (OOP) tasarım desenleriyle stok yönetimi süreçlerini iyileştirdim.',
      e1b3: 'Uzaktan çalışan bir ekipte yazılım geliştirme ve otomasyon süreçlerine katkıda bulunarak sistem verimliliğini artırdım.',
      e2Title: 'Satış Danışmanı', e2Date: 'Tem 2024 — Kas 2024',
      e2b1: 'Müşteri ihtiyaçlarını analiz ederek onları en uygun ürünlere yönlendirdim.',
      e2b2: 'Etkili iletişim ve ikna becerileriyle satış hedeflerine katkı sağladım.',
      e2b3: 'Hızlı tempolu bir ekip ortamında aktif rol alarak verimli iş akışlarına katkıda bulundum.',
      t2_0: 'İletişim', t2_1: 'Müşteri Analizi', t2_2: 'Satış', t2_3: 'Takım Çalışması',
      whatIDid: 'NE YAPTIM', usedTech: 'KULLANDIKLARIM', tagRemote: 'Uzaktan', tagOnsite: 'Yerinde',
      hEdu: 'EĞİTİM', uni: 'İstanbul Aydın Üniversitesi', uniDate: 'Eyl 2022 — Devam ediyor', uniProg: 'Yazılım Geliştirme (İngilizce)',
      hs: 'Özel Bahçelievler Boğaziçi Anadolu Lisesi', hsProg: 'Lise Diploması', gpa: 'Not Ort. 90 / 100',
      hSkills: 'YETENEKLER', sLang: '// DİLLER', sTools: '// KAVRAMLAR & ARAÇLAR', webDesign: 'Web Tasarımı', swDev: 'Yazılım Geliştirme', automation: 'Otomasyon',
      hLangs: 'DİLLER', tr: 'Türkçe', native: 'Ana Dil', en: 'İngilizce', upper: 'Orta-İleri',
      hCert: 'SERTİFİKALAR', cert: "Geçmişten Geleceğe: İstanbul'da Sürdürülebilirlik", certDate: 'Mayıs 2024',
      hInt: 'İLGİ ALANLARI', i1: 'Kodlama', i2: 'Oyun Geliştirme', i3: 'Web Uygulama Projeleri', i4: 'Video Düzenleme', i5: 'Teknoloji Blogu', i6: 'Futbol',
      hRef: 'REFERANSLAR', ref: 'Talep üzerine sunulur.',
      hContact: 'İLETİŞİM', cta1: 'Hadi bir şeyler', cta2: 'inşa edelim.',
      ctaText: 'Staj, junior pozisyon ve freelance işlere açığım — İstanbul merkezli, uzaktan çalışabilirim.',
      email: 'E-posta', cMailL: 'E-POSTA', cMailA: 'Mesaj gönder', cLiA: 'Bağlantı kur', cGhA: 'Kodlarıma göz at', cCvV: 'PDF · 1 sayfa',
      ariaNav: 'Ana menü', ariaLang: 'Dil', ariaCode: 'Profil kodu',
      cvLabel: 'CV İndir', cvUrl: 'cv/Mert_Hasan_Yilmaz_CV_TR.pdf', cvName: 'Mert_Hasan_Yilmaz_CV_TR.pdf',
      scrollHint: 'KAYDIR VE KEŞFET',
      codeBuild: 'derleniyor … 0 hata, 0 uyarı', codeOk: 'Hazır, iş teklifine açık'
    },
    EN: {
      title: 'Mert Hasan Yılmaz — Software Developer',
      navAbout: 'about', navSkills: 'skills', navExp: 'experience', navEdu: 'education', navContact: 'contact',
      available: 'Available', portfolio: 'PORTFOLIO / CV', role: 'Software Developer', phrase: 'fast learner, problem solver',
      city: 'Istanbul', statusCode: 'Available', cityDash: '— Istanbul', loc: 'Istanbul, Türkiye',
      hAbout: 'ABOUT',
      aboutText: 'Aspiring software developer with strong problem-solving and fast-learning abilities. I focus on producing sustainable, efficient solutions and keep up closely with new technologies. Motivated to build user-centric software and create value in both individual and team projects.',
      tag1: 'Problem Solving', tag2: 'Continuous Learning', tag3: 'User-centric Development',
      hExp: 'EXPERIENCE',
      okTitle: 'Intern', okDate: 'Sep 2026 — Nov 2026',
      ok1: 'Developed a license plate recognition system for Turkish plates from images and video (Python).',
      ok2: 'Built a pipeline that detects plates with YOLOv9 and reads them with OCR on CPU without a GPU, plus a module that fixes OCR errors (e.g. O↔0, B↔8) using Turkish plate format rules.',
      ok3: 'Tracked vehicles across video frames and combined readings by voting into one reliable result per vehicle; on synthetic plates, accuracy under hard conditions rose from 78.5% to 97.5%.',
      ok4: 'Built a Streamlit web interface to demo the results.',
      cvTag: 'Computer Vision',
      spTitle: 'Software Intern', spDate: 'Jun 2026 — Jul 2026',
      sp1: 'Built "CodeCampus Internship Module", a React + Tailwind CSS admin panel where companies create, edit and delete internship listings.',
      sp2: 'Added form validation for required fields, quota and a 0–100 ATS match threshold, plus a confirmation dialog for deletions.',
      sp3: 'Managed data in LocalStorage through a dedicated service layer and added "days left" deadline badges and listing statistics.',
      projLink: 'CodeCampus · GitHub',
      e1Title: 'Software Development Intern', e1Date: 'Oct 2025 — Dec 2025',
      e1b1: 'Developed and automated a comprehensive "Store & Warehouse Stock Control System" using C# within the Sentia Bilişim ecosystem.',
      e1b2: 'Optimized inventory management processes through SQL-based data operations and object-oriented (OOP) design patterns.',
      e1b3: 'Contributed to software development and automation workflows, improving system efficiency in a remote team setting.',
      e2Title: 'Sales Consultant', e2Date: 'Jul 2024 — Nov 2024',
      e2b1: 'Analyzed customer needs and guided them to the most suitable products.',
      e2b2: 'Supported sales targets through effective communication and persuasion.',
      e2b3: 'Contributed to efficient workflows by taking an active role in a fast-paced team environment.',
      t2_0: 'Communication', t2_1: 'Customer Analysis', t2_2: 'Sales', t2_3: 'Teamwork',
      whatIDid: 'WHAT I DID', usedTech: 'TOOLS & SKILLS', tagRemote: 'Remote', tagOnsite: 'On-site',
      hEdu: 'EDUCATION', uni: 'Istanbul Aydın University', uniDate: 'Sep 2022 — Present', uniProg: 'Software Development (English)',
      hs: 'Özel Bahçelievler Boğaziçi Anatolian High School', hsProg: 'High School Diploma', gpa: 'GPA 90 / 100',
      hSkills: 'SKILLS', sLang: '// LANGUAGES', sTools: '// CONCEPTS & TOOLS', webDesign: 'Web Design', swDev: 'Software Development', automation: 'Automation',
      hLangs: 'LANGUAGES', tr: 'Turkish', native: 'Native', en: 'English', upper: 'Upper-Intermediate',
      hCert: 'CERTIFICATES', cert: 'From Past to Future: Sustainability in Istanbul', certDate: 'May 2024',
      hInt: 'INTERESTS', i1: 'Coding', i2: 'Game Development', i3: 'Web App Projects', i4: 'Video Editing', i5: 'Tech Blogging', i6: 'Football',
      hRef: 'REFERENCES', ref: 'Available upon request.',
      hContact: 'CONTACT', cta1: "Let's build", cta2: 'something.',
      ctaText: 'Open to internships, junior roles and freelance work — based in Istanbul, available remotely.',
      email: 'Email', cMailL: 'EMAIL', cMailA: 'Send a message', cLiA: 'Connect', cGhA: 'See my code', cCvV: 'PDF · 1 page',
      ariaNav: 'Primary', ariaLang: 'Language', ariaCode: 'Profile code',
      cvLabel: 'Download CV', cvUrl: 'cv/Mert_Hasan_Yilmaz_CV_EN.pdf', cvName: 'Mert_Hasan_Yilmaz_CV_EN.pdf',
      scrollHint: 'SCROLL TO EXPLORE',
      codeBuild: 'building … 0 errors, 0 warnings', codeOk: 'Ready, open to offers'
    }
  };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // =========================================================================
  // 1. i18n (TR / EN)
  // =========================================================================
  let currentLang = 'TR';
  try {
    const saved = window.localStorage.getItem('mhy-a-lang');
    if (saved === 'EN' || saved === 'TR') currentLang = saved;
  } catch (e) {}

  function applyLang(lang) {
    currentLang = lang;
    const t = DICT[lang];
    document.documentElement.lang = lang === 'EN' ? 'en' : 'tr';
    document.title = t.title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (t[key] !== undefined) el.setAttribute('aria-label', t[key]);
    });

    document.querySelectorAll('[data-cv-link]').forEach((el) => {
      el.setAttribute('href', t.cvUrl);
      el.setAttribute('download', t.cvName);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const on = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    try { window.localStorage.setItem('mhy-a-lang', lang); } catch (e) {}
    if (window.ScrollTrigger) {
      requestAnimationFrame(() => window.ScrollTrigger.refresh());
    }
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-lang');
      if (next && next !== currentLang) applyLang(next);
    });
  });

  applyLang(currentLang);

  // =========================================================================
  // 2. MOBILE NAVIGATION DRAWER
  // =========================================================================
  const menuBtn = document.getElementById('menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setMenu(open) {
    if (!menuBtn || !mobileDrawer) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileDrawer.hidden = !open;
    document.body.classList.toggle('nav-open', open);
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      setMenu(mobileDrawer.hidden);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileDrawer.hidden) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => {
      if (e.matches) setMenu(false);
    });
  }

  // =========================================================================
  // 3. SCROLL PROGRESS BAR & ACTIVE SECTION NAV SPY
  // =========================================================================
  const progressFill = document.getElementById('scroll-progress-fill');
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const navSections = ['hakkimda', 'deneyim', 'yetenekler', 'egitim', 'iletisim']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateHudScroll() {
    const y = window.scrollY || 0;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressFill) {
      progressFill.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;
    }

    const line = Math.max(110, window.innerHeight * 0.34);
    let active = '';
    for (const sec of navSections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= line) active = sec.id;
    }
    if (y > 0 && y + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      active = 'iletisim';
    }
    navLinks.forEach((a) => {
      a.classList.toggle('is-active', a.getAttribute('data-section') === active);
    });
  }

  let hudFrame = 0;
  const onScrollHud = () => {
    if (hudFrame) return;
    hudFrame = requestAnimationFrame(() => {
      hudFrame = 0;
      updateHudScroll();
    });
  };
  window.addEventListener('scroll', onScrollHud, { passive: true });
  window.addEventListener('resize', onScrollHud);
  updateHudScroll();

  // =========================================================================
  // 4. CUSTOM CURSOR & MAGNETIC BUTTONS (FINE POINTER ONLY)
  // =========================================================================
  if (finePointer && !reducedMotion) {
    const ring = document.getElementById('cursor-ring');
    const dot = document.getElementById('cursor-dot');
    if (ring && dot) {
      let mx = -100, my = -100, rx = -100, ry = -100;
      let shown = false;

      window.addEventListener('mousemove', (e) => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
        if (!shown) {
          shown = true;
          rx = mx;
          ry = my;
          ring.classList.add('is-visible');
          dot.classList.add('is-visible');
        }
      }, { passive: true });

      window.addEventListener('mouseleave', () => {
        ring.classList.remove('is-visible');
        dot.classList.remove('is-visible');
        shown = false;
      });

      const hoverSel = 'a, button, .skill-chip, .pillar-card';
      document.addEventListener('mouseover', (e) => {
        if (e.target && e.target.closest && e.target.closest(hoverSel)) {
          ring.classList.add('is-hover');
          dot.classList.add('is-hover');
        }
      });
      document.addEventListener('mouseout', (e) => {
        if (e.target && e.target.closest && e.target.closest(hoverSel)) {
          ring.classList.remove('is-hover');
          dot.classList.remove('is-hover');
        }
      });

      const tickCursor = () => {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
        requestAnimationFrame(tickCursor);
      };
      requestAnimationFrame(tickCursor);
    }

    // Magnetic pull micro-interaction
    document.querySelectorAll('.magnetic').forEach((el) => {
      const strength = parseFloat(el.getAttribute('data-strength')) || 0.2;
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * strength;
        const dy = (e.clientY - (r.top + r.height / 2)) * strength;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  // =========================================================================
  // 5. PRELOADER & GSAP + SCROLLTRIGGER CINEMATIC SCROLL STORY
  // =========================================================================
  const preloader = document.getElementById('preloader');
  const preCount = document.getElementById('preloader-count');
  const preFill = document.getElementById('preloader-fill');

  function initScrollStory() {
    if (reducedMotion || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      if (preloader) preloader.classList.add('is-done');
      document.querySelectorAll('.meter-fill').forEach((bar) => {
        bar.style.width = (bar.getAttribute('data-fill') || '100') + '%';
      });
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance choreography
    const playHero = () => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.title-word', { yPercent: 110, duration: 0.9, stagger: 0.12 })
        .from('.reveal-hero', { y: 26, opacity: 0, duration: 0.72, stagger: 0.08 }, '-=0.55');
    };

    // Fast kinetic preloader curtain
    if (preloader && !window.location.hash) {
      const counter = { val: 0 };
      const ptl = gsap.timeline({
        onComplete: () => {
          preloader.classList.add('is-done');
          ScrollTrigger.refresh();
        }
      });
      ptl.to(counter, {
        val: 100,
        duration: 0.65,
        ease: 'power2.inOut',
        onUpdate: () => {
          const v = Math.round(counter.val);
          if (preCount) preCount.textContent = String(v).padStart(2, '0');
          if (preFill) preFill.style.width = v + '%';
        }
      })
      .to(preloader, { yPercent: -100, duration: 0.65, ease: 'power4.inOut' })
      .add(playHero, '-=0.32');
    } else {
      if (preloader) preloader.classList.add('is-done');
      playHero();
    }

    // Subtle Hero parallax scrub as user enters Chapter 01
    gsap.to('.hero-content', {
      y: -48,
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // Generic chapter headings & cards — replayable on scroll up & down
    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.fromTo(el,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            end: 'bottom 10%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    // Staggered groups (pillars, telemetry, edu nodes)
    document.querySelectorAll('.pillars-grid, .telemetry-grid, .v-timeline').forEach((group) => {
      const items = group.querySelectorAll('.reveal-stagger');
      if (!items.length) return;
      gsap.fromTo(items,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.68,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    // Animated telemetry counters
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const pad = parseInt(el.getAttribute('data-pad') || '0', 10);
      const obj = { v: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        onEnter: () => {
          obj.v = 0;
          gsap.to(obj, {
            v: target,
            duration: 1.1,
            ease: 'power3.out',
            onUpdate: () => {
              const s = String(Math.round(obj.v));
              el.textContent = pad ? s.padStart(pad, '0') : s;
            }
          });
        },
        onEnterBack: () => {
          obj.v = 0;
          gsap.to(obj, {
            v: target,
            duration: 0.9,
            ease: 'power3.out',
            onUpdate: () => {
              const s = String(Math.round(obj.v));
              el.textContent = pad ? s.padStart(pad, '0') : s;
            }
          });
        }
      });
    });

    // Chapter 02: Pinned Horizontal Experience Reel (Desktop >= 900px) vs Vertical Stack (Mobile)
    const expStage = document.getElementById('exp-pin-stage');
    const expTrack = document.getElementById('exp-track');
    const expCounter = document.getElementById('exp-counter');
    const expRailFill = document.getElementById('exp-rail-fill');
    const expSlides = expTrack ? Array.from(expTrack.querySelectorAll('.exp-slide')) : [];

    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      if (!expStage || !expTrack || !expSlides.length) return;

      const getDist = () => {
        const viewport = expTrack.parentElement;
        const pad = parseFloat(getComputedStyle(viewport).paddingLeft) || 24;
        return Math.max(0, expTrack.scrollWidth - window.innerWidth + pad * 2);
      };

      const tween = gsap.to(expTrack, {
        x: () => -getDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: expStage,
          pin: true,
          scrub: 0.7,
          start: 'top top',
          end: () => '+=' + Math.max(900, getDist() * 1.15),
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const idx = Math.min(expSlides.length, Math.max(1, Math.round(p * (expSlides.length - 1)) + 1));
            if (expCounter) expCounter.textContent = `0${idx} / 0${expSlides.length}`;
            if (expRailFill) expRailFill.style.width = `${25 + p * 75}%`;
          }
        }
      });

      return () => {
        tween.kill();
        gsap.set(expTrack, { clearProps: 'transform' });
      };
    });

    mm.add('(max-width: 899px)', () => {
      expSlides.forEach((slide, i) => {
        gsap.fromTo(slide,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: slide,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
              onEnter: () => {
                if (expCounter) expCounter.textContent = `0${i + 1} / 0${expSlides.length}`;
                if (expRailFill) expRailFill.style.width = `${((i + 1) / expSlides.length) * 100}%`;
              },
              onEnterBack: () => {
                if (expCounter) expCounter.textContent = `0${i + 1} / 0${expSlides.length}`;
                if (expRailFill) expRailFill.style.width = `${((i + 1) / expSlides.length) * 100}%`;
              }
            }
          }
        );
      });
    });

    // Chapter 03: Staggered Skill Chips & Language Bars
    gsap.fromTo('.skill-chip',
      { y: 18, opacity: 0, scale: 0.92 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.035,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: '.skills-main',
          start: 'top 84%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    document.querySelectorAll('.meter-fill').forEach((bar) => {
      const pct = (bar.getAttribute('data-fill') || '100') + '%';
      gsap.fromTo(bar,
        { width: '0%' },
        {
          width: pct,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bar.closest('.glass-panel') || bar,
            start: 'top 86%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    // Chapter 04: Scrubbed Education Vertical Rail
    const eduRail = document.getElementById('edu-rail-fill');
    if (eduRail) {
      gsap.fromTo(eduRail,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.v-timeline',
            start: 'top 82%',
            end: 'bottom 62%',
            scrub: 0.4
          }
        }
      );
    }

    // Chapter 05: Finale Contact Portals
    gsap.fromTo('.portal-card',
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-portals',
          start: 'top 88%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }

  initScrollStory();
})();
