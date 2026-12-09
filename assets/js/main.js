/* Mr. Mau — landing page behaviour: language switch, rotating services,
   reviews carousel, photo lightbox, sticky WhatsApp bar, reveal-on-scroll. */
(() => {
  'use strict';

  // Set here (not in <head>) so that if this file ever fails to load, nothing stays hidden:
  // the scroll-reveal styles only apply once this script is actually running.
  document.documentElement.classList.add('js');

  const PHONE = '255776777160';

  /* ---------------- Translations (English / Kiswahili) ---------------- */
  const STRINGS = {
    en: {
      meta_title: 'Mr. Mau — Private Taxi Driver in Jambiani, Zanzibar',
      meta_desc: 'Private & trusted taxi in Zanzibar with Maulid (Mr. Mau): airport & hotel transfers, customized tours and local guiding. 8+ years, 1,000+ happy customers. Book on WhatsApp.',
      lang_label: 'Language',
      brand_sub: 'Private Taxi · Zanzibar',
      nav_about: 'About', nav_services: 'Services', nav_photos: 'Photos', nav_reviews: 'Reviews', nav_contact: 'Contact',
      nav_book: 'Book now',

      hero_eyebrow: 'Private Taxi Driver · Jambiani, Zanzibar',
      hero_welcome: 'welcome',
      hero_h1: 'My name is Maulid, but everyone calls me <span class="nick">Mr.&nbsp;Mau&nbsp;😎</span>',
      hero_lead: "I'm an experienced taxi driver with <strong>8+ years</strong> on Zanzibar's roads and over <strong>1,000 happy customers</strong>.",
      hero_cta: 'Chat on WhatsApp',
      hero_call: 'Call me',
      badge_aria: 'Rated 5.0 on Google',
      car_caption: 'My ride 🚐',

      svc1: 'Private & Trusted Transportation',
      svc2: 'Customized Zanzibar Tours',
      svc3: 'Airport & Hotel Transfers',
      svc4: 'Local Guiding',

      about_kicker: 'Who am I?',
      about_title: 'Your friendly driver & local guide in Zanzibar',
      about_p1: "Karibu! I'm Maulid — <em>Mr. Mau</em> to my guests. For more than 8 years I've been driving visitors all over Zanzibar, and after 1,000+ happy customers I still love every single ride.",
      about_p2: 'I live in Jambiani on the south-east coast, so you get more than a ride: honest local tips, a safe and comfortable car, and a big smile from pick-up to drop-off.',
      about_c1: 'Licensed private hire vehicle',
      about_c2: 'Spacious Toyota Hiace — great for families & groups',
      about_c3: 'Safe, careful & punctual',
      about_c4: 'Friendly, honest & easy to reach on WhatsApp',
      about_sticker: 'Happy guests, happy Mau 🤙',
      stat1: 'Years on the road',
      stat2: 'Happy customers',
      stat3: 'Google rating',

      svc_kicker: 'What I offer',
      svc_title: 'Everything you need to enjoy Zanzibar',
      svc_sub: 'One driver for your whole trip — from your airport pick-up to your very last sunset.',
      svc1_d: 'Door-to-door rides anywhere on the island in a clean, licensed car. Just you, your people and a driver you can trust.',
      svc2_d: 'Stone Town, Prison Island, spice farms, beaches & sandbanks — we plan the day around what you love, at your own pace.',
      svc3_d: "Relaxed pick-ups from the airport or your hotel — and a smooth, safe ride back when it's time to fly home.",
      svc4_d: 'Hidden spots, the best local food and real Zanzibari culture — from someone who calls this island home.',
      svc_ask: 'Ask on WhatsApp',

      cta_kicker: 'Ready when you are',
      cta_title: 'Visiting Zanzibar soon?',
      cta_text: "Send me your dates and plans — I'll handle the driving, you enjoy the island.",
      cta_btn: 'Message me on WhatsApp',

      gal_kicker: 'Happy moments',
      gal_title: '1,000+ smiles across Zanzibar',
      gal_sub: 'A few memories with guests from all over the world.',
      gal_more: 'See more on Instagram',
      cap_beach: 'Beach day',
      cap_tortoise: 'Prison Island tortoises',
      cap_vibes: 'Good vibes only',
      cap_spice: 'Spice farm tour',
      cap_seafood: 'Fresh seafood by the sea',
      cap_family: 'Family time',
      cap_sunny: 'Sunny smiles',
      cap_turtles: 'Swimming with turtles',
      cap_stonetown: 'Stone Town seafront',
      cap_boat: 'Boat trip & fresh fruit',
      cap_braids: 'Local hair braiding',
      cap_lunch: 'Beach lunch',

      rev_kicker: 'Reviews',
      rev_title: 'What my guests say',
      rev_rated: 'Rated 5.0 on Google',
      rev_customers: '<strong>1,000+</strong> happy customers',
      rev_all: 'Read all reviews on Google',
      rev_prev: 'Previous review',
      rev_next: 'Next review',
      rev_dot: 'Review',
      rev_src: 'Google review',
      rev_src_rating: 'Google rating',
      rev_star_only: 'Rated Mr. Mau <strong>5 stars</strong> on Google',

      contact_kicker: 'Contact',
      contact_title: "Let's plan your ride",
      contact_sub: "WhatsApp is the fastest way to reach me. Tell me where you're staying, your dates and what you'd love to see.",
      contact_btn: 'Send this on WhatsApp',
      contact_phone: 'Phone',
      contact_fb: 'Follow Mr. Mau',
      contact_loc: 'Based in',

      footer_tag: 'Private taxi, transfers & tours in Zanzibar',
      footer_rights: 'Karibu sana!',
      sticky_cta: 'Book Mr. Mau on WhatsApp',
      call_aria: 'Call Mr. Mau',
      lb_close: 'Close', lb_prev: 'Previous photo', lb_next: 'Next photo',

      wa_general: 'Hey Mr. Mau :) we are visiting Zanzibar and looking for a trusted driver',
      wa_service: 'Hey Mr. Mau :) we are visiting Zanzibar and would love to know more about: {svc}',
    },

    sw: {
      meta_title: 'Mr. Mau — Dereva wa Teksi Binafsi Jambiani, Zanzibar',
      meta_desc: 'Teksi binafsi na ya kuaminika Zanzibar na Maulid (Mr. Mau): usafiri wa uwanja wa ndege na hoteli, ziara maalum na mwongozo wa kienyeji. Miaka 8+, wateja 1,000+. Weka nafasi WhatsApp.',
      lang_label: 'Lugha',
      brand_sub: 'Teksi Binafsi · Zanzibar',
      nav_about: 'Kuhusu', nav_services: 'Huduma', nav_photos: 'Picha', nav_reviews: 'Maoni', nav_contact: 'Mawasiliano',
      nav_book: 'Weka nafasi',

      hero_eyebrow: 'Dereva wa Teksi Binafsi · Jambiani, Zanzibar',
      hero_welcome: '',
      hero_h1: 'Jina langu ni Maulid, lakini kila mtu ananiita <span class="nick">Mr.&nbsp;Mau&nbsp;😎</span>',
      hero_lead: 'Mimi ni dereva wa teksi mzoefu mwenye <strong>miaka 8+</strong> barabarani Zanzibar na zaidi ya <strong>wateja 1,000 wenye furaha</strong>.',
      hero_cta: 'Niandikie WhatsApp',
      hero_call: 'Nipigie',
      badge_aria: 'Ukadiriaji 5.0 kwenye Google',
      car_caption: 'Gari langu 🚐',

      svc1: 'Usafiri Binafsi na wa Kuaminika',
      svc2: 'Ziara za Zanzibar kwa Mpangilio Wako',
      svc3: 'Usafiri wa Uwanja wa Ndege na Hoteli',
      svc4: 'Mwongozo wa Kienyeji',

      about_kicker: 'Mimi ni nani?',
      about_title: 'Dereva wako rafiki na mwenyeji wako Zanzibar',
      about_p1: 'Karibu! Mimi ni Maulid — wageni wangu huniita <em>Mr. Mau</em>. Kwa zaidi ya miaka 8 nimekuwa nikiwaendesha wageni kila kona ya Zanzibar, na baada ya wateja 1,000+ wenye furaha, bado ninaifurahia kila safari.',
      about_p2: 'Ninaishi Jambiani, pwani ya kusini-mashariki, kwa hiyo unapata zaidi ya usafiri: ushauri wa kweli wa kienyeji, gari salama na la starehe, na tabasamu kubwa tangu nikuchukue hadi nikufikishe.',
      about_c1: 'Gari lenye leseni ya kubeba abiria',
      about_c2: 'Toyota Hiace yenye nafasi kubwa — nzuri kwa familia na vikundi',
      about_c3: 'Salama, makini na kwa wakati',
      about_c4: 'Mkarimu, mwaminifu na rahisi kunipata WhatsApp',
      about_sticker: 'Wageni wakifurahi, Mau anafurahi 🤙',
      stat1: 'Miaka barabarani',
      stat2: 'Wateja wenye furaha',
      stat3: 'Ukadiriaji wa Google',

      svc_kicker: 'Huduma zangu',
      svc_title: 'Kila unachohitaji kufurahia Zanzibar',
      svc_sub: 'Dereva mmoja kwa safari yako yote — kuanzia kukupokea uwanja wa ndege hadi machweo yako ya mwisho.',
      svc1_d: 'Usafiri wa mlango hadi mlango popote kisiwani kwa gari safi lenye leseni. Wewe, wenzako na dereva unayeweza kumwamini.',
      svc2_d: 'Mji Mkongwe, Kisiwa cha Changuu, mashamba ya viungo, fukwe na visiwa vya mchanga — tunapanga siku kulingana na unachopenda, kwa mwendo wako.',
      svc3_d: 'Nakupokea uwanja wa ndege au hotelini bila wasiwasi — na kukurudisha salama siku ya kuondoka.',
      svc4_d: 'Sehemu zilizojificha, chakula bora cha kienyeji na utamaduni halisi wa Kizanzibari — kutoka kwa mwenyeji wa kisiwa hiki.',
      svc_ask: 'Uliza WhatsApp',

      cta_kicker: 'Tayari kwa safari?',
      cta_title: 'Unakuja Zanzibar hivi karibuni?',
      cta_text: 'Nitumie tarehe na mipango yako — mimi nitaendesha, wewe ufurahie kisiwa.',
      cta_btn: 'Niandikie WhatsApp',

      gal_kicker: 'Nyakati za furaha',
      gal_title: 'Tabasamu 1,000+ kote Zanzibar',
      gal_sub: 'Kumbukumbu chache na wageni kutoka pande zote za dunia.',
      gal_more: 'Ona zaidi kwenye Instagram',
      cap_beach: 'Siku ya ufukweni',
      cap_tortoise: 'Kobe wa Changuu',
      cap_vibes: 'Furaha tupu',
      cap_spice: 'Ziara ya shamba la viungo',
      cap_seafood: 'Vyakula vya baharini ufukweni',
      cap_family: 'Wakati wa familia',
      cap_sunny: 'Tabasamu za jua',
      cap_turtles: 'Kuogelea na kasa',
      cap_stonetown: 'Pwani ya Mji Mkongwe',
      cap_boat: 'Safari ya boti na matunda',
      cap_braids: 'Kusuka nywele kienyeji',
      cap_lunch: 'Chakula cha mchana ufukweni',

      rev_kicker: 'Maoni',
      rev_title: 'Wageni wangu wanasemaje',
      rev_rated: 'Ukadiriaji 5.0 kwenye Google',
      rev_customers: '<strong>Wateja 1,000+</strong> wenye furaha',
      rev_all: 'Soma maoni yote kwenye Google',
      rev_prev: 'Maoni yaliyotangulia',
      rev_next: 'Maoni yanayofuata',
      rev_dot: 'Maoni',
      rev_src: 'Maoni ya Google',
      rev_src_rating: 'Ukadiriaji wa Google',
      rev_star_only: 'Amempa Mr. Mau <strong>nyota 5</strong> kwenye Google',

      contact_kicker: 'Mawasiliano',
      contact_title: 'Tupange safari yako',
      contact_sub: 'WhatsApp ndiyo njia ya haraka zaidi ya kunipata. Niambie unakaa wapi, tarehe zako na ungependa kuona nini.',
      contact_btn: 'Tuma ujumbe huu WhatsApp',
      contact_phone: 'Simu',
      contact_fb: 'Mfuate Mr. Mau',
      contact_loc: 'Ninapatikana',

      footer_tag: 'Teksi binafsi, usafiri na ziara Zanzibar',
      footer_rights: 'Karibu sana!',
      sticky_cta: 'Weka nafasi WhatsApp',
      call_aria: 'Mpigie Mr. Mau simu',
      lb_close: 'Funga', lb_prev: 'Picha iliyotangulia', lb_next: 'Picha inayofuata',

      wa_general: 'Habari Mr. Mau :) tunatembelea Zanzibar na tunatafuta dereva wa kuaminika',
      wa_service: 'Habari Mr. Mau :) tunatembelea Zanzibar na tungependa kujua zaidi kuhusu: {svc}',
    },
  };

  /* ---------------- Helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
  };
  const waLink = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

  /* ---------------- Language ---------------- */
  // Priority: ?lang=sw link → visitor's last choice → browser language → English
  let lang = new URLSearchParams(window.location.search).get('lang') || store.get('lang');
  if (!STRINGS[lang]) lang = /^sw\b/i.test(navigator.language || '') ? 'sw' : 'en';

  function applyLang(next) {
    lang = next;
    const t = STRINGS[lang];
    document.documentElement.lang = lang;

    $$('[data-i18n]').forEach((el) => {
      const v = t[el.dataset.i18n];
      if (v !== undefined) el.innerHTML = v;
    });
    $$('[data-i18n-aria]').forEach((el) => {
      const v = t[el.dataset.i18nAria];
      if (v !== undefined) el.setAttribute('aria-label', v);
    });
    $$('[data-wa]').forEach((a) => { a.href = waLink(t.wa_general); });
    $$('[data-wa-service]').forEach((a) => {
      a.href = waLink(t.wa_service.replace('{svc}', t[a.dataset.waService]));
    });
    $$('.review-dots .dot').forEach((d, i, all) => d.setAttribute('aria-label', `${t.rev_dot} ${i + 1} / ${all.length}`));

    document.title = t.meta_title;
    $('meta[name="description"]').setAttribute('content', t.meta_desc);
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    store.set('lang', lang);
  }

  $$('.lang button').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  /* ---------------- Rotating services (hero) ---------------- */
  const rotItems = $$('.rot-item');
  if (rotItems.length > 1 && !reduceMotion) {
    let k = 0;
    setInterval(() => {
      if (document.hidden) return;
      const cur = rotItems[k];
      k = (k + 1) % rotItems.length;
      cur.classList.remove('is-active');
      cur.classList.add('is-leaving');
      rotItems[k].classList.add('is-active');
      setTimeout(() => cur.classList.remove('is-leaving'), 650);
    }, 2600);
  }

  /* ---------------- Reveal on scroll + count-up ---------------- */
  function countUp(el) {
    const end = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || '0', 10);
    const fmt = (n) => n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    const t0 = performance.now();
    const dur = 1500;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = fmt(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        $$('[data-count]', e.target).forEach(countUp);
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal').forEach((el) => io.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('in'));
  }

  /* ---------------- Reviews carousel ---------------- */
  const carousel = $('.reviews-carousel');
  if (carousel) {
    const track = $('.review-track', carousel);
    const viewport = $('.review-viewport', carousel);
    const slides = $$('.review', track);
    const dotsWrap = $('.review-dots', carousel);
    let idx = 0;
    let timer = null;
    let paused = false;

    const dots = slides.map((_, n) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot';
      b.addEventListener('click', () => { go(n); restart(); });
      dotsWrap.appendChild(b);
      return b;
    });

    function go(n) {
      idx = (n + slides.length) % slides.length;
      track.style.transform = `translateX(${-idx * 100}%)`;
      slides.forEach((s, k) => s.setAttribute('aria-hidden', String(k !== idx)));
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === idx)));
    }
    function restart() {
      clearInterval(timer);
      if (reduceMotion) return;
      timer = setInterval(() => { if (!paused && !document.hidden) go(idx + 1); }, 6000);
    }

    $('.rv-prev', carousel).addEventListener('click', () => { go(idx - 1); restart(); });
    $('.rv-next', carousel).addEventListener('click', () => { go(idx + 1); restart(); });
    carousel.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') paused = true; });
    carousel.addEventListener('pointerleave', () => { paused = false; });
    carousel.addEventListener('focusin', () => { paused = true; });
    carousel.addEventListener('focusout', () => { paused = false; });

    let x0 = null;
    viewport.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    viewport.addEventListener('pointercancel', () => { x0 = null; });
    viewport.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40) { go(idx + (dx < 0 ? 1 : -1)); restart(); }
    });

    go(0);
    restart();
  }

  /* ---------------- Photo lightbox ---------------- */
  const dlg = $('.lightbox');
  const gItems = $$('.g-item');
  if (dlg && typeof dlg.showModal === 'function' && gItems.length) {
    const lbImg = $('img', dlg);
    const lbCap = $('figcaption', dlg);
    const lbCount = $('.lb-count', dlg);
    let gi = 0;

    const show = (n) => {
      gi = (n + gItems.length) % gItems.length;
      const img = $('img', gItems[gi]);
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = $('figcaption', gItems[gi]).textContent;
      lbCount.textContent = `${gi + 1} / ${gItems.length}`;
    };

    gItems.forEach((it, n) => $('.g-btn', it).addEventListener('click', () => { show(n); dlg.showModal(); }));
    $('.lb-close', dlg).addEventListener('click', () => dlg.close());
    $('.lb-prev', dlg).addEventListener('click', () => show(gi - 1));
    $('.lb-next', dlg).addEventListener('click', () => show(gi + 1));
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.classList.contains('lb-figure')) dlg.close(); });
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(gi - 1);
      if (e.key === 'ArrowRight') show(gi + 1);
    });

    let sx = null;
    lbImg.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    lbImg.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx;
      sx = null;
      if (Math.abs(dx) > 40) show(gi + (dx < 0 ? 1 : -1));
    });
  } else {
    // No <dialog> support: let the photos be plain images.
    $$('.g-btn').forEach((b) => { b.style.cursor = 'default'; });
  }

  /* ---------------- Sticky WhatsApp bar ----------------
     Visible whenever the hero buttons are off-screen (also on short phones where
     they start below the fold), hidden while the contact section is on screen. */
  const sticky = $('.sticky-cta');
  const heroCta = $('.hero .cta-row');
  const contact = $('#contact');
  if (sticky && heroCta && contact && 'IntersectionObserver' in window) {
    let heroVisible = true;
    let contactVisible = false;
    const update = () => sticky.classList.toggle('show', !heroVisible && !contactVisible);
    new IntersectionObserver(([e]) => {
      heroVisible = e.isIntersecting;
      update();
    }, { threshold: 0.6 }).observe(heroCta);
    new IntersectionObserver(([e]) => {
      contactVisible = e.isIntersecting;
      update();
    }, { threshold: 0.2 }).observe(contact);
  }

  /* ---------------- Header shadow + year ---------------- */
  const topbar = $('.topbar');
  const onScroll = () => topbar.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  applyLang(lang);
})();
