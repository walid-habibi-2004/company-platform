// script.js
// Sample data, filtering and simple navigation for the prototype.

const sampleCompanies = [
  { id:1, name:'Atlas Plastics', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjaJClADsxW4ohq-B0wmHwLMG-wkALQD-aWA&s', price:299, sector:'Plastics Manufacturing', country:'Morocco', market:'Private', description:'Leading manufacturer of plastic polymers and resins for industrial use.', news:['Expanded production capacity','New recycling initiative'], needs:['Raw material suppliers','Energy efficiency upgrades'] },
  { id:2, name:'Maghreb Packaging', logo:'https://upload.wikimedia.org/wikipedia/en/2/21/Maghreb_Emballage_%28logo%29.png', price:199, sector:'Cardboard & Packaging', country:'Morocco', market:'Private', description:'Specialized in cardboard boxes and packaging solutions for food industry.', news:['Launched eco-friendly line','Partnership with local farms'], needs:['Paper suppliers','Automation equipment'] },
  { id:3, name:'Sahara Chemicals', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRppfxuj584veal10zPFjcI77bpSD6Pw5lPGw&s', price:399, sector:'Chemical Materials', country:'Tunisia', market:'Public', description:'Producer of industrial chemicals and solvents for manufacturing.', news:['ISO certification achieved','Export volume increased'], needs:['Regulatory compliance','Waste management'] },
  { id:4, name:'North Africa Metals', logo:'https://northafrica-holding.com/wp-content/uploads/2022/06/WhatsApp-Image-2025-09-26-at-10.01.48.jpeg', price:249, sector:'Industrial Metals', country:'Algeria', market:'Private', description:'Supplier of steel and aluminum for construction and manufacturing.', news:['New alloy development','Market expansion'], needs:['Mining partnerships','Quality control labs'] },
  { id:5, name:'Casablanca Polymer', logo:'https://smets.ma/wp-content/uploads/2023/08/logo-maris-polymers-1.png', price:499, sector:'Plastics Manufacturing', country:'Morocco', market:'Public', description:'High-grade polymer production for automotive and electronics.', news:['R&D center opened','Patent filed'], needs:['Skilled engineers','Equipment maintenance'] },
  { id:6, name:'Tunisian Raw Supply', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS24g4vqLU_xeOzLON9bwn3MYkAryx7jNOe9Q&s', price:349, sector:'Raw Materials Supply', country:'Tunisia', market:'Public', description:'Comprehensive raw materials distribution for industrial clients.', news:['Warehouse expansion','Digital inventory system'], needs:['Logistics partners','Supply chain software'] },
  { id:7, name:'Egyptian Cardboard', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHf4WV5_ZOKYXiafPnLOib5sFOhK1_tUOp_A&s', price:219, sector:'Cardboard & Packaging', country:'Egypt', market:'Private', description:'Sustainable cardboard manufacturing for packaging industry.', news:['Green certification','New product line'], needs:['Recycling programs','Market research'] },
  { id:8, name:'Algerian Chemicals', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ2EFK_iO6uxzR9sh_OMtvp_DG7LSeBgdERg&s', price:289, sector:'Chemical Materials', country:'Algeria', market:'Private', description:'Specialty chemicals for textile and food processing industries.', news:['Joint venture announced','Production optimized'], needs:['Raw material sourcing','Environmental permits'] },
  { id:9, name:'Moroccan Metals Corp', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcW5Cj9o-phgPAdlb1xiWdSD7hQ95AfOBhjA&s', price:259, sector:'Industrial Metals', country:'Morocco', market:'Public', description:'Steel and metal fabrication for construction projects.', news:['Government contract won','Capacity upgrade'], needs:['Heavy machinery','Worker training'] },
  { id:10, name:'Tunisia Construction', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf9Gr-zhOYlbUxf0s0ERFbg7aGLmTLSilwBA&s', price:329, sector:'Construction Materials', country:'Tunisia', market:'Private', description:'Supplier of cement, aggregates, and building materials.', news:['New quarry opened','Export to Europe'], needs:['Transportation fleet','Quality testing'] },
  { id:11, name:'Egypt Textile Raw', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8IXNRrxkcvp5FPGmntrfiY56vzbvebJgXSg&s', price:189, sector:'Textile Raw Materials', country:'Egypt', market:'Private', description:'Cotton and synthetic fibers for textile manufacturing.', news:['Organic certification','Price stabilization'], needs:['Farm cooperatives','Processing equipment'] },
  { id:12, name:'Algeria Food Ingredients', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnrKXjoQv7Y7v7-3ZV1Npi0voXhGzXx6zDCw&s', price:279, sector:'Food Processing Ingredients', country:'Algeria', market:'Public', description:'Natural additives and preservatives for food industry.', news:['New flavor extracts','Halal certification'], needs:['Research labs','Distribution network'] },
  { id:13, name:'Morocco Plastics Ltd', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTu1RqCt8Szu4ypEWgYjwdT3No7y2svL1weg&s', price:359, sector:'Plastics Manufacturing', country:'Morocco', market:'Private', description:'Injection molding and plastic component production.', news:['Automation implemented','Energy savings'], needs:['Plastic recyclers','Design software'] },
  { id:14, name:'Tunisia Packaging', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFZUyOJow4JWzNHDQODIgRu9CBtSzlEGNEtA&s', price:229, sector:'Cardboard & Packaging', country:'Tunisia', market:'Private', description:'Custom packaging solutions for pharmaceuticals.', news:['Sterile packaging line','Client base expanded'], needs:['Printing technology','Regulatory experts'] },
  { id:15, name:'Egypt Chemical Supply', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn04O4jpQ_a2O_a4zch5YKN89MsAC6iiggQg&s', price:419, sector:'Chemical Materials', country:'Egypt', market:'Public', description:'Bulk chemicals for industrial and agricultural use.', news:['Safety protocols updated','Volume discount program'], needs:['Storage facilities','Hazard training'] },
  { id:16, name:'Algeria Metals', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRctJMfhh4AgCxNsqJYVYYfP-wJNwk84h8C6w&s', price:309, sector:'Industrial Metals', country:'Algeria', market:'Private', description:'Aluminum and copper processing for electronics.', news:['New smelting plant','Export incentives'], needs:['Power supply','Environmental monitoring'] },
  { id:17, name:'Morocco Raw Materials', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDa-fAkoy_0XvnP9xps7bhPz6_3Dl4_3IGwA&s', price:249, sector:'Raw Materials Supply', country:'Morocco', market:'Private', description:'Aggregated supply of industrial raw materials.', news:['Online ordering platform','Inventory optimization'], needs:['Supplier networks','Data analytics'] },
  { id:18, name:'Tunisia Construction Mat', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZjsPn8ruIqvxsz707YVd_qXC1ObdYiW5vKQ&s', price:199, sector:'Construction Materials', country:'Tunisia', market:'Public', description:'Gypsum boards and insulation materials.', news:['Sustainable sourcing','Product innovation'], needs:['Mining licenses','Transportation'] },
  { id:19, name:'Egypt Textile Fibers', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfGbErJBWsAu9Qy3TRD31tsYwuiFQqAl_6AQ&s', price:379, sector:'Textile Raw Materials', country:'Egypt', market:'Private', description:'Specialty fibers for high-performance textiles.', news:['R&D collaboration','Market share growth'], needs:['Technical expertise','Quality assurance'] },
  { id:20, name:'Algeria Food Additives', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmGUR8EnjGfpxsKS0lDr5YiUNqDAe4TF_-Og&s', price:269, sector:'Food Processing Ingredients', country:'Algeria', market:'Private', description:'Natural colorants and stabilizers for food.', news:['Organic range launched','International standards'], needs:['Sourcing partners','Lab equipment'] },
  { id:21, name:'Morocco Plastics Corp', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpkt-nRbNq2b6Z7h0M_9ju0JthnWMTmzhStw&s', price:339, sector:'Plastics Manufacturing', country:'Morocco', market:'Public', description:'PVC and polyethylene pipe manufacturing.', news:['Infrastructure projects','Cost reduction'], needs:['Raw polymer suppliers','Extrusion machines'] },
  { id:22, name:'Tunisia Cardboard', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhWVP_1_VH9ixCS536BgAX5FIkuCsSlAaAng&s', price:299, sector:'Cardboard & Packaging', country:'Tunisia', market:'Private', description:'Corrugated cardboard for shipping and display.', news:['Digital printing added','E-commerce boom'], needs:['Paper mills','Design software'] },
  { id:23, name:'Egypt Industrial Chem', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi0veDSk6UO25LEXoGYL7mC-Y-81g98RKPcw&s', price:389, sector:'Chemical Materials', country:'Egypt', market:'Public', description:'Fertilizers and pesticides for agriculture.', news:['Sustainable practices','Government subsidies'], needs:['Research partnerships','Distribution channels'] },
  { id:24, name:'Algeria Steel Works', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLB6e124kRrfwqtiiBGCnUvsSdvgO890SMJA&s', price:209, sector:'Industrial Metals', country:'Algeria', market:'Private', description:'Steel rebar and structural steel production.', news:['Capacity expansion','Quality awards'], needs:['Iron ore suppliers','Rolling mills'] },
  { id:25, name:'Morocco Construction', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3zBKfDoH6D1nYisFg52LqZY8IPVN8nOXdIw&s', price:449, sector:'Construction Materials', country:'Morocco', market:'Public', description:'Concrete and masonry supplies for building.', news:['Smart city projects','Carbon footprint reduction'], needs:['Cement plants','Logistics optimization'] },
  { id:26, name:'Tunisia Textile Raw', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq3nx9Pg8Cax-ykX6Bv3FP_xKyTQ95xEI69g&s', price:179, sector:'Textile Raw Materials', country:'Tunisia', market:'Private', description:'Wool and synthetic blends for clothing.', news:['Fair trade certification','Export growth'], needs:['Sheep farmers','Dye suppliers'] },
  { id:27, name:'Egypt Food Ingredients', logo:'https://img.freepik.com/free-vector/cleopatra-logo-design-template_23-2150127774.jpg?semt=ais_rp_progressive&w=740&q=80', price:319, sector:'Food Processing Ingredients', country:'Egypt', market:'Private', description:'Spices and flavor enhancers for food industry.', news:['Heritage recipes revived','Global distribution'], needs:['Organic farms','Packaging specialists'] },
  { id:28, name:'Algeria Plastics', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj_1GpIsz4PgwNOhlUVlDN2rP3TXeU_uGdww&s', price:239, sector:'Plastics Manufacturing', country:'Algeria', market:'Private', description:'Plastic bottles and containers manufacturing.', news:['Bottle recycling program','Design innovation'], needs:['PET suppliers','Molding technology'] },
  { id:29, name:'Morocco Chemicals', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfra0AnTV_HZoPXdfECy-wUtqFpgJPdo8HDw&s', price:289, sector:'Chemical Materials', country:'Morocco', market:'Private', description:'Adhesives and sealants for industrial applications.', news:['New formulations','Safety improvements'], needs:['Chemical engineers','Testing facilities'] },
  { id:30, name:'Tunisia Metals', logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZSO8XDBHFCBI6P3VMlnDKey6hcMuqjdxkYg&s', price:349, sector:'Industrial Metals', country:'Tunisia', market:'Public', description:'Zinc and brass for plumbing and electronics.', news:['Alloy development','Export markets'], needs:['Mining operations','Refining equipment'] }
];

const USER_COMPANIES_STORAGE_KEY = 't5-user-companies';
const USERS_STORAGE_KEY = 't5-users';

function getUserCompanies(){
  try{
    const raw = localStorage.getItem(USER_COMPANIES_STORAGE_KEY);
    if(!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  }catch(_err){
    return [];
  }
}

function getAllCompanies(){
  return [...sampleCompanies, ...getUserCompanies()];
}

function findCompanyById(id){
  return getAllCompanies().find((c) => c.id === id);
}

function saveUserCompany(company){
  const companies = getUserCompanies();
  companies.unshift(company);
  localStorage.setItem(USER_COMPANIES_STORAGE_KEY, JSON.stringify(companies));
}

function getUsers(){
  try{
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if(!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  }catch(_err){
    return [];
  }
}

function saveUser(user){
  const users = getUsers();
  users.unshift(user);
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

/* ----------------- Helpers ----------------- */
function $id(id){return document.getElementById(id)}
function qs(sel){return document.querySelector(sel)}
function getCompanyRating(company){
  // Use explicit rating when available, otherwise generate a stable demo rating.
  if(typeof company.rating === 'number') return company.rating.toFixed(1);
  const generated = 3.5 + ((company.id % 15) / 10);
  return generated.toFixed(1);
}

function downloadCompanyPdf(company){
  const jsPdfLib = window.jspdf;
  if(!jsPdfLib || !jsPdfLib.jsPDF){
    alert('PDF library failed to load. Please refresh and try again.');
    return;
  }

  const doc = new jsPdfLib.jsPDF();
  const pageHeight = doc.internal.pageSize.height;
  const marginX = 14;
  const lineHeight = 7;
  let y = 20;

  function ensureSpace(extra = lineHeight){
    if(y + extra > pageHeight - 16){
      doc.addPage();
      y = 20;
    }
  }

  function writeLine(text, options = {}){
    ensureSpace();
    doc.setFont('helvetica', options.bold ? 'bold' : 'normal');
    doc.text(String(text), marginX, y);
    y += lineHeight;
  }

  function writeWrapped(label, value){
    writeLine(label, { bold: true });
    const wrapped = doc.splitTextToSize(String(value || '-'), 180);
    wrapped.forEach((line) => {
      ensureSpace();
      doc.setFont('helvetica', 'normal');
      doc.text(line, marginX, y);
      y += lineHeight;
    });
    y += 2;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(`${company.name} - Company Card`, marginX, y);
  y += 10;

  doc.setFontSize(12);
  writeLine(`Sector: ${company.sector}`);
  writeLine(`Country: ${company.country}`);
  writeLine(`Market: ${company.market}`);
  writeLine(`Rating: ${getCompanyRating(company)} / 5`);
  writeLine(`Recommendation Price: ${company.price} MAD`);
  y += 2;

  writeWrapped('Description', company.description);
  writeWrapped('Latest News', (company.news || []).map((item) => `- ${item}`).join('\n'));
  writeWrapped('Potential Business Needs', (company.needs || []).map((item) => `- ${item}`).join('\n'));

  const safeName = company.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  doc.save(`${safeName || 'company'}-card.pdf`);
}

/* ----------------- Rendering Companies ----------------- */
function renderCompanies(list){
  const grid = $id('company-grid');
  if(!grid) return;
  grid.innerHTML = '';

  list.forEach(c => {
    const card = document.createElement('article');
    card.className = 'card company-card';
    card.style.cursor = 'pointer';
    card.dataset.companyId = String(c.id);
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');

    // logo image
    const logo = document.createElement('img');
    logo.className = 'logo-placeholder';
    logo.src = c.logo || 'https://via.placeholder.com/64';
    logo.alt = c.name + ' logo';

    const meta = document.createElement('div');
    const title = document.createElement('h4'); title.textContent = c.name;
    const m = document.createElement('div'); m.className='meta'; m.textContent = `${c.country}`;

    // sector tag
    const tag = document.createElement('span'); tag.className='tag'; tag.textContent = c.sector;

    const price = document.createElement('div'); price.className='price'; price.textContent = `${c.price} MAD`;

    meta.appendChild(title);
    meta.appendChild(tag);
    meta.appendChild(m);
    meta.appendChild(price);
    card.appendChild(logo); card.appendChild(meta);
    grid.appendChild(card);
  })
}

function openCompanyDetails(companyId){
  if(!companyId) return;
  sessionStorage.setItem('selectedCompanyId', String(companyId));
  location.href = `company.html?id=${companyId}`;
}

function initCompanyCardNavigation(){
  const grid = $id('company-grid');
  if(!grid) return;

  grid.addEventListener('click', (event) => {
    const card = event.target.closest('.company-card');
    if(!card || !grid.contains(card)) return;
    openCompanyDetails(card.dataset.companyId);
  });

  grid.addEventListener('keydown', (event) => {
    if(event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest('.company-card');
    if(!card || !grid.contains(card)) return;
    event.preventDefault();
    openCompanyDetails(card.dataset.companyId);
  });
}

/* ----------------- Filters ----------------- */
function populateFilters(){
  const allCompanies = getAllCompanies();
  const sectors = Array.from(new Set(allCompanies.map(c=>c.sector))).sort();
  const countries = Array.from(new Set(allCompanies.map(c=>c.country))).sort();

  const fs = $id('filter-sector');
  if(!fs) return;
  sectors.forEach(s=>{ const o=document.createElement('option'); o.value=s; o.textContent=s; fs.appendChild(o) });

  const fc = $id('filter-country');
  if(!fc) return;
  countries.forEach(c=>{ const o=document.createElement('option'); o.value=c; o.textContent=c; fc.appendChild(o) });
}

function getFilters(){
  return {
    q: ($id('search')&&$id('search').value||'').trim().toLowerCase(),
    sector: $id('filter-sector')? $id('filter-sector').value : '',
    country: $id('filter-country')? $id('filter-country').value : '',
    market: $id('filter-market')? $id('filter-market').value : ''
  }
}

function applyFilters(){
  const allCompanies = getAllCompanies();
  const f = getFilters();
  const filtered = allCompanies.filter(c=>{
    if(f.q && !c.name.toLowerCase().includes(f.q)) return false;
    if(f.sector && c.sector !== f.sector) return false;
    if(f.country && c.country !== f.country) return false;
    if(f.market && c.market !== f.market) return false;
    return true;
  })
  renderCompanies(filtered);
}

/* ----------------- Company details page ----------------- */
function loadCompanyDetail(){
  const companyName = $id('company-name');
  if(!companyName) return;

  const params = new URLSearchParams(location.search);
  const idFromUrl = parseInt(params.get('id'),10);
  const idFromSession = parseInt(sessionStorage.getItem('selectedCompanyId'),10);
  const id = Number.isFinite(idFromUrl) ? idFromUrl : idFromSession;
  if(!id) {
    companyName.textContent = 'Company not found';
    return;
  }
  const c = findCompanyById(id);
  if(!c) {
    companyName.textContent = 'Company not found';
    return;
  }

  companyName.textContent = c.name;
  if($id('company-sector')) $id('company-sector').textContent = c.sector;
  if($id('company-sector-tag')){
    $id('company-sector-tag').innerHTML = '';
    const tag=document.createElement('span');
    tag.className='tag';
    tag.textContent = c.sector;
    $id('company-sector-tag').appendChild(tag);
  }
  if($id('company-country')) $id('company-country').textContent = c.country;
  if($id('company-desc')) $id('company-desc').textContent = c.description;
  if($id('company-logo')) $id('company-logo').src = c.logo || 'https://via.placeholder.com/64';
  if($id('company-industry')) $id('company-industry').textContent = c.sector;
  if($id('company-location')) $id('company-location').textContent = c.country;
  if($id('company-market')) $id('company-market').textContent = c.market;
  if($id('company-price')) $id('company-price').textContent = `${c.price} MAD`;
  if($id('company-rating')) $id('company-rating').textContent = `${getCompanyRating(c)} / 5`;

  const news = $id('company-news'); if(news){ news.innerHTML=''; (c.news || []).forEach(n=>{ const li=document.createElement('li'); li.textContent=n; news.appendChild(li) }) }
  const needs = $id('company-needs'); if(needs){ needs.innerHTML=''; (c.needs || []).forEach(n=>{ const li=document.createElement('li'); li.textContent=n; needs.appendChild(li) }) }

  const buyBtn = $id('buy-rec');
  if(buyBtn){
    buyBtn.textContent = 'Download PDF';
    buyBtn.href = '#';
    buyBtn.addEventListener('click', (event) => {
      event.preventDefault();
      downloadCompanyPdf(c);
    });
  }
}

/* ----------------- Purchase page ----------------- */
function loadPurchasePage(){
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id'),10);
  if(!id) return;
  const c = findCompanyById(id);
  if(!c) return;

  if($id('company-name')) $id('company-name').textContent = c.name;
  if($id('company-sector')) $id('company-sector').textContent = c.sector;
  if($id('company-country')) $id('company-country').textContent = c.country;
  if($id('company-desc')) $id('company-desc').textContent = c.description;
  if($id('company-logo')) $id('company-logo').src = c.logo || 'https://via.placeholder.com/64';

  const singlePrice = c.price;
  const bundlePrice = Math.round(c.price * 5 * 0.8); // 20% discount

  $id('single-price').textContent = `${singlePrice} MAD`;
  $id('bundle-price').textContent = `${bundlePrice} MAD`;

  let selectedQuantity = null;

  document.querySelectorAll('.select-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.option-card').forEach(card => card.classList.remove('selected'));
      btn.closest('.option-card').classList.add('selected');
      selectedQuantity = parseInt(btn.dataset.quantity);
      $id('confirm-purchase').disabled = false;
    });
  });

  $id('confirm-purchase').addEventListener('click', () => {
    if(selectedQuantity) {
      location.href = `report.html?id=${c.id}&quantity=${selectedQuantity}`;
    }
  });
}

function loadReportPage(){
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id'), 10);
  const quantity = parseInt(params.get('quantity'), 10);
  if(!id) return;

  const c = findCompanyById(id);
  if(!c) return;

  if($id('report-company')) $id('report-company').textContent = c.name;
  if($id('market-type')) $id('market-type').textContent = c.market;
  if($id('overview-text')){
    $id('overview-text').textContent = `This section provides a comprehensive overview of the company's background, operations, and market positioning. Based on our analysis, ${c.name} operates in the ${c.sector} sector with a focus on strategic growth and market expansion. The company has established itself as a key player in ${c.country} and surrounding regions.`;
  }

  const reportDate = $id('report-date');
  if(reportDate){
    const now = new Date();
    reportDate.textContent = `Generated on ${now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`;
  }

  const news = $id('recent-news');
  if(news){
    news.innerHTML = '';
    (c.news || []).forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      news.appendChild(li);
    });
    if(Number.isFinite(quantity) && quantity > 1){
      const li = document.createElement('li');
      li.textContent = `${quantity} recommendations bundle selected for this report.`;
      news.appendChild(li);
    }
  }
}

function initAddCompanyPage(){
  const form = $id('company-create-form');
  const feedback = $id('create-company-feedback');
  if(!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);

    const name = String(formData.get('name') || '').trim();
    const logo = String(formData.get('logo') || '').trim();
    const price = Number(formData.get('price'));
    const sector = String(formData.get('sector') || '').trim();
    const country = String(formData.get('country') || '').trim();
    const market = String(formData.get('market') || '').trim();
    const description = String(formData.get('description') || '').trim();

    if(!name || !logo || !Number.isFinite(price) || price < 0 || !sector || !country || !market || !description){
      if(feedback){
        feedback.textContent = 'Please fill all fields correctly.';
        feedback.className = 'form-feedback error';
      }
      return;
    }

    const company = {
      id: Date.now(),
      name,
      logo,
      price: Math.round(price),
      sector,
      country,
      market,
      description,
      news: [],
      needs: []
    };

    try{
      saveUserCompany(company);
      sessionStorage.setItem('selectedCompanyId', String(company.id));
      if(feedback){
        feedback.textContent = 'Company created successfully. Redirecting...';
        feedback.className = 'form-feedback success';
      }
      form.reset();
      setTimeout(() => {
        location.href = `company.html?id=${company.id}`;
      }, 600);
    }catch(_err){
      if(feedback){
        feedback.textContent = 'Could not save company. Please try again.';
        feedback.className = 'form-feedback error';
      }
    }
  });
}

function initAddUserPage(){
  const form = $id('user-create-form');
  const feedback = $id('create-user-feedback');
  if(!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);

    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const age = Number(formData.get('age'));
    const phone = String(formData.get('phone') || '').trim();
    const country = String(formData.get('country') || '').trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!name || !emailRegex.test(email) || !Number.isFinite(age) || age < 1 || !phone || !country){
      if(feedback){
        feedback.textContent = 'Please fill all fields correctly.';
        feedback.className = 'form-feedback error';
      }
      return;
    }

    const user = {
      id: Date.now(),
      name,
      email,
      age: Math.round(age),
      phone,
      country
    };

    try{
      saveUser(user);
      if(feedback){
        feedback.textContent = 'User created successfully.';
        feedback.className = 'form-feedback success';
      }
      form.reset();
    }catch(_err){
      if(feedback){
        feedback.textContent = 'Could not save user. Please try again.';
        feedback.className = 'form-feedback error';
      }
    }
  });
}

/* ----------------- Report page ----------------- */
document.addEventListener('DOMContentLoaded', ()=>{
  if($id('filter-sector') && $id('filter-country')) populateFilters();
  if($id('company-grid')){
    initCompanyCardNavigation();
    renderCompanies(getAllCompanies());
  }

  // attach filter events (if present)
  ['filter-sector','filter-country','filter-market'].forEach(id=>{ const el=$id(id); if(el) el.addEventListener('change', applyFilters) });

  const search = $id('search');
  if(search){
    let t;
    search.addEventListener('input', ()=>{ clearTimeout(t); t=setTimeout(applyFilters,200) })
  }

  // If on company page, load the details
  if(location.pathname.includes('company.html')) loadCompanyDetail();

  // If on purchase page, load purchase details
  if(location.pathname.includes('purchase.html')) loadPurchasePage();

  // If on report page, load report
  if(location.pathname.includes('report.html')) loadReportPage();

  // If on add company page, enable form
  if(location.pathname.includes('add-company.html')) initAddCompanyPage();

  // If on add user page, enable form
  if(location.pathname.includes('add-user.html')) initAddUserPage();

  // Chat bot functionality
  initChatBot();
});

/* ----------------- Chat Bot ----------------- */
function initChatBot(){
  const toggle = $id('chat-toggle');
  const panel = $id('chat-panel');
  const close = $id('chat-close');
  const input = $id('chat-input-field');
  const send = $id('chat-send');
  const messages = $id('chat-messages');

  if(!toggle || !panel || !close || !input || !send || !messages) return;

  toggle.addEventListener('click', () => {
    const isOpen = panel.classList.contains('is-open');
    panel.classList.toggle('is-open', !isOpen);
    panel.style.display = isOpen ? 'none' : 'flex';
  });

  close.addEventListener('click', () => {
    panel.classList.remove('is-open');
    panel.style.display = 'none';
  });

  function sendMessage(){
    const text = input.value.trim();
    if(!text) return;
    addMessage(text, 'user');
    input.value = '';
    setTimeout(() => botReply(text), 1000);
  }

  send.addEventListener('click', sendMessage);
  input.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') sendMessage();
  });

  function addMessage(text, type){
    const msg = document.createElement('div');
    msg.className = `message ${type}`;
    msg.textContent = text;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  function botReply(userText){
    let reply = 'I\'m sorry, I didn\'t understand that. Can you please rephrase?';
    const lower = userText.toLowerCase();
    if(lower.includes('help') || lower.includes('support')) reply = 'Sure, how can I assist you today?';
    else if(lower.includes('pricing') || lower.includes('price')) reply = 'Check our pricing page for details on plans and recommendations.';
    else if(lower.includes('buy') || lower.includes('purchase')) reply = 'You can buy recommendations directly from the company cards.';
    else if(lower.includes('contact')) reply = 'You can reach us at support@marketplace.com.';
    addMessage(reply, 'bot');
  }
}

// Expose for debugging
window._sampleCompanies = sampleCompanies;
window._allCompanies = getAllCompanies;
window._users = getUsers;