/* ============================================================
   PARTIQ — SHARED JAVASCRIPT
   ============================================================ */

// ── NAV TOGGLE ──
function toggleMenu() {
  document.querySelector('.mob-menu')?.classList.toggle('open');
}

// ── PHONE MODEL LIST ──
const PHONES = [
  'iPhone 15 Pro Max','iPhone 15 Pro','iPhone 15','iPhone 14 Pro Max','iPhone 14 Pro',
  'iPhone 14','iPhone 13 Pro Max','iPhone 13 Pro','iPhone 13','iPhone 12 Pro','iPhone 12',
  'iPhone 11 Pro','iPhone 11','iPhone SE 2022',
  'Samsung Galaxy S24 Ultra','Samsung Galaxy S24','Samsung Galaxy S23','Samsung Galaxy S22',
  'Samsung Galaxy A54','Samsung Galaxy A52','Samsung Galaxy A32','Samsung Galaxy A12',
  'Samsung Galaxy M32','Samsung Galaxy M21','Samsung Galaxy F23','Samsung Galaxy F41',
  'Redmi Note 12 Pro+','Redmi Note 12 Pro','Redmi Note 12','Redmi Note 11 Pro',
  'Redmi Note 11','Redmi Note 10 Pro','Redmi Note 10','Redmi Note 9 Pro','Redmi Note 9',
  'Redmi 12','Redmi 10','Redmi 9A','Redmi A2',
  'POCO X6 Pro','POCO X5 Pro','POCO X4 Pro','POCO X3 Pro','POCO M5','POCO M4 Pro',
  'OnePlus 12','OnePlus 11','OnePlus 10T','OnePlus 10 Pro','OnePlus 9 Pro','OnePlus 9',
  'OnePlus Nord 3','OnePlus Nord 2T','OnePlus Nord CE 3','OnePlus Nord CE 2','OnePlus Nord',
  'Realme GT 5','Realme GT 2 Pro','Realme 11 Pro+','Realme 11 Pro','Realme 10 Pro',
  'Realme 9 Pro+','Realme 9 Pro','Realme 8 Pro','Realme Narzo 60','Realme Narzo 50','Realme C55','Realme C31',
  'Vivo V29 Pro','Vivo V29','Vivo V27 Pro','Vivo V27','Vivo V23','Vivo Y100','Vivo Y73','Vivo T2 Pro','Vivo T1',
  'OPPO Reno 10 Pro+','OPPO Reno 10 Pro','OPPO Reno 10','OPPO Reno 8','OPPO F23','OPPO F21 Pro','OPPO A96',
  'Motorola Edge 40 Pro','Motorola Edge 40','Motorola G84','Motorola G73','Motorola G62','Motorola G52',
];

function setupAutocomplete(inputId, listId, onSelect) {
  const input = document.getElementById(inputId);
  const list  = document.getElementById(listId);
  if (!input || !list) return;
  input.addEventListener('input', () => {
    const val = input.value.toLowerCase().trim();
    list.innerHTML = '';
    if (val.length < 2) { list.classList.remove('open'); return; }
    const matches = PHONES.filter(p => p.toLowerCase().includes(val)).slice(0, 8);
    if (!matches.length) { list.classList.remove('open'); return; }
    matches.forEach(m => {
      const d = document.createElement('div');
      d.className = 'ac-item';
      d.textContent = m;
      d.onclick = () => {
        input.value = m;
        list.classList.remove('open');
        if (onSelect) onSelect(m);
      };
      list.appendChild(d);
    });
    list.classList.add('open');
  });
  document.addEventListener('click', e => {
    if (!e.target.closest(`#${inputId}`) && !e.target.closest(`#${listId}`))
      list.classList.remove('open');
  });
}

