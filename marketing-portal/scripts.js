// marketing-portal/scripts.js
// Vanilla JS, modular functions. Loads real demos from demos.json (sourced from all-demos.csv),
// renders available demos, lets user select and reorder, and persists branding + selection to localStorage.

const CONFIG_KEY = 'marketing_portal_config_v1';
const DEMOS_PATH = './demos.json'; // Points to all-demos.csv data converted to JSON

// State
let demos = [];
let selectedIds = []; // ordered array of demo ids
let config = {}; // branding config

// DOM refs
const logoInput = document.getElementById('logoInput');
const logoPreview = document.getElementById('logoPreview');
const uploadedLogoPreview = document.getElementById('uploadedLogoPreview');
const primaryColor = document.getElementById('primaryColor');
const secondaryColor = document.getElementById('secondaryColor');
const pageTitle = document.getElementById('pageTitle');
const pageSubtitle = document.getElementById('pageSubtitle');
const areaFilter = document.getElementById('areaFilter');

// Live background preview helper
function updateLiveBackground(){
  const defaultPrimary = '#0b6efd';
  const defaultSecondary = '#1e293b';
  const p = primaryColor?.value;
  const s = secondaryColor?.value;
  if(p && s && p !== defaultPrimary && s !== defaultSecondary){
    // secondary fills (0-60%), blend zone (60-98%), primary tiny corner (98-100%)
    document.body.style.background = `linear-gradient(135deg, ${s} 0%, ${s} 60%, ${p} 98%, ${p} 100%)`;
  } else {
    // revert to stylesheet (remove inline override)
    document.body.style.background = '';
  }
}
const availableDemos = document.getElementById('availableDemos');
const selectedDemosWrap = document.getElementById('selectedDemos');
const demoCardTemplate = document.getElementById('demoCardTemplate');
const saveBtn = document.getElementById('saveBtn');
const resetBtn = document.getElementById('resetBtn');
const refreshBtn = document.getElementById('refreshBtn');

// Utilities
function qs(id){ return document.getElementById(id); }
function saveToLocalStorage(){
  const payload = {
    branding: config,
    selectedIds
  };
  localStorage.setItem(CONFIG_KEY, JSON.stringify(payload));
}

function loadFromLocalStorage(){
  const raw = localStorage.getItem(CONFIG_KEY);
  if(!raw) return null;
  try{ return JSON.parse(raw);}catch(e){console.warn('Invalid config in localStorage', e); return null}
}

// Branding
function applyBranding(b){
  b = b || {};
  // header logo is intentionally static (Splunklogo.png). Do not override it with uploaded images.
  // if you want to show an uploaded preview, add a separate preview element and wire it here.
  if(b.primary) document.documentElement.style.setProperty('--primary', b.primary);
  if(b.secondary) document.documentElement.style.setProperty('--secondary', b.secondary);
  if(b.font) document.documentElement.style.setProperty('--font-family', b.font);
  // update controls to match
  if(b.primary) primaryColor.value = b.primary;
  if(b.secondary) secondaryColor.value = b.secondary;
  if(b.pageTitle) pageTitle.value = b.pageTitle;
  if(b.pageSubtitle) pageSubtitle.value = b.pageSubtitle;
  updateLiveBackground();
  
  // show uploaded logo preview if present in branding config
  try{
    if(uploadedLogoPreview){
      if(b.logoDataURL){
        uploadedLogoPreview.src = b.logoDataURL;
        uploadedLogoPreview.removeAttribute('hidden');
      } else {
        uploadedLogoPreview.src = '';
        uploadedLogoPreview.setAttribute('hidden','');
      }
    }
  }catch(e){/* ignore */}
}

function handleLogoUpload(file){
  if(!file) return;
  const reader = new FileReader();
  reader.onload = (e)=>{
    // Store uploaded logo in config for potential export, but do not replace the static header logo.
    config.logoDataURL = e.target.result;
    // update the in-panel preview image immediately
    try{ if(uploadedLogoPreview){ uploadedLogoPreview.src = config.logoDataURL; uploadedLogoPreview.removeAttribute('hidden'); } }catch(e){}
  };
  reader.readAsDataURL(file);
}

