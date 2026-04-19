// ═══ CUSTOM CURSOR ═══
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX; my=e.clientY;
  cursor.style.left=mx+'px'; cursor.style.top=my+'px';
});
function animRing(){
  rx+=(mx-rx)*0.12; ry+=(my-ry)*0.12;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(animRing);
}
animRing();
document.querySelectorAll('a,button').forEach(el=>{
  el.addEventListener('mouseenter',()=>{
    cursor.style.width='20px';cursor.style.height='20px';
    ring.style.width='52px';ring.style.height='52px';ring.style.opacity='0.9';
  });
  el.addEventListener('mouseleave',()=>{
    cursor.style.width='12px';cursor.style.height='12px';
    ring.style.width='36px';ring.style.height='36px';ring.style.opacity='0.6';
  });
});

// ═══ HEADER SCROLL ═══
window.addEventListener('scroll',()=>{
  document.getElementById('header').classList.toggle('scrolled',scrollY>50);
});

// ═══ MOBILE NAV ═══
document.getElementById('burgerBtn').addEventListener('click',()=>{
  document.getElementById('mobileNav').classList.add('open');
});
document.getElementById('closeNav').addEventListener('click',()=>{
  document.getElementById('mobileNav').classList.remove('open');
});
document.querySelectorAll('.mobile-nav a').forEach(a=>{
  a.addEventListener('click',()=>document.getElementById('mobileNav').classList.remove('open'));
});

// ═══ SCROLL REVEAL ═══
const revealObs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');}});
},{threshold:0.1});
document.querySelectorAll('.reveal').forEach(el=>revealObs.observe(el));