// ── PARTS DATABASE ──
const PARTS_DB = {
  display: {
    label:'Display / Screen', labor:350,
    parts:[
      { name:'Original AMOLED Display', quality:'original', risk:'green', riskLabel:'🟢 Safe – Original', price:2200, market:2450, diff:'Hard', diy:false, desc:'OEM AMOLED display with full touch accuracy and colour fidelity. Best long-term choice.' },
      { name:'Compatible IPS Display',  quality:'compatible',risk:'yellow',riskLabel:'🟡 Medium – Compatible',price:1150,market:1350,diff:'Hard',diy:false,desc:'Third-party IPS panel. Good quality, slight colour difference vs original.' },
      { name:'Budget LCD Replacement',  quality:'budget',   risk:'red',   riskLabel:'🔴 Risky – Budget',   price:600, market:800, diff:'Hard',diy:false,desc:'May have touch sensitivity issues or low brightness. Higher failure rate.' },
    ]
  },
  battery:{ label:'Battery',labor:150,parts:[
    {name:'Original OEM Battery',quality:'original',risk:'green',riskLabel:'🟢 Safe – Original',price:1100,market:1300,diff:'Easy',diy:true,desc:'Full mAh rating, safe chemistry, long lifespan.'},
    {name:'Grade-A Compatible Battery',quality:'compatible',risk:'yellow',riskLabel:'🟡 Medium – Compatible',price:620,market:750,diff:'Easy',diy:true,desc:'90–95% original capacity. Good value.'},
    {name:'Budget Battery',quality:'budget',risk:'red',riskLabel:'🔴 Risky – Budget',price:260,market:400,diff:'Easy',diy:true,desc:'Overstated mAh, swelling risk. Avoid for daily drivers.'},
  ]},
  back:{ label:'Back Glass',labor:200,parts:[
    {name:'Original Back Glass',quality:'original',risk:'green',riskLabel:'🟢 Safe – Original',price:800,market:950,diff:'Medium',diy:true,desc:'Exact OEM fit, original texture and colour match.'},
    {name:'Compatible Back Cover',quality:'compatible',risk:'yellow',riskLabel:'🟡 Medium – Compatible',price:380,market:500,diff:'Medium',diy:true,desc:'Good fit, slight texture difference possible.'},
    {name:'Budget Back Panel',quality:'budget',risk:'red',riskLabel:'🔴 Risky – Budget',price:160,market:300,diff:'Medium',diy:true,desc:'Thin plastic, visible seams, poor finish.'},
  ]},
  charging:{ label:'Charging Port',labor:400,parts:[
    {name:'Original Charging Port',quality:'original',risk:'green',riskLabel:'🟢 Safe – Original',price:600,market:750,diff:'Hard',diy:false,desc:'Full fast-charge support, OEM connector quality.'},
    {name:'Compatible Charging Port',quality:'compatible',risk:'yellow',riskLabel:'🟡 Medium – Compatible',price:330,market:420,diff:'Hard',diy:false,desc:'Works well, may not hit peak fast-charge speeds.'},
    {name:'Budget Charging Port',quality:'budget',risk:'red',riskLabel:'🔴 Risky – Budget',price:140,market:250,diff:'Hard',diy:false,desc:'Loose fit, slow charging risk, early failure.'},
  ]},
  camera:{ label:'Camera Module',labor:500,parts:[
    {name:'Original Camera Module',quality:'original',risk:'green',riskLabel:'🟢 Safe – Original',price:1800,market:2100,diff:'Hard',diy:false,desc:'OEM sensor, full MP, autofocus and stabilisation.'},
    {name:'Compatible Camera',quality:'compatible',risk:'yellow',riskLabel:'🟡 Medium – Compatible',price:920,market:1150,diff:'Hard',diy:false,desc:'Good image quality, limited portrait features.'},
    {name:'Budget Camera',quality:'budget',risk:'red',riskLabel:'🔴 Risky – Budget',price:380,market:600,diff:'Hard',diy:false,desc:'Low MP, poor low-light. Not for photography users.'},
  ]},
  speaker:{ label:'Speaker / Mic',labor:250,parts:[
    {name:'Original Speaker Unit',quality:'original',risk:'green',riskLabel:'🟢 Safe – Original',price:440,market:550,diff:'Medium',diy:false,desc:'Tuned to original audio profile. Clear and loud.'},
    {name:'Compatible Speaker',quality:'compatible',risk:'yellow',riskLabel:'🟡 Medium – Compatible',price:240,market:320,diff:'Medium',diy:false,desc:'Good audio, slightly different sound signature.'},
    {name:'Budget Speaker',quality:'budget',risk:'red',riskLabel:'🔴 Risky – Budget',price:95,market:180,diff:'Medium',diy:false,desc:'Low quality, rattles at high volume.'},
  ]},
  button:{ label:'Button Set',labor:180,parts:[
    {name:'Original Button Set',quality:'original',risk:'green',riskLabel:'🟢 Safe – Original',price:290,market:400,diff:'Medium',diy:true,desc:'Exact tactile feel as original.'},
    {name:'Compatible Buttons',quality:'compatible',risk:'yellow',riskLabel:'🟡 Medium – Compatible',price:150,market:220,diff:'Medium',diy:true,desc:'Works correctly, slightly different click feel.'},
    {name:'Budget Buttons',quality:'budget',risk:'red',riskLabel:'🔴 Risky – Budget',price:55,market:120,diff:'Medium',diy:true,desc:'Loose or sticky feel, short lifespan.'},
  ]},
};