// Demos load + render
async function loadDemos(){
  // Prefer loading the CSV source (exported from the Excel file) so we use the exact
  // Thumbnail column values the workbook contains. If the CSV isn't available, fall
  // back to the JSON file at DEMOS_PATH.
  const CSV_PATH = './all-demos.csv';
  try{
    // cache-bust so browser picks up new CSV after edits
    const res = await fetch(CSV_PATH + '?t=' + Date.now());
    if(res.ok){
      const text = await res.text();
      demos = parseCsvToDemos(text);
      return;
    }
  }catch(err){
    // ignore and try JSON fallback
  }

  // Fallback to JSON
  try{
    const res = await fetch(DEMOS_PATH);
    demos = await res.json();
  }catch(e){
    console.error('Failed to load demos (csv/json)', e);
    demos = [];
  }
}

// Parse CSV text into demos array. Expects header with at least: Area,DemoName,Thumbnail,DemoPage,EmbedURL
function parseCsvToDemos(csvText){
  // Simple robust CSV parser that handles quoted fields
  const rows = [];
  let cur = '';
  let row = [];
  let inQuotes = false;
  for(let i=0;i<csvText.length;i++){
    const ch = csvText[i];
    if(ch === '"'){
      // handle double-quote escaping
      if(inQuotes && csvText[i+1] === '"'){
        cur += '"'; i++; continue;
      }
      inQuotes = !inQuotes;
      continue;
    }
    if(ch === ',' && !inQuotes){
      row.push(cur); cur = '';
      continue;
    }
    if((ch === '\n' || ch === '\r') && !inQuotes){
      // handle CRLF or LF; if CR then maybe followed by LF
      if(cur !== '' || row.length>0){ row.push(cur); cur = ''; }
      if(row.length>0){ rows.push(row); row = []; }
      // skip possible LF after CR
      if(ch === '\r' && csvText[i+1] === '\n') i++;
      continue;
    }
    cur += ch;
  }
  // last token
  if(cur !== '' || row.length>0){ row.push(cur); rows.push(row); }

  if(rows.length === 0) return [];

  const header = rows[0].map(h=>h.trim());
  const colIndex = (name)=> header.findIndex(h=>h.toLowerCase()===name.toLowerCase());
  const idxArea = colIndex('Area');
  const idxDemoName = colIndex('DemoName');
  const idxThumbnail = colIndex('Thumbnail');
  const idxDemoPage = colIndex('DemoPage');
  const idxEmbed = colIndex('EmbedURL');

  const out = [];
  for(let r=1;r<rows.length;r++){
    const cells = rows[r];
    if(cells.length === 0) continue;
    const demoName = (cells[idxDemoName]||'').trim();
    if(!demoName) continue; // skip empty rows
    const area = (cells[idxArea]||'').trim() || 'Uncategorized';
    let thumb = (cells[idxThumbnail]||'').trim();
    const demoPage = (cells[idxDemoPage]||'').trim();
    const embed = (cells[idxEmbed]||'').trim();

    // Normalize thumbnail path: if it's a relative Assets/... path, make it relative to the marketing-portal page
    if(thumb && !/^https?:\/\//i.test(thumb) && !thumb.startsWith('data:')){
      // many CSVs have "Assets/xyz.png"; the portal is in marketing-portal/, so prefix ../ if needed
      if(thumb.startsWith('Assets/') || thumb.startsWith('./Assets/') ){
        thumb = '../' + thumb.replace(/^\.\//,'');
      }
      // if it already starts with ../ leave as-is
    }

    const id = slugify(demoName) || `demo-${r}`;
    out.push({ id, demoName, thumbnailURL: thumb, area, demoPage, embedURL: embed });
  }
  return out;
}

function slugify(s){
  return s.toString().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
}

// Build a list of candidate URLs to try for a thumbnail. This helps when the dev server
// root varies (we may be serving from repo root or from the marketing-portal folder).
function generateThumbnailCandidates(thumb){
  if(!thumb) return [];
  thumb = thumb.trim();
  // If absolute URL or data URI, only use that
  if(/^https?:\/\//i.test(thumb) || /^data:/i.test(thumb)) return [thumb];

  const candidates = [];
  // as-provided (e.g., 'Assets/foo.png' or './Assets/foo.png' or '../Assets/foo.png')
  candidates.push(thumb);

  // if it starts with 'Assets/', try relative to repo root and marketing-portal
  if(/^Assets\//.test(thumb)){
    candidates.push('../' + thumb); // relative to marketing-portal
    candidates.push('/' + thumb); // absolute from server root
    candidates.push('./' + thumb);
  }

  // if it starts with '../Assets/' try removing the ../ (maybe server root is repo)
  if(/^\.\.\/Assets\//.test(thumb)){
    candidates.push(thumb.replace(/^\.\.\//,''));
    candidates.push('/' + thumb.replace(/^\.\.\//,''));
  }

  // also try joining with the current location base (useful if served under a subpath)
  try{
    const loc = window.location.pathname || '/';
    // compute a possible repo-root candidate by removing trailing path segments until we find 'marketing-portal'
    const parts = loc.split('/');
    const mpIndex = parts.lastIndexOf('marketing-portal');
    if(mpIndex > 0){
      const repoRootPath = parts.slice(0, mpIndex).join('/') || '/';
      candidates.push(repoRootPath + '/' + thumb.replace(/^\.\//,''));
    }
  }catch(e){/* ignore */}

  // remove duplicates but preserve order
  return [...new Set(candidates.filter(Boolean))];
}

// Set image src and attach onerror to try fallback candidates when 404 occurs
function setImgWithFallback(imgEl, thumb){
  const candidates = generateThumbnailCandidates(thumb);
  if(candidates.length === 0){
    // No candidates from the CSV value — use repository placeholder (relative to marketing-portal)
    imgEl.src = '../Assets/placeholder.png';
    return;
  }
  let idx = 0;
  imgEl.src = candidates[idx];
  imgEl.addEventListener('error', function onErr(){
    idx++;
    if(idx < candidates.length){
      imgEl.src = candidates[idx];
    } else {
      imgEl.removeEventListener('error', onErr);
      // final fallback: use repository placeholder image (relative to marketing-portal)
      imgEl.src = '../Assets/placeholder.png';
    }
  });
}

function populateAreaFilter(){
  const areas = Array.from(new Set(demos.map(d=>d.area))).sort();
  areaFilter.innerHTML = '<option value="all">All</option>' + areas.map(a=>`<option value="${a}">${a}</option>`).join('');
}

function renderAvailableDemos(){
  const area = areaFilter.value || 'all';
  const list = demos.filter(d=> area==='all' ? true : d.area===area);
  availableDemos.innerHTML = '';
  list.forEach(d=>{
    const div = document.createElement('div');
    div.className = 'available-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `avail-${d.id}`;
    checkbox.dataset.id = d.id;
    if(selectedIds.includes(d.id)) checkbox.checked = true;

    const img = document.createElement('img');
    img.alt = d.demoName;
    setImgWithFallback(img, d.thumbnailURL);

    const label = document.createElement('label');
    label.htmlFor = `avail-${d.id}`;
    label.innerHTML = `<strong>${d.demoName}</strong><br><small style="color:var(--muted)">${d.area}</small>`;

    checkbox.addEventListener('change', (e)=>{
      const id = e.target.dataset.id;
      if(e.target.checked) addDemoById(id); else removeDemoById(id);
    });

    div.appendChild(checkbox);
    div.appendChild(img);
    div.appendChild(label);
    availableDemos.appendChild(div);
  });
}

function addDemoById(id){
  if(!selectedIds.includes(id)){
    selectedIds.push(id);
    renderSelectedDemos();
    renderAvailableDemos(); // Keep available list checkboxes in sync
    saveToLocalStorage();
  }
}

function removeDemoById(id){
  selectedIds = selectedIds.filter(x=>x!==id);
  renderSelectedDemos();
  renderAvailableDemos(); // Keep available list checkboxes in sync
  saveToLocalStorage();
}

function renderSelectedDemos(){
  selectedDemosWrap.innerHTML = '';
  selectedIds.forEach((id, idx)=>{
    const demo = demos.find(d=>d.id===id);
    if(!demo) return;
    const node = demoCardTemplate.content.cloneNode(true);
    const article = node.querySelector('.demo-card');
    article.dataset.id = demo.id;
  // set thumbnail with fallback attempts to avoid 404s when server root differs
  const thumbEl = article.querySelector('.thumb');
  setImgWithFallback(thumbEl, demo.thumbnailURL);
    article.querySelector('.demo-name').textContent = demo.demoName;
    article.querySelector('.demo-area').textContent = demo.area;
    const removeBtn = article.querySelector('.removeBtn');

    removeBtn.addEventListener('click', ()=>{
      removeDemoById(demo.id);
      const cb = document.querySelector(`#avail-${demo.id}`);
      if(cb) cb.checked = false;
    });

    // Drag events
    article.addEventListener('dragstart', (e)=>{
      article.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', demo.id);
    });
    article.addEventListener('dragend', ()=>{ article.classList.remove('dragging'); });

    selectedDemosWrap.appendChild(article);
  });

  // Allow dropping to reorder
  initReorderOn(selectedDemosWrap);
}

// Reordering (simple drag+drop)
function initReorderOn(container){
  container.addEventListener('dragover', (e)=>{
    e.preventDefault();
    const afterEl = getDragAfterElement(container, e.clientY);
    const dragging = container.querySelector('.dragging');
    if(!dragging) return;
    if(afterEl == null){
      container.appendChild(dragging);
    } else {
      container.insertBefore(dragging, afterEl);
    }
  });

  container.addEventListener('drop', ()=>{
    // Recompute selectedIds order from DOM
    const newOrder = Array.from(container.querySelectorAll('.demo-card')).map(n=>n.dataset.id);
    selectedIds = newOrder;
    renderAvailableDemos(); // Refresh available list to reflect current selections
    saveToLocalStorage();
  });
}

function getDragAfterElement(container, y){
  const draggableElements = [...container.querySelectorAll('.demo-card:not(.dragging)')];
  return draggableElements.reduce((closest, child)=>{
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height/2;
    if(offset < 0 && offset > closest.offset){
      return { offset, element: child };
    } else return closest;
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// Generate output HTML page based on selected demos
async function generateDemoPage(){
  // Read demo.html from parent directory
  const demoRes = await fetch('../demo.html');
  let template = await demoRes.text();

  // Replace background gradient with custom colors or keep default
  if(config.primary && config.primary !== '#0b6efd' && config.secondary && config.secondary !== '#1e293b') {
    // secondary fills (0-60%), blend zone (60-98%), primary tiny corner (98-100%)
    template = template.replace(
      /background:linear-gradient\([^;]+\) fixed no-repeat;/,
      `background:linear-gradient(135deg, ${config.secondary} 0%, ${config.secondary} 60%, ${config.primary} 98%, ${config.primary} 100%) fixed no-repeat;`
    );
  }
  // else: keep the default black-to-purple gradient from template

  // Replace Cisco logo with uploaded logo if available, otherwise embed default Cisco logo
  if(config.logoDataURL){
    template = template.replace(
      /<img class="logo-cisco"[^>]*>/,
      `<img class="logo-cisco" alt="Custom logo" src="${config.logoDataURL}" loading="eager" decoding="async" style="height:60px;">`
    );
  } else {
    // Embed default Cisco logo
    try {
      const ciscoLogoRes = await fetch('../Assets/Cisco logo blue.png');
      if(ciscoLogoRes.ok) {
        const blob = await ciscoLogoRes.blob();
        const ciscoLogoDataURL = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target.result);
          reader.readAsDataURL(blob);
        });
        template = template.replace(
          /<img class="logo-cisco"[^>]*>/,
          `<img class="logo-cisco" alt="Cisco logo" src="${ciscoLogoDataURL}" loading="eager" decoding="async" style="height:60px;">`
        );
      }
    } catch(e) {
      console.warn('Failed to embed Cisco logo', e);
    }
  }

  // Embed Splunk logo
  try {
    const splunkLogoRes = await fetch('../Assets/Splunklogo.png');
    if(splunkLogoRes.ok) {
      const blob = await splunkLogoRes.blob();
      const splunkLogoDataURL = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsDataURL(blob);
      });
      template = template.replace(
        /<img class="logo-splunk"[^>]*>/,
        `<img class="logo-splunk" alt="Splunk logo" src="${splunkLogoDataURL}" loading="eager" decoding="async" style="height:50px;">`
      );
    }
  } catch(e) {
    console.warn('Failed to embed Splunk logo', e);
  }

  // Convert thumbnails to data URLs for embedded images
  const cardsWithImages = await Promise.all(selectedIds.map(async id => {
    const demo = demos.find(d => d.id === id);
    if(!demo) return '';
    
    // Use embedURL or demoPage for the link
    const link = demo.embedURL || demo.demoPage || '#';
    
    // Convert thumbnail to data URL
    let thumbDataURL = '';
    try {
      let thumbPath = demo.thumbnailURL || 'Assets/placeholder.png';
      // Convert ../Assets/ to Assets/ for fetching
      if(thumbPath.startsWith('../Assets/')) {
        thumbPath = thumbPath.replace('../Assets/', 'Assets/');
      }
      // Fetch and convert to data URL
      const imgRes = await fetch('../' + thumbPath);
      if(imgRes.ok) {
        const blob = await imgRes.blob();
        thumbDataURL = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target.result);
          reader.readAsDataURL(blob);
        });
      } else {
        // Fallback to relative path if fetch fails
        thumbDataURL = thumbPath;
      }
    } catch(e) {
      // Use relative path as fallback
      thumbDataURL = demo.thumbnailURL || 'Assets/placeholder.png';
      if(thumbDataURL.startsWith('../Assets/')) {
        thumbDataURL = thumbDataURL.replace('../Assets/', 'Assets/');
      }
    }
    
    return `
      <article class="card">
        <h3>${demo.demoName}</h3>
        <a class="shot" href="${link}" target="_self" tabindex="0" aria-label="Open ${demo.demoName} demo">
          <img src="${thumbDataURL}" alt="${demo.demoName} preview">
        </a>
      </article>`;
  }));

  const cardsHTML = cardsWithImages.join('\n');

  // Replace title and subtitle if provided
  if(config.pageTitle && config.pageTitle.trim()) {
    // Split title into first word and rest
    const words = config.pageTitle.trim().split(/\s+/);
    const firstWord = words[0];
    const restWords = words.slice(1).join(' ');
    
    // Determine if we use gradient or solid color for first word
    const useGradient = !config.primary || config.primary === '#0b6efd';
    const firstWordMarkup = useGradient 
      ? `<span class="grad">${firstWord}</span>` 
      : `<span style="color:${config.primary}">${firstWord}</span>`;
    
    // Build title: first word (colored/gradient) + rest (white)
    const titleHTML = restWords 
      ? `<h1>${firstWordMarkup} ${restWords}</h1>`
      : `<h1>${firstWordMarkup}</h1>`;
    
    template = template.replace(
      /<h1><span class="grad">Demo<\/span> Factory<\/h1>/,
      titleHTML
    );
  } else {
    // If title is blank, leave as "Demo Factory" but apply color logic
    if(config.primary && config.primary !== '#0b6efd') {
      template = template.replace(
        /<h1><span class="grad">Demo<\/span> Factory<\/h1>/,
        `<h1><span style="color:${config.primary}">Demo</span> Factory</h1>`
      );
    }
  }
  
  if(config.pageSubtitle) {
    template = template.replace(
      /<p class="sub">Explore our curated collection of demonstrations\.<\/p>/,
      `<p class="sub">${config.pageSubtitle}</p>`
    );
  }

  // Inject cards into template
  template = template.replace(
    /<section class="cols"[^>]*id="dynamic-demos"[^>]*>[\s\S]*?<\/section>/,
    `<section class="cols" aria-label="Demo showcase" id="dynamic-demos">\n${cardsHTML}\n    </section>`
  );

  return template;
}

// Download generated HTML as file
function downloadHTML(content, filename){
  const blob = new Blob([content], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Buttons
saveBtn.addEventListener('click', async ()=>{
  // collect branding values
  config.primary = primaryColor.value;
  config.secondary = secondaryColor.value;
  config.pageTitle = pageTitle.value;
  config.pageSubtitle = pageSubtitle.value;
  saveToLocalStorage();
  
  // Generate and download demo.html
  if(selectedIds.length > 0){
    saveBtn.disabled = true;
    const origText = saveBtn.textContent;
    saveBtn.textContent = 'Generating...';
    try{
      const html = await generateDemoPage();
      downloadHTML(html, 'demo.html');
      alert('Configuration saved! demo.html has been generated and downloaded.\n\nReplace the demo.html file in your repository root with the downloaded file.');
    }catch(e){
      console.error('Failed to generate demo.html', e);
      alert('Configuration saved, but failed to generate demo.html. See console for details.');
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = origText;
    }
  } else {
    alert('Configuration saved locally in your browser.');
  }
});

resetBtn.addEventListener('click', ()=>{
  if(confirm('Reset to defaults and clear saved configuration?')){
    localStorage.removeItem(CONFIG_KEY);
    location.reload();
  }
});

// Control listeners
primaryColor.addEventListener('input', (e)=>{
  document.documentElement.style.setProperty('--primary', e.target.value);
  config.primary = e.target.value;
  updateLiveBackground();
});
secondaryColor.addEventListener('input',(e)=>{
  document.documentElement.style.setProperty('--secondary', e.target.value);
  config.secondary = e.target.value;
  updateLiveBackground();
});
logoInput.addEventListener('change',(e)=>{
  const f = e.target.files[0];
  if(f) handleLogoUpload(f);
});
areaFilter.addEventListener('change', renderAvailableDemos);

// Initialization
async function init(){
  // load demos from JSON (sourced from all-demos.csv)
  await loadDemos();
  populateAreaFilter();

  // load saved config
  const stored = loadFromLocalStorage();
  if(stored){
    config = stored.branding || {};
    selectedIds = stored.selectedIds || [];
  } else {
    // default: no demos selected until user chooses
    selectedIds = [];
    config = {};
  }

  applyBranding(config);
  renderAvailableDemos();
  renderSelectedDemos();
  updateLiveBackground();
}

// Run
init();

// Refresh button: re-fetch the CSV and update lists (keeps selectedIds that still exist)
if(refreshBtn){
  refreshBtn.addEventListener('click', async ()=>{
    refreshBtn.disabled = true;
    const origText = refreshBtn.textContent;
    refreshBtn.textContent = 'Refreshing...';
    try{
      await loadDemos();
      // preserve selections where possible
      const availableIds = new Set(demos.map(d=>d.id));
      selectedIds = selectedIds.filter(id=>availableIds.has(id));
      populateAreaFilter();
      renderAvailableDemos();
      renderSelectedDemos();
      alert('Demos refreshed from all-demos.csv');
    }catch(e){
      console.error('Refresh failed', e);
      alert('Failed to refresh demos. See console for details.');
    } finally {
      refreshBtn.disabled = false;
      refreshBtn.textContent = origText;
    }
  });
}

// Expose some functions for debugging
window.marketingPortal = {
  saveToLocalStorage, loadFromLocalStorage, get state(){return {demos, selectedIds, config}}
};