// ═══ PRODUCTS GRID ═══
const products = [
  {id:1409894866,name:"Ракета DONIC Waldner Line 600",price:"600",image:"https://images.prom.ua/5767607913_w400_h400_raketa-donic-waldner.jpg",url:"https://prom.ua/p1409894866-raketa-donic-waldner.html"},
  {id:1409938002,name:"Боксёрские перчатки UFC 12oz",price:"1 950",image:"https://images.prom.ua/6585707232_w400_h400_boksyorskie-perchatki-ufc.jpg",url:"https://prom.ua/p1409938002-boksyorskie-perchatki-ufc.html"},
  {id:1401480088,name:"Ролик для пресса",price:"620",image:"https://images.prom.ua/3128832964_w400_h400_rolik-dlya-pressa.jpg",url:"https://prom.ua/p1401480088-rolik-dlya-pressa.html"},
  {id:1465303824,name:"Защита голени и стопы",price:"2 150",image:"https://images.prom.ua/5936244195_w400_h400_zaschita-goleni-i.jpg",url:"https://prom.ua/p1465303824-zaschita-goleni-stopy.html"},
  {id:1465304633,name:"Защита голени и стопы ROOMAIF",price:"1 350",image:"https://images.prom.ua/6801348180_w400_h400_zaschita-goleni-i.jpg",url:"https://prom.ua/p1465304633-zaschita-goleni-stopy.html"},
  {id:1465309495,name:"Защита голени и стопы RDX",price:"1 690",image:"https://images.prom.ua/5936267574_w400_h400_zaschita-goleni-i.jpg",url:"https://prom.ua/p1465309495-zaschita-goleni-stopy.html"},
  {id:1574300656,name:"Защита паха EVERLAST",price:"230",image:"https://images.prom.ua/3641262225_w400_h400_zaschita-paha-everlast.jpg",url:"https://prom.ua/p1574300656-zaschita-paha-everlast.html"},
  {id:1409931246,name:"Боксёрские перчатки TWINS",price:"1 710",image:"https://images.prom.ua/4225928368_w400_h400_boksyorskie-perchatki-twins.jpg",url:"https://prom.ua/p1409931246-boksyorskie-perchatki-twins.html"},
  {id:1423586310,name:"Боксёрские перчатки VENUM",price:"1 100",image:"https://images.prom.ua/3549385832_w400_h400_boksyorskie-perchatki-venum.jpg",url:"https://prom.ua/p1423586310-boksyorskie-perchatki-venum.html"},
  {id:1423588015,name:"Боксёрские перчатки BAD BOY 12oz",price:"1 550",image:"https://images.prom.ua/3147309360_w400_h400_boksyorskie-perchatki-bad.jpg",url:"https://prom.ua/p1423588015-boksyorskie-perchatki-bad.html"},
  {id:1431244428,name:"Детские боксёрские перчатки 6oz",price:"780",image:"https://images.prom.ua/3172289139_w400_h400_detskie-boksyorskie-perchatki.jpg",url:"https://prom.ua/p1431244428-detskie-boksyorskie-perchatki.html"},
  {id:1436495130,name:"Боксёрские перчатки EVERLAST",price:"1 100",image:"https://images.prom.ua/6455602796_w400_h400_boksyorskie-perchatki-everlast.jpg",url:"https://prom.ua/p1436495130-boksyorskie-perchatki-everlast.html"},
  {id:2003640956,name:"Комплект компрессионный GREEN HILL XXL",price:"1 190",image:"https://images.prom.ua/6832991360_w400_h400_komplekt-kompressionnyj-green.jpg",url:"https://prom.ua/p2003640956-komplekt-kompressionnyj-green.html"},
  {id:2601731872,name:"Шорты RDX",price:"680",image:"https://images.prom.ua/6640326058_w400_h400_shorty-rdx.jpg",url:"https://prom.ua/p2601731872-shorty-rdx.html"},
  {id:1757721159,name:"Перчатки для ММА",price:"800",image:"https://images.prom.ua/4230893038_w400_h400_perchatki-dlya-mma.jpg",url:"https://prom.ua/p1757721159-perchatki-dlya-mma.html"},
  {id:2198062822,name:"Перчатки боксёрские RDX",price:"2 400",image:"https://images.prom.ua/6583535248_w400_h400_perchatki-boksyorskie-rdx.jpg",url:"https://prom.ua/p2198062822-perchatki-boksyorskie-rdx.html"},
  {id:2198177040,name:"Перчатки для единоборств RDX",price:"1 990",image:"https://images.prom.ua/5765743306_w400_h400_perchatki-dlya-edinoborstv.jpg",url:"https://prom.ua/p2198177040-perchatki-dlya-edinoborstv.html"},
  {id:2198192778,name:"Перчатки для бокса RDX 14oz",price:"2 400",image:"https://images.prom.ua/7219876379_w400_h400_perchatki-dlya-boksa.jpg",url:"https://prom.ua/p2198192778-perchatki-dlya-boksa.html"},
  {id:1577286585,name:"Перчатки для тхэквондо",price:"450",image:"https://images.prom.ua/6733556344_w400_h400_perchatki-dlya-thekvondo.jpg",url:"https://prom.ua/p1577286585-perchatki-dlya-thekvondo.html"},
  {id:2865550073,name:"Защита голени и стопы RDX",price:"1 690",image:"https://images.prom.ua/6995726020_w400_h400_zaschita-goleni-i.jpg",url:"https://prom.ua/p2865550073-zaschita-goleni-stopy.html"},
  {id:2865552409,name:"Защита голеностопа RDX",price:"1 690",image:"https://images.prom.ua/6995729218_w400_h400_zaschita-golenostopa-rdx.jpg",url:"https://prom.ua/p2865552409-zaschita-golenostopa-rdx.html"},
  {id:2384559366,name:"Перчатки для единоборств",price:"1 730",image:"https://images.prom.ua/6583568223_w400_h400_perchatki-dlya-edinoborstv.jpg",url:"https://prom.ua/p2384559366-perchatki-dlya-edinoborstv.html"},
  {id:2348135995,name:"Боксёрские перчатки RDX",price:"2 400",image:"https://images.prom.ua/6585726426_w400_h400_boksyorskie-perchatki-rdx.jpg",url:"https://prom.ua/p2348135995-boksyorskie-perchatki-rdx.html"},
  {id:2242807702,name:"Перчатки для единоборств RDX",price:"1 990",image:"https://images.prom.ua/6597389628_w400_h400_perchatki-dlya-edinoborstv.jpg",url:"https://prom.ua/p2242807702-perchatki-dlya-edinoborstv.html"},
];

const grid = document.getElementById('productsGrid');
products.forEach((p,i)=>{
  const isNew = i < 4;
  grid.innerHTML += `
    <a href="${p.url}" target="_blank" class="product-card reveal reveal-delay-${(i%4)+1}">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy" onerror="this.src='https://via.placeholder.com/400x400/161616/444?text=EXTREME+SPORT'"/>
        ${isNew ? '<span class="product-badge">Новинка</span>' : ''}
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-footer">
          <div class="product-price">${p.price}<span>₴</span></div>
          <a href="${p.url}" target="_blank" class="btn-buy">→</a>
        </div>
      </div>
    </a>`;
});
// Re-observe new cards
document.querySelectorAll('.product-card.reveal').forEach(el=>revealObs.observe(el));