// ── BASE PRICES for resell ──
const BASE_PRICES = {
  'iphone 15 pro max':95000,'iphone 15 pro':80000,'iphone 15':65000,
  'iphone 14 pro max':75000,'iphone 14 pro':62000,'iphone 14':50000,
  'iphone 13 pro max':62000,'iphone 13 pro':52000,'iphone 13':42000,
  'iphone 12 pro':35000,'iphone 12':28000,'iphone 11':20000,'iphone se 2022':22000,
  'samsung galaxy s24 ultra':80000,'samsung galaxy s24':55000,'samsung galaxy s23':42000,'samsung galaxy s22':32000,
  'samsung galaxy a54':22000,'samsung galaxy a52':18000,'samsung galaxy a32':12000,'samsung galaxy m32':10000,'samsung galaxy a12':7500,
  'redmi note 12 pro+':18000,'redmi note 12 pro':15000,'redmi note 12':12000,'redmi note 11 pro':14000,
  'redmi note 11':10000,'redmi note 10 pro':12000,'redmi note 10':9000,'redmi note 9':7000,
  'poco x6 pro':22000,'poco x5 pro':18000,'poco x4 pro':15000,'poco x3 pro':12000,'poco m5':10000,
  'oneplus 12':48000,'oneplus 11':38000,'oneplus 10t':28000,'oneplus 10 pro':32000,'oneplus 9 pro':28000,'oneplus 9':22000,
  'oneplus nord 3':22000,'oneplus nord 2t':18000,'oneplus nord ce 3':16000,'oneplus nord ce 2':14000,'oneplus nord':12000,
  'realme gt 5':28000,'realme gt 2 pro':22000,'realme 11 pro+':20000,'realme 11 pro':18000,'realme 9 pro+':16000,'realme 9 pro':14000,'realme 8 pro':12000,
  'vivo v29 pro':28000,'vivo v29':24000,'vivo v27 pro':22000,'vivo v27':20000,'vivo v23':16000,'vivo t2 pro':18000,
  'oppo reno 10 pro+':32000,'oppo reno 10 pro':28000,'oppo reno 10':24000,'oppo reno 8':20000,'oppo f23':18000,
  'motorola edge 40 pro':32000,'motorola edge 40':22000,'motorola g84':14000,'motorola g73':12000,
};
function getBasePrice(name) {
  const k = name.toLowerCase().trim();
  for (const [key,val] of Object.entries(BASE_PRICES)) {
    if (k.includes(key)||key.includes(k)) return val;
  }
  if (k.includes('iphone')) return 35000;
  if (k.includes('samsung')&&(k.includes(' s')||k.includes('ultra'))) return 38000;
  if (k.includes('samsung')) return 13000;
  if (k.includes('redmi')||k.includes('poco')||k.includes('xiaomi')) return 11000;
  if (k.includes('oneplus')) return 22000;
  if (k.includes('realme')) return 12000;
  if (k.includes('vivo')) return 13000;
  if (k.includes('oppo')) return 14000;
  if (k.includes('motorola')) return 13000;
  return 12000;
}

