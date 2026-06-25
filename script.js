const data = {
  ar: {
    dir:'rtl', lang:'ar',
    logoMain:'مركز الدلتا', logoSub:'لطب الأسنان',
    links:['الرئيسية','من نحن','خدماتنا','الأطباء','معرض الصور','المقالات','تواصل معنا'],
    cta:'احجز موعد', mobileCta:'احجز موعد الآن',
    badge:'رعاية أسنانك أولويتنا',
    heroTitle:'ابتسامتك المثالية<br><span>تبدأ من هنا</span>',
    heroDesc:'رعاية أسنان عالمية المستوى بلمسة إنسانية دافئة. من التنظيف الدوري حتى تجميل الابتسامة الكاملة — نحن معك في كل خطوة.',
    btn1:'احجز موعدك الآن', btn2:'اعرف أكثر',
    stat1:'مريض سعيد', stat2:'سنوات خبرة', stat3:'طبيب متخصص',
    fc1:'تقييم المرضى', fc2:'عمليات ناجحة', fc2v:'+12,000 عملية',
    fc3:'معتمد دولياً', fc3v:'ISO 9001', burger:'القائمة'
  },
  en: {
    dir:'ltr', lang:'en',
    logoMain:'Delta Center', logoSub:'Dental Clinic',
    links:['Home','About Us','Services','Doctors','Gallery','Blog','Contact'],
    cta:'Book Appointment', mobileCta:'Book Now',
    badge:'Your Smile Is Our Priority',
    heroTitle:'Your Perfect Smile<br><span>Starts Here</span>',
    heroDesc:'World-class dental care with a gentle touch. From routine cleanings to full smile makeovers — we\'ve got you covered every step of the way.',
    btn1:'Book Appointment', btn2:'Learn More',
    stat1:'Happy Patients', stat2:'Years Experience', stat3:'Specialist Doctors',
    fc1:'Patient Rating', fc2:'Successful Ops', fc2v:'+12,000 Ops',
    fc3:'Internationally Certified', fc3v:'ISO 9001', burger:'Menu'
  }
};

let currentLang = 'ar';

function setLang(lang) {
  currentLang = lang;
  const d = data[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = d.dir;
  document.body.className = lang === 'en' ? 'en' : '';
  document.getElementById('logoMain').textContent = d.logoMain;
  document.getElementById('logoSub').textContent = d.logoSub;
  document.getElementById('ctaText').textContent = d.cta;
  document.getElementById('mobileCta').textContent = d.mobileCta;
  document.getElementById('badgeText').textContent = d.badge;
  document.getElementById('heroTitle').innerHTML = d.heroTitle;
  document.getElementById('heroDesc').textContent = d.heroDesc;
  document.getElementById('btn1Text').textContent = d.btn1;
  document.getElementById('btn2Text').textContent = d.btn2;
  document.getElementById('stat1').textContent = d.stat1;
  document.getElementById('stat2').textContent = d.stat2;
  document.getElementById('stat3').textContent = d.stat3;
  document.getElementById('fc1Label').textContent = d.fc1;
  document.getElementById('fc2Label').textContent = d.fc2;
  document.getElementById('fc2Val').textContent = d.fc2v;
  document.getElementById('fc3Label').textContent = d.fc3;
  document.getElementById('fc3Val').textContent = d.fc3v;
  document.getElementById('burger').setAttribute('aria-label', d.burger);
  const labels = document.querySelectorAll('.link-label');
  labels.forEach((el,i) => { if(d.links[i]) el.textContent = d.links[i]; });
  document.getElementById('btnAr').classList.toggle('active', lang==='ar');
  document.getElementById('btnEn').classList.toggle('active', lang==='en');

  const about = {
    ar: {
      label:'عن عيادتنا',
      title:'رعاية أسنان احترافية<br>بلمسة إنسانية دافئة.',
      desc:'في مركزنا، نجمع بين أحدث تقنيات طب الأسنان ونهج رحيم ومتفهم لنوفر لك ولعائلتك أعلى مستويات الرعاية في بيئة مريحة وهادئة.',
      btn:'اعرف أكثر عنا', arrowClass:'fa-arrow-left', badgeLbl:'سنة خبرة'
    },
    en: {
      label:'ABOUT OUR CLINIC',
      title:'Professional Dental Care<br>with a Gentle Touch.',
      desc:'At our clinic, we combine advanced dental technology with a compassionate approach to provide you and your family with the highest quality care in a relaxing environment.',
      btn:'Learn More About Us', arrowClass:'fa-arrow-right', badgeLbl:'Years Experience'
    }
  };
  const a = about[lang];
  document.getElementById('aboutLabel').textContent = a.label;
  document.getElementById('aboutTitle').innerHTML = a.title;
  document.getElementById('aboutDesc').textContent = a.desc;
  document.getElementById('aboutBtn').textContent = a.btn;
  document.getElementById('badgeLbl').textContent = a.badgeLbl;
  const arr = document.getElementById('aboutArrow');
  arr.className = 'fa-solid ' + a.arrowClass;
}

function setActive(el) {
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  el.classList.add('active');
  const r = el.getBoundingClientRect();
  const rip = document.createElement('div');
  rip.className = 'ripple';
  rip.style.left = (r.width/2)+'px';
  rip.style.top = (r.height/2)+'px';
  el.appendChild(rip);
  setTimeout(()=>rip.remove(),600);
}

function mobileActive(el) {
  document.querySelectorAll('.mobile-menu a').forEach(a=>a.classList.remove('active'));
  el.classList.add('active');
}

function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const burger = document.getElementById('burger');
  menu.classList.toggle('open');
  burger.classList.toggle('open');
}

window.addEventListener('scroll', () => {
  document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 30);
});

document.addEventListener('click', e => {
  const menu = document.getElementById('mobileMenu');
  const burger = document.getElementById('burger');
  if (menu.classList.contains('open') && !menu.contains(e.target) && !burger.contains(e.target)) {
    menu.classList.remove('open');
    burger.classList.remove('open');
  }
});