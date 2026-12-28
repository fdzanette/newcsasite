/* ============================================================
   CSA — internacionalização (PT padrão / EN automático)

   - O português é a versão de origem no HTML (mercado principal + SEO).
   - Fora do Brasil (detecção por fuso horário), o site abre em inglês.
   - O usuário pode trocar manualmente no seletor PT | EN do cabeçalho;
     a escolha fica salva em localStorage.
   - Para editar/adicionar traduções, altere o objeto EN abaixo. A chave
     é o atributo data-i18n do elemento no index.html. O valor pode conter
     HTML (ex.: <strong>, <u>, ícones <i>), igual ao original em português.
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'csa-lang';

  var EN = {
    /* --- Menu / navegação --- */
    'menu-quem-somos': 'About us',

    /* --- Avalie seu perfil (formulário) --- */
    'eyebrow-avaliar': 'Your next step',
    'avaliar-h': 'Assess your <span class="hl">profile</span>',
    'avaliar-p': 'A short form that goes straight to our team. We reply with an honest read of your profile and the possible paths.',
    'avaliar-b1': 'Sport-specific questions (UTR, position, times…).',
    'avaliar-b2': 'No commitment — a real conversation about your case.',
    'avaliar-b3': 'An answer from someone who knows your sport from the inside.',
    'av-nome-l': 'Full name',
    'av-trilha-l': 'Track of interest',
    'av-esporte-l': 'Sport',
    'av-selecione': 'Select…',
    'av-esp-tenis': 'Tennis',
    'av-esp-volei': 'Volleyball',
    'av-esp-nat': 'Swimming',
    'av-esp-atl': 'Track &amp; Field',
    'av-esp-golfe': 'Golf',
    'av-esp-esg': 'Fencing',
    'av-esp-outro': 'Other',
    'av-idade-l': 'Age',
    'av-uf-l': 'State (UF)',
    'av-wa-l': 'WhatsApp',
    'av-email-l': 'E-mail',
    'av-enviar': 'Send my profile',
    'av-ok-h': 'We got your profile!',
    'av-ok-p': 'Sent to the right person on our team. We will be in touch soon.',
    'av-erro': 'We couldn’t send it right now. Please try again or reach us on WhatsApp.',

    /* --- Instagram (posts selecionados) --- */
    'eyebrow-instagram': 'Instagram',
    'instagram-h': 'Follow the day-to-day <span class="hl">@csauthority</span>',
    'instagram-seguir': 'Follow',
    'instagram-nota': 'A selection of posts from our Instagram — tap to open on Instagram.',

    /* --- meta --- */
    'meta-title': 'College Sports Authority | Athletic Scholarships in the United States',
    'meta-desc': 'College Sports Authority guides student-athletes through the U.S. university admissions process and stays by their side throughout their college careers, opening doors to personal and professional growth.',

    /* --- botões de CTA (compartilhados) --- */
    'cta-contato': 'Get in touch',
    'cta-whatsapp': '<i aria-hidden="true" class="fa-brands fa-whatsapp"></i> Chat on WhatsApp',

    /* --- College --- */
    'eyebrow-college-2': 'Our process',
    'col-intro': '<strong>College Sports Authority</strong> guides student-athletes through the U.S. university admissions process and stands by them throughout their entire college journey — from the first conversation to enrollment day.',
    'hero-prova-num': '1,300<span class="hero-prova-plus">+</span>',
    'hero-prova-label': 'student-athletes already guided toward U.S. universities',
    'col-caminho-h': 'Your path to <span class="hl">college</span> <i aria-hidden="true" class="fa-solid fa-arrow-trend-up"></i>',
    'col-caminho-p': 'We help each student strengthen both their skills and their presentation, so they stand out as the strongest candidates for the universities they’re targeting — with the best possible shot at admission. From start to finish of the application, we handle every step: mapping requirements and deadlines, planning and reviewing documents, and sending each package.',
    'col-selecao-h': 'Selection <i aria-hidden="true" class="fa-solid fa-magnifying-glass"></i>',
    'col-selecao-p': '<u>The universities that best fit</u> the athlete’s profile, with a focus on real scholarship opportunities.',
    'col-orientacao-h': 'Guidance <i aria-hidden="true" class="fa-solid fa-landmark"></i>',
    'col-orientacao-p': '<u>Preparing the athlete</u> to make a strong first impression on the coaches at the universities we’ve selected.',
    'col-fatores-h': 'The size of the scholarship depends on several factors:',
    'fator-desempenho': 'Athletic performance',
    'fator-exames': 'Admission test scores (TOEFL/SAT)',
    'fator-historico': 'Academic record',
    'fator-financeiro': 'The family’s financial situation',
    'col-vantagens-h': 'Why study at a <span class="hl">U.S.</span> college:',
    'vant-1': 'A world-leading education system, with universities recognized around the globe.',
    'vant-2': 'Universities with world-class resources to develop your talent.',
    'vant-3': 'A smoother path into the job market, backed by the prestige of these universities and real international experience.',
    'vant-4': 'Scholarships earned through your sport.',
    'vant-5': 'A once-in-a-lifetime experience in one of the world’s most open and developed countries.',
    'vant-6': 'True fluency in English, today’s most important global language.',

    /* --- Onde estudar? --- */
    'eyebrow-onde': 'Nationwide network',
    'onde-h': 'Where to <span class="hl">study</span><span class="onde-q">?</span>',
    'onde-p': 'We work with a <strong>broad network of universities across the entire United States — coast to coast</strong>. We help each athlete find the right program for their athletic and academic profile.',
    'mapa-legenda': 'From north to south, coast to coast — universities across the entire United States.',

    /* --- Student Success (padrão de serviço CSA) --- */
    'ss-h': 'Relationships that create <span class="hl">opportunities</span>',
    'ss-p1': 'Our biggest edge is proximity: we talk <strong>directly with university coaching staff</strong>, with no middlemen. It’s this network, built over years, that turns a strong profile into real scholarship opportunities.',
    'ss-p2': 'No two cases are alike. Every student-athlete gets a tailored plan, shaped by their academic and athletic profile and their family’s priorities.',
    'ss-p3': 'And our work doesn’t end at acceptance: we stand by the student-athlete <strong>from the first conversation to enrollment day</strong> — and throughout their entire college life, from everyday challenges to adjusting to a new country.',
    'pilar-contato': 'Direct contact with university coaching staff',
    'pilar-rede': 'A broad network of universities across the United States',
    'pilar-acompanhamento': 'Support from the first conversation to enrollment day',

    /* --- Faixas fotográficas (bandas de transição) --- */
    'band-tennis-eyebrow': 'College Sports Authority',
    'band-tennis-h': 'Where talent meets <span class="hl">opportunity</span>',
    'band-tennis-p': 'CSA connects student-athletes with the right U.S. universities, pairing athletic performance with academic growth.',
    'band-swim-eyebrow': 'Your journey',
    'band-swim-h': 'From the first practice to <span class="hl">enrollment day</span>',
    'band-swim-p': 'Every training session brings the student-athlete closer to a spot — and a scholarship — at a U.S. university.',

    /* --- Parceiros --- */
    'eyebrow-parceiros': 'CSA Network',
    'parceiros-h': 'Our <span class="hl">partners</span>',
    'parceiros-sub': 'Academies, clubs and brands that are part of the College Sports Authority network.',

    /* --- Depoimentos (prova social — College) --- */
    'eyebrow-depoimentos': 'Testimonials',
    'depo-h': 'Those who lived the process <span class="hl">know the difference</span>',
    'depo-q1': 'I didn’t want to come here — until I first talked to Gustavo. He opened my eyes and I’m very grateful for all the help throughout the process. I had millions of questions and he truly understands everything about it, so I felt a lot more confident.',
    'depo-q2': 'I thank the whole team from the bottom of my heart — we’ve known each other for a long time! I consider him a brother; he always helped me and told me the pros and cons. On top of that, the bureaucratic side was handled by the CSA team in the best possible way — practical and hassle-free.',
    'depo-q3': 'CSA definitely helped me a lot in choosing my university. I ended up deciding to study in the United States at the very last minute. But that was not a problem at all. Gustavo was always present and very dedicated to finding the best choice for me.',
    'depo-band': '<strong>More than completed placements,</strong> <span class="depo-band-hl">relationships built for life.</span>',

    /* --- Abas (trilhas de serviço) --- */
    'tab-college': 'College',
    'tab-highschool': 'High School',

    /* --- High School: abertura --- */
    'eyebrow-intercambio': 'Sports exchange in the USA',
    'hs-titulo': 'High School',
    'hs-intro': '<strong>High School</strong> is the first step of an academic and athletic journey in the United States. CSA places student-athletes aged <strong>14 to 17</strong> in American high schools, where academics and sport grow side by side. It’s a stage that can later lead into College, though it doesn’t have&nbsp;to.',
    'chip-idade': 'Ages 14–17',
    'chip-nivel': 'Secondary school in the U.S.',
    'chip-campus': 'Live, study & train on campus',
    'hs-prova': 'The same CSA that has guided <span class="hl">1,300+ student-athletes</span> to U.S. colleges now opens the high-school track — to begin that journey while still in secondary school.',

    /* --- Boarding: caminho --- */
    'eyebrow-boarding-2': 'The journey',
    'hs-caminho-h': 'Your path to <span class="hl">high school</span> in the U.S. <i aria-hidden="true" class="fa-solid fa-school-flag"></i>',
    'hs-caminho-p': 'For student-athletes aged 14 to 17, an American high school is the chance to grow in the classroom, develop in their sport, and experience American culture while still in secondary school — building a strong profile from day one that can open the door to future university opportunities.',

    /* --- Boarding: como funciona (etapas) --- */
    'hs-como-h': 'How it works <i aria-hidden="true" class="fa-solid fa-list-check"></i>',
    'hs-avaliacao-h': 'Assessment <i aria-hidden="true" class="fa-solid fa-clipboard-check"></i>',
    'hs-avaliacao-p': '<u>An academic, athletic, and family assessment</u> to understand where the student stands, what they’re aiming for, and their family circumstances — before we recommend anything.',
    'hs-matching-h': 'School Matching <i aria-hidden="true" class="fa-solid fa-people-arrows"></i>',
    'hs-matching-p': '<u>Finding the schools that fit best</u> — not the most famous name, but the right match for the student’s academic, athletic, and personal goals.',
    'hs-aplicacao-h': 'Application <i aria-hidden="true" class="fa-solid fa-file-signature"></i>',
    'hs-aplicacao-p': '<u>Support through the application</u>: documents, English tests (Duolingo / TOEFL Junior) and deadlines — every application prepared and submitted together with you.',
    'hs-chegada-h': 'Arrival &amp; integration <i aria-hidden="true" class="fa-solid fa-plane-arrival"></i>',
    'hs-chegada-p': '<u>Support on arrival</u> and settling into the school routine and life in the U.S., so the transition is safe.',

    /* --- Boarding: a high school americana --- */
    'hs-tipos-h': 'The <span class="hl">American</span> boarding school',
    'escola-boarding-p': 'Boarding schools in the United States are far more than places to study — they are true ecosystems where the student-athlete lives, studies, and trains on one campus throughout the entire school year. Alongside full academic and extracurricular programs, many of these schools offer highly competitive, top-tier athletic facilities that become a central part of the student experience.<br><br>A sports boarding-school exchange is the ideal gateway for students already in — or about to enter — secondary school who want a transformative experience abroad: studying in an environment of excellence while competing on a high-level team, with all the athletic infrastructure that only the United States can offer.',

    /* --- Boarding: tranquilidade para a família --- */
    'eyebrow-seguranca': 'For the family',
    'hs-seg-h': 'Peace of mind at <span class="hl">every step</span>',
    'hs-seg-p': 'Sending a 14-to-17-year-old to study abroad is a family decision. That’s why every detail is designed to keep the experience safe — from the environment to the adjustment.',
    'seg-1': 'Housing right on campus, with the school’s residential staff (<em>dorm parents</em>)',
    'seg-2': 'A college-prep curriculum, academic support and ESL (English) depending on the school',

    /* --- Boarding: FAQ --- */
    'hs-faq-h': 'Frequently asked questions <i aria-hidden="true" class="fa-solid fa-circle-question"></i>',
    'faq-q1': 'At what age can I apply?',
    'faq-a1': 'CSA’s High School program is for student-athletes aged <strong>14 to 17</strong>. The best time to start depends on the student’s current school year in Brazil and their academic and athletic goals — something we work out together during the Assessment stage.',
    'faq-q2': 'Do I need an English test?',
    'faq-a2': 'Usually, yes. Many schools ask for a proficiency test such as the <strong>Duolingo English Test</strong> or <strong>TOEFL Junior</strong>. For students still developing the language, schools often provide <strong>ESL</strong> (English as a Second Language) support during the transition. Requirements vary from school to school.',
    'faq-q3': 'Are there scholarships in high school?',
    'faq-a3': 'Some schools offer support such as <strong>financial aid</strong>, <strong>merit aid</strong>, or <strong>athletic aid</strong>, always according to each school’s policy. Whether any aid is available — and how much — depends on academic performance, athletic performance, and the family’s budget. Nothing is guaranteed.',
    'faq-q-custos': 'How much does it cost?',
    'faq-a-custos': 'It varies by school, region and program — tuition, housing and fees are set by each institution. During the <strong>Assessment</strong> stage, we help the family understand the costs and find options that fit their budget.',
    'faq-q-prazos': 'When should I start the process?',
    'faq-a-prazos': 'The sooner, the better. Applications follow each school’s calendar, and starting early leaves time to prepare English, documents and the student’s profile. During the <strong>Assessment</strong>, we map out the ideal timeline for your case together.',
    'faq-q4': 'Does CSA guarantee a spot or a scholarship?',
    'faq-a4': '<strong>No.</strong> CSA never promises a guaranteed spot or scholarship. What we do is guide the family, assess the student’s profile, and connect them with the schools that fit best — giving them the strongest possible chance. The outcome depends on <strong>athletic performance</strong>, <strong>academic performance</strong>, and the <strong>family’s budget</strong>, along with each school’s policy.',
    'faq-q5': 'After high school, can I go on to a college scholarship?',
    'faq-a5': 'Yes. An American high school is the natural runway to what comes next. Students who want to continue to a U.S. university can move on to the <strong>College</strong>, which CSA already offers, building on everything they’ve gained academically and athletically in high school.',

    /* --- Boarding: chamada final --- */
    'hs-cta-h': 'Ready to take the <span class="hl">first step</span>?',
    'hs-cta-p': 'Talk to CSA and discover the American high school path that fits your profile.',

  };

  /* Fusos horários do Brasil — se o visitante NÃO estiver em um deles,
     tratamos como acesso "fora do Brasil" e abrimos em inglês. */
  var BR_TZ = /^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Belem|Manaus|Cuiaba|Campo_Grande|Boa_Vista|Porto_Velho|Rio_Branco|Noronha|Maceio|Araguaina|Santarem|Eirunepe)$/;

  function estaNoBrasil() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (!tz) return null;
      return BR_TZ.test(tz);
    } catch (e) {
      return null;
    }
  }

  // Remove preferência antiga permanente (versões anteriores usavam localStorage),
  // para que a detecção por localização volte a valer a cada visita.
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}

  function detectarIdioma() {
    // A escolha manual vale apenas durante a sessão (sessionStorage);
    // ao reabrir o site, a detecção por localização decide de novo.
    var salvo = null;
    try { salvo = sessionStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (salvo === 'pt' || salvo === 'en') return salvo;

    var brasil = estaNoBrasil();
    if (brasil === true) return 'pt';
    if (brasil === false) return 'en';

    // Fuso indisponível: cai para o idioma do navegador
    var l = (navigator.language || 'pt').toLowerCase();
    return l.indexOf('pt') === 0 ? 'pt' : 'en';
  }

  var elementos = null;
  var tituloPT = document.title;
  var metaDesc = document.querySelector('meta[name="description"]');
  var descPT = metaDesc ? metaDesc.getAttribute('content') : null;

  function aplicar(lang) {
    if (!elementos) {
      elementos = document.querySelectorAll('[data-i18n]');
      // Guarda a versão de origem (PT) na primeira aplicação
      Array.prototype.forEach.call(elementos, function (el) {
        el.setAttribute('data-i18n-pt', el.innerHTML);
      });
    }

    Array.prototype.forEach.call(elementos, function (el) {
      var chave = el.getAttribute('data-i18n');
      if (lang === 'en' && EN[chave] != null) {
        el.innerHTML = EN[chave];
      } else {
        el.innerHTML = el.getAttribute('data-i18n-pt');
      }
    });

    // Título e meta description
    if (lang === 'en') {
      document.title = EN['meta-title'] || tituloPT;
      if (metaDesc && EN['meta-desc']) metaDesc.setAttribute('content', EN['meta-desc']);
    } else {
      document.title = tituloPT;
      if (metaDesc && descPT != null) metaDesc.setAttribute('content', descPT);
    }

    document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'pt-BR');

    // Estado visual dos botões do seletor
    var botoes = document.querySelectorAll('.lang-btn');
    Array.prototype.forEach.call(botoes, function (b) {
      var ativo = b.getAttribute('data-lang') === lang;
      b.classList.toggle('lang-ativa', ativo);
      b.setAttribute('aria-pressed', ativo ? 'true' : 'false');
    });
  }

  // Seletor manual PT | EN
  var botoes = document.querySelectorAll('.lang-btn');
  Array.prototype.forEach.call(botoes, function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-lang');
      try { sessionStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
      aplicar(lang);
    });
  });

  // Estado inicial
  aplicar(detectarIdioma());
})();