// ── SERVICE CENTERS DATA ──
const SERVICE_CENTERS = [
  {brand:'apple',brandLabel:'Apple',name:'Apple Service – Janakpuri',city:'delhi',address:'212, 2nd Floor, Janakpuri District Centre, New Delhi 110058',phone:'+91 11 4235 1059',rating:4.4,reviews:103,hours:'Mon–Sun 9AM–7:30PM',lat:28.6299,lng:77.0817},
  {brand:'apple',brandLabel:'Apple',name:'iCare – Vasant Square Mall',city:'delhi',address:'LG 16, Vasant Square Mall, Vasant Kunj, New Delhi 110070',phone:'+91 8071 327 002',rating:4.3,reviews:1086,hours:'Mon–Sat 10:30AM–6:30PM',lat:28.5249,lng:77.1566},
  {brand:'apple',brandLabel:'Apple',name:'Tresor Apple Service – Saket',city:'delhi',address:'Shop 144, South Court Mall, Saket, New Delhi 110017',phone:'+91 88002 93055',rating:4.0,reviews:607,hours:'Mon–Sat 10AM–6PM',lat:28.5284,lng:77.2202},
  {brand:'samsung',brandLabel:'Samsung',name:'Samsung – IT World, OMR',city:'chennai',address:'Sri Vidya Avenue, Rajiv Gandhi Salai, Chennai 600097',phone:'+91 95666 70277',rating:4.7,reviews:234,hours:'Mon–Sun 10AM–9PM',lat:12.9350,lng:80.2332},
  {brand:'samsung',brandLabel:'Samsung',name:'Samsung – Ascent Enterprise',city:'chennai',address:'784 Anna Salai, Nandanam, Chennai 600035',phone:'+91 44 4208 1188',rating:4.4,reviews:619,hours:'Mon–Sun 10AM–8PM',lat:13.0284,lng:80.2355},
  {brand:'samsung',brandLabel:'Samsung',name:'Samsung – Andheri East',city:'mumbai',address:'Samsung Service Center Rd, J B Nagar, Andheri East, Mumbai 400059',phone:'+91 1800 40 7267',rating:4.1,reviews:180,hours:'Mon–Sat 10AM–7PM',lat:19.1127,lng:72.8664},
  {brand:'xiaomi',brandLabel:'Xiaomi / Redmi',name:'Mi Exclusive – Jayanagar',city:'bangalore',address:'10th B Main Rd, 4th Block, Jayanagar, Bengaluru 560011',phone:'+91 89041 68883',rating:4.8,reviews:31,hours:'Mon–Sat 10:30AM–7PM',lat:12.9284,lng:77.5857},
  {brand:'xiaomi',brandLabel:'Xiaomi / Redmi',name:'Mi Exclusive – Marathahalli',city:'bangalore',address:'Gowrasri Arcade, Marathahalli ORR, Bengaluru 560037',phone:'+91 89048 72481',rating:4.6,reviews:92,hours:'Mon–Sun 10:30AM–7PM',lat:12.9658,lng:77.7018},
  {brand:'xiaomi',brandLabel:'Xiaomi / Redmi',name:'Mi Authorised – Yelahanka',city:'bangalore',address:'MIG Sector B, Yelahanka New Town, Bengaluru 560064',phone:'+91 80 4141 1689',rating:4.5,reviews:1055,hours:'Mon–Sat 9:30AM–7:30PM',lat:13.0984,lng:77.5776},
  {brand:'oneplus',brandLabel:'OnePlus',name:'OnePlus Exclusive – Himayatnagar',city:'hyderabad',address:'Street No.18, Gagan Mahal, Himayatnagar, Hyderabad 500029',phone:'+91 73860 26611',rating:3.9,reviews:4281,hours:'Mon–Sun 10AM–7PM (Thu closed)',lat:17.4057,lng:78.4799},
  {brand:'oneplus',brandLabel:'OnePlus',name:'OnePlus Exclusive – Madhapur',city:'hyderabad',address:'Suraj Trade Center, Rohini Layout Rd, Madhapur, Hyderabad 500081',phone:'+91 77026 81045',rating:4.0,reviews:2413,hours:'Mon–Sun 10AM–7PM (Thu closed)',lat:17.4509,lng:78.3822},
  {brand:'oneplus',brandLabel:'OnePlus',name:'OnePlus Authorised – Kukatpally',city:'hyderabad',address:'NYR Chamber, KPHB Phase 1, Kukatpally, Hyderabad 500072',phone:'+91 92462 74274',rating:4.6,reviews:2376,hours:'Mon–Sat 10AM–7PM',lat:17.4928,lng:78.4028},
  {brand:'oppo',brandLabel:'OPPO',name:'OPPO – MG Road, Pune',city:'pune',address:'Aurora Towers, MG Road, Camp, Pune 411001',phone:'+91 96079 56555',rating:3.6,reviews:296,hours:'Mon–Sat 9:30AM–6PM',lat:18.5182,lng:73.8788},
  {brand:'oppo',brandLabel:'OPPO',name:'OPPO – Sadashiv Peth, Pune',city:'pune',address:'Vidhyadhar Heights, Laxmi Rd, Sadashiv Peth, Pune 411030',phone:'+91 89562 67145',rating:3.8,reviews:622,hours:'Mon–Sat 9:30AM–6PM',lat:18.5134,lng:73.8453},
  {brand:'realme',brandLabel:'Realme',name:'Realme – Koramangala',city:'bangalore',address:'1st Floor, 80 Feet Rd, Koramangala 4th Block, Bengaluru 560034',phone:'+91 1800 102 2777',rating:4.2,reviews:310,hours:'Mon–Sat 10AM–7PM',lat:12.9352,lng:77.6245},
  {brand:'vivo',brandLabel:'Vivo',name:'Vivo – Begumpet',city:'hyderabad',address:'Road No.1, Begumpet, Hyderabad 500016',phone:'+91 1800 208 4888',rating:4.0,reviews:190,hours:'Mon–Sat 10AM–7PM',lat:17.4412,lng:78.4636},
  {brand:'samsung',brandLabel:'Samsung',name:'Samsung – Purasaiwakkam',city:'chennai',address:'40/20 Alagappa Rd, Purasaiwakkam, Chennai 600084',phone:'+91 63806 69610',rating:4.3,reviews:418,hours:'Mon–Sat 10AM–8PM',lat:13.0813,lng:80.2509},
  {brand:'vivo',brandLabel:'Vivo',name:'Vivo – Andheri West',city:'mumbai',address:'4 DN Road, Andheri West, Mumbai 400058',phone:'+91 1800 208 4888',rating:4.1,reviews:210,hours:'Mon–Sat 10AM–7PM',lat:19.1360,lng:72.8296},
];

// ── TOAST ──
function showToast(msg) {
  let t = document.getElementById('globalToast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'globalToast';
    t.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#1c1c28;border:1px solid #ff6b2b;color:#eeeef5;padding:12px 24px;border-radius:50px;font-size:14px;font-weight:600;z-index:9999;opacity:0;transition:opacity 0.3s';
    document.body.appendChild(t);
  }
  t.textContent = msg; t.style.opacity = 1;
  setTimeout(() => t.style.opacity = 0, 2800);
}
