/* Plataforma de cotizaciones de proveedores */
'use strict';
const sb = supabase.createClient(APP_CONFIG.url, APP_CONFIG.key);
const BUCKET = 'product-images';
const S = { session: null, profile: null, lang: localStorage.getItem('lang') || 'es', settings: null, isAdmin: false, preview: null };
try { S.preview = JSON.parse(sessionStorage.getItem('preview') || 'null'); } catch (e) { }

/* ---------------- i18n ---------------- */
const T = {
  es: {
    login: 'Iniciar sesión', email: 'Correo', password: 'Contraseña', enter: 'Entrar', logout: 'Salir',
    setup: 'Configuración inicial', setupText: 'No hay administrador todavía. Crea tu usuario administrador.', createAdmin: 'Crear administrador', name: 'Nombre',
    rfqs: 'Solicitudes', catalog: 'Catálogo', suppliers: 'Proveedores', history: 'Historial de precios', settings: 'Configuración',
    myRfqs: 'Mis solicitudes de cotización', newRfq: 'Nueva solicitud', po: 'No. de orden', title: 'Título', date: 'Fecha', due: 'Fecha límite',
    status: 'Estado', items: 'Artículos', ctns: 'Cajas', pcs: 'Piezas', cbm: 'CBM', answers: 'Respuestas', supplier: 'Proveedor',
    incoterm: 'Incoterm', port: 'Puerto', payment: 'Forma de pago', shipment: 'Tiempo de embarque', containers: 'Contenedores', tolerance: 'Tolerancia', remarks: 'Observaciones',
    save: 'Guardar', cancel: 'Cancelar', close: 'Cerrar', delete: 'Borrar', add: 'Agregar', edit: 'Editar', back: '← Volver',
    photo: 'Foto', code: 'Código', ref: 'Ref. proveedor', description: 'Descripción', pcsCtn: 'Pzs/caja', cbmCtn: 'CBM/caja', cbmTotal: 'CBM total',
    unitPrice: 'Precio unit.', ctnPrice: 'Precio caja', amount: 'Importe', comment: 'Comentario', note: 'Nota',
    specs: 'Especificaciones', components: 'Componentes', seeImages: 'Ver imágenes', images: 'imágenes',
    total: 'Total', addFromCatalog: '+ Agregar del catálogo', pasteExcel: 'Pegar desde Excel', remove: 'Quitar',
    sendToSuppliers: 'Enviar a proveedores', closeRfq: 'Cerrar solicitud', reopen: 'Reabrir', duplicate: 'Duplicar', deleteRfq: 'Borrar solicitud',
    invitedSuppliers: 'Proveedores invitados', addSupplier: 'Agregar proveedor', view: 'Ver', approve: 'Aprobar', returnQ: 'Regresar', reject: 'Rechazar',
    comparison: 'Comparativo', pdf: 'PDF', pdfRfq: 'PDF de la solicitud (sin precios)', submitted: 'Enviada',
    st_draft: 'Borrador', st_sent: 'Enviada', st_closed: 'Cerrada', st_invited: 'Pendiente', st_in_progress: 'En proceso', st_submitted: 'Recibida',
    st_returned: 'Regresada', st_approved: 'Aprobada', st_rejected: 'Rechazada',
    submitQuote: 'Enviar cotización', generalComment: 'Comentario general', adminComment: 'Comentario de Alsasa', saved: 'Guardado', saving: 'Guardando…',
    missingPrices: 'artículos sin precio. ¿Enviar de todas formas?', confirmSubmit: '¿Enviar la cotización? Ya no podrás modificarla salvo que te la regresen.',
    quoteSubmitted: 'Cotización enviada. Gracias.', readOnly: 'Solo lectura', search: 'Buscar…', active: 'Activo', newProduct: 'Nuevo producto',
    nameEn: 'Descripción (inglés)', nameEs: 'Descripción (español)', specsEn: 'Especificaciones (inglés)', specsEs: 'Especificaciones (español)', componentsEn: 'Componentes del juego (inglés)', componentsEs: 'Componentes del juego (español)',
    category: 'Categoría', uploadImages: 'Subir fotos', setMain: 'Principal', main: 'Principal', product: 'Producto',
    contact: 'Contacto', phone: 'Teléfono', address: 'Dirección', notes: 'Notas', users: 'Usuarios', newSupplier: 'Nuevo proveedor',
    access: 'Accesos al portal', createAccess: 'Crear acceso', resetPwd: 'Cambiar contraseña', lang: 'Idioma',
    company: 'Datos de mi empresa (para el PDF)', companyName: 'Empresa', admins: 'Administradores', addAdmin: 'Agregar administrador',
    best: 'Mejor', bestSupplier: 'Mejor proveedor', complete: 'completa', incomplete: 'incompleta', noData: 'Sin datos',
    pdfOptions: 'Opciones del PDF', includeSpecs: 'Incluir especificaciones', includeAnnex: 'Anexo con todas las imágenes', generate: 'Generar PDF', generating: 'Generando PDF…',
    pasteHelp: 'Pega dos columnas desde Excel: código y cantidad. Los códigos que ya están se actualizan; los nuevos se agregan.',
    qtyIn: 'Cantidad en', notFound: 'Códigos no encontrados en el catálogo', selectProducts: 'Selecciona los artículos', addSelected: 'Agregar seleccionados',
    sentWarn: 'Esta solicitud ya fue enviada; los cambios de cantidades los verán los proveedores.', draftInfo: 'Borrador: los proveedores aún no la ven. Cuando esté lista, pulsa «Enviar a proveedores».',
    returnedMsg: 'Alsasa te regresó la cotización con este comentario:', priceHint: 'Precio unitario por pieza (USD)', yourQuote: 'Tu cotización',
    filterCode: 'Filtrar por código o proveedor…', dueBy: 'Responder antes de', submittedOn: 'Enviada el', lastPrice: 'Último precio', prevPrice: 'Precio anterior',
    confirmDelete: '¿Seguro que deseas borrar?', password8: 'Contraseña (mín. 8)', generatePwd: 'Generar', created: 'Creado', copyCreds: 'Copia y envía estos datos al proveedor:',
    supplierView: 'Vista proveedor', previewAs: 'Estás viendo el portal como lo ve', exitPreview: 'Salir de la vista proveedor', chooseSupplier: 'Elige el proveedor', anySupplier: 'Proveedor genérico (sin datos de ninguno)',
    previewDraft: 'Borrador: el proveedor todavía no la ve', previewNoEdit: 'Vista previa: los campos están bloqueados para que no cambies la cotización del proveedor.',
    headerTab: 'Datos y condiciones', portalUrl: 'Dirección del portal', noSuppliers: 'Aún no has invitado proveedores.', noItems: 'Aún no hay artículos.', all: 'Todos'
  },
  en: {
    login: 'Sign in', email: 'Email', password: 'Password', enter: 'Sign in', logout: 'Sign out',
    setup: 'Initial setup', setupText: 'No administrator yet.', createAdmin: 'Create administrator', name: 'Name',
    rfqs: 'Requests', catalog: 'Catalog', suppliers: 'Suppliers', history: 'Price history', settings: 'Settings',
    myRfqs: 'My requests for quotation', newRfq: 'New request', po: 'PO #', title: 'Title', date: 'Date', due: 'Due date',
    status: 'Status', items: 'Items', ctns: 'Cartons', pcs: 'Pieces', cbm: 'CBM', answers: 'Answers', supplier: 'Supplier',
    incoterm: 'Incoterm', port: 'Port', payment: 'Payment terms', shipment: 'Time of shipment', containers: 'Containers', tolerance: 'Tolerance', remarks: 'Remarks',
    save: 'Save', cancel: 'Cancel', close: 'Close', delete: 'Delete', add: 'Add', edit: 'Edit', back: '← Back',
    photo: 'Photo', code: 'Code', ref: 'Supplier ref.', description: 'Description', pcsCtn: 'Pcs/ctn', cbmCtn: 'CBM/ctn', cbmTotal: 'Total CBM',
    unitPrice: 'Unit price', ctnPrice: 'Carton price', amount: 'Amount', comment: 'Comment', note: 'Note',
    specs: 'Specifications', components: 'Components', seeImages: 'View images', images: 'images',
    total: 'Total', addFromCatalog: '+ Add from catalog', pasteExcel: 'Paste from Excel', remove: 'Remove',
    sendToSuppliers: 'Send to suppliers', closeRfq: 'Close request', reopen: 'Reopen', duplicate: 'Duplicate', deleteRfq: 'Delete request',
    invitedSuppliers: 'Invited suppliers', addSupplier: 'Add supplier', view: 'View', approve: 'Approve', returnQ: 'Return', reject: 'Reject',
    comparison: 'Comparison', pdf: 'PDF', pdfRfq: 'Request PDF (no prices)', submitted: 'Submitted',
    st_draft: 'Draft', st_sent: 'Sent', st_closed: 'Closed', st_invited: 'Pending', st_in_progress: 'In progress', st_submitted: 'Submitted',
    st_returned: 'Returned', st_approved: 'Approved', st_rejected: 'Rejected',
    submitQuote: 'Submit quotation', generalComment: 'General comment', adminComment: 'Comment from Alsasa', saved: 'Saved', saving: 'Saving…',
    missingPrices: 'items without price. Submit anyway?', confirmSubmit: 'Submit the quotation? You will not be able to change it unless it is returned to you.',
    quoteSubmitted: 'Quotation submitted. Thank you.', readOnly: 'Read only', search: 'Search…', active: 'Active', newProduct: 'New product',
    nameEn: 'Description (English)', nameEs: 'Description (Spanish)', specsEn: 'Specifications (English)', specsEs: 'Specifications (Spanish)', componentsEn: 'Set components (English)', componentsEs: 'Set components (Spanish)',
    category: 'Category', uploadImages: 'Upload photos', setMain: 'Main', main: 'Main', product: 'Product',
    contact: 'Contact', phone: 'Phone', address: 'Address', notes: 'Notes', users: 'Users', newSupplier: 'New supplier',
    access: 'Portal access', createAccess: 'Create access', resetPwd: 'Change password', lang: 'Language',
    company: 'Company data (for PDF)', companyName: 'Company', admins: 'Administrators', addAdmin: 'Add administrator',
    best: 'Best', bestSupplier: 'Best supplier', complete: 'complete', incomplete: 'incomplete', noData: 'No data',
    pdfOptions: 'PDF options', includeSpecs: 'Include specifications', includeAnnex: 'Annex with all images', generate: 'Generate PDF', generating: 'Generating PDF…',
    pasteHelp: 'Paste two columns from Excel: code and quantity.', qtyIn: 'Quantity in', notFound: 'Codes not found in catalog',
    selectProducts: 'Select items', addSelected: 'Add selected', sentWarn: 'This request was already sent; suppliers will see quantity changes.', draftInfo: 'Draft: suppliers cannot see it yet.',
    returnedMsg: 'Alsasa returned your quotation with this comment:', priceHint: 'Unit price per piece (USD)', yourQuote: 'Your quotation',
    filterCode: 'Filter by code or supplier…', dueBy: 'Please answer by', submittedOn: 'Submitted on', lastPrice: 'Last price', prevPrice: 'Previous price',
    confirmDelete: 'Are you sure you want to delete?', password8: 'Password (min. 8)', generatePwd: 'Generate', created: 'Created', copyCreds: 'Copy and send these details to the supplier:',
    supplierView: 'Supplier view', previewAs: 'You are viewing the portal as', exitPreview: 'Exit supplier view', chooseSupplier: 'Choose supplier', anySupplier: 'Generic supplier',
    previewDraft: 'Draft: the supplier cannot see it yet', previewNoEdit: 'Preview: fields are locked.',
    headerTab: 'Header & terms', portalUrl: 'Portal address', noSuppliers: 'No suppliers invited yet.', noItems: 'No items yet.', all: 'All'
  }
};
const t = k => (T[S.lang] && T[S.lang][k]) || T.es[k] || k;
const tl = (k, lang) => (T[lang] && T[lang][k]) || T.es[k] || k;

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = () => $('#app');
const esc = v => v == null ? '' : String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => (v === '' || v == null || isNaN(+v)) ? null : +v;
function fmt(v, d = 0) { if (v == null || v === '' || isNaN(v)) return ''; return (+v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); }
function fmtP(v) { if (v == null || v === '' || isNaN(v)) return ''; const s = (+v).toFixed(4).replace(/0{1,2}$/, ''); return (+s).toLocaleString('en-US', { minimumFractionDigits: s.split('.')[1]?.length || 2, maximumFractionDigits: 4 }); }
const fmtDate = d => d ? new Date(d + (String(d).length === 10 ? 'T12:00:00' : '')).toLocaleDateString(S.lang === 'es' ? 'es-SV' : 'en-US', { year: 'numeric', month: 'short', day: '2-digit' }) : '';
const stTag = s => `<span class="st st-${s}">${esc(t('st_' + s))}</span>`;
function toast(msg, ms = 2200) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), ms); }
function fail(e) { console.error(e); toast('⚠ ' + (e?.message || e), 5000); }
async function q(p) { const { data, error } = await p; if (error) throw error; return data; }
function debounce(fn, ms) { let h; return (...a) => { clearTimeout(h); h = setTimeout(() => fn(...a), ms); }; }
const pName = (p, lang = S.lang) => (lang === 'es' && p.name_es) ? p.name_es : p.name_en;
const pSpecs = (p, lang = S.lang) => (lang === 'es' && p.specs_es) ? p.specs_es : (p.specs_en || '');
const pComp = (p, lang = S.lang) => (lang === 'es' && p.components_es) ? p.components_es : (p.components_en || '');
const sortImgs = imgs => [...(imgs || [])].sort((a, b) => (b.is_main - a.is_main) || (a.sort - b.sort));
const mainImg = p => sortImgs(p?.product_images)[0];
function genPwd() { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'; let s = ''; const a = crypto.getRandomValues(new Uint32Array(10)); a.forEach(x => s += c[x % c.length]); return s; }

/* signed image urls (bucket privado) */
const urlCache = new Map();
async function signUrls(paths) {
  const need = [...new Set(paths.filter(p => p && !urlCache.has(p)))];
  for (let i = 0; i < need.length; i += 100) {
    const chunk = need.slice(i, i + 100);
    const { data, error } = await sb.storage.from(BUCKET).createSignedUrls(chunk, 60 * 60 * 6);
    if (error) { console.warn(error); continue; }
    data.forEach(d => d.signedUrl && urlCache.set(d.path, d.signedUrl));
  }
  return p => urlCache.get(p) || '';
}

/* ---------------- modal / gallery ---------------- */
function modal(title, body, buttons = [], opts = {}) {
  const bg = document.createElement('div'); bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal" style="${opts.width ? 'max-width:' + opts.width + 'px' : ''}"><header>${esc(title)}<button class="x">×</button></header><div class="body"></div><div class="foot"></div></div>`;
  const b = $('.body', bg); if (typeof body === 'string') b.innerHTML = body; else b.appendChild(body);
  const close = () => { bg.remove(); document.removeEventListener('keydown', onKey); opts.onClose && opts.onClose(); };
  const onKey = e => { if (e.key === 'Escape') close(); opts.onKey && opts.onKey(e); };
  document.addEventListener('keydown', onKey);
  $('.x', bg).onclick = close; bg.addEventListener('mousedown', e => { if (e.target === bg) close(); });
  const f = $('.foot', bg);
  if (!buttons.length) f.remove();
  buttons.forEach(([label, cls, fn]) => { const bt = document.createElement('button'); bt.className = 'btn ' + (cls || ''); bt.textContent = label; bt.onclick = async () => { if (fn) { bt.disabled = true; try { const r = await fn(bt); if (r !== false) close(); } catch (e) { fail(e); } finally { bt.disabled = false; } } else close(); }; f.appendChild(bt); });
  document.body.appendChild(bg);
  return { el: bg, body: b, close };
}
async function gallery(product, startIdx = 0) {
  const imgs = sortImgs(product.product_images);
  if (!imgs.length) return;
  const u = await signUrls(imgs.map(i => i.path));
  let i = startIdx;
  const wrap = document.createElement('div'); wrap.className = 'gallery';
  const draw = () => {
    wrap.innerHTML = `<img class="big" src="${u(imgs[i].path)}"><div class="nav"><button class="btn ghost sm" data-d="-1">‹</button><span class="muted">${i + 1} / ${imgs.length}</span><button class="btn ghost sm" data-d="1">›</button></div>
    <div class="thumbs">${imgs.map((im, k) => `<img data-k="${k}" class="${k === i ? 'on' : ''}" src="${u(im.path)}">`).join('')}</div>`;
    $$('[data-d]', wrap).forEach(b => b.onclick = () => { i = (i + +b.dataset.d + imgs.length) % imgs.length; draw(); });
    $$('.thumbs img', wrap).forEach(im => im.onclick = () => { i = +im.dataset.k; draw(); });
  };
  draw();
  modal(`${product.code} — ${pName(product)}`, wrap, [], { width: 1000, onKey: e => { if (e.key === 'ArrowRight') { i = (i + 1) % imgs.length; draw(); } if (e.key === 'ArrowLeft') { i = (i - 1 + imgs.length) % imgs.length; draw(); } } });
}

/* ---------------- data table (ordenable, compacta, columnas ajustables) ---------------- */
function DataTable({ id, columns, rows, footer, onRowClick, onInput, rowClass }) {
  const wrap = document.createElement('div'); wrap.className = 'tbl-wrap';
  const table = document.createElement('table'); table.className = 'dt'; wrap.appendChild(table);
  let data = rows.slice(); let sort = { key: null, dir: 1 };
  const getV = (c, r) => c.sort ? c.sort(r) : (c.get ? c.get(r) : r[c.key]);
  const thead = document.createElement('thead'); const tr = document.createElement('tr');
  columns.forEach(c => {
    const th = document.createElement('th'); th.dataset.k = c.key; if (c.num) th.classList.add('num');
    th.innerHTML = `<span class="lbl">${esc(c.label)}</span><span class="arr"></span>${c.nosort ? '' : ''}<span class="rz"></span>`;
    const w = localStorage.getItem(`colw:${id}:${c.key}`); if (w) setW(th, +w);
    if (!c.nosort) th.addEventListener('click', e => { if (e.target.classList.contains('rz')) return; if (sort.key === c.key) sort.dir *= -1; else { sort.key = c.key; sort.dir = c.num ? -1 : 1; } renderBody(); });
    const rz = $('.rz', th);
    rz.addEventListener('mousedown', e => {
      e.preventDefault(); e.stopPropagation(); const x0 = e.clientX, w0 = th.offsetWidth;
      const mv = ev => setW(th, Math.max(30, w0 + ev.clientX - x0));
      const up = () => { document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up); localStorage.setItem(`colw:${id}:${c.key}`, th.offsetWidth); };
      document.addEventListener('mousemove', mv); document.addEventListener('mouseup', up);
    });
    rz.addEventListener('click', e => e.stopPropagation());
    rz.addEventListener('dblclick', e => { e.stopPropagation(); th.style.width = th.style.minWidth = th.style.maxWidth = ''; th.classList.remove('sized'); localStorage.removeItem(`colw:${id}:${c.key}`); });
    tr.appendChild(th);
  });
  function setW(th, w) { th.style.width = th.style.minWidth = th.style.maxWidth = w + 'px'; th.classList.add('sized'); }
  thead.appendChild(tr); table.appendChild(thead);
  const tbody = document.createElement('tbody'); table.appendChild(tbody);
  const tfoot = document.createElement('tfoot'); table.appendChild(tfoot);
  function sorted() {
    if (!sort.key) return data;
    const c = columns.find(x => x.key === sort.key);
    return data.slice().sort((a, b) => {
      let va = getV(c, a), vb = getV(c, b);
      const ea = va == null || va === '' || (typeof va === 'number' && isNaN(va)), eb = vb == null || vb === '' || (typeof vb === 'number' && isNaN(vb));
      if (ea && eb) return 0; if (ea) return 1; if (eb) return -1;
      if (c.num) return (va - vb) * sort.dir;
      return String(va).localeCompare(String(vb), 'es', { numeric: true, sensitivity: 'base' }) * sort.dir;
    });
  }
  function cellHtml(c, r) { return c.render ? c.render(r) : esc(c.get ? c.get(r) : r[c.key]); }
  function renderBody() {
    $$('th', thead).forEach(th => { $('.arr', th).textContent = th.dataset.k === sort.key ? (sort.dir === 1 ? '▲' : '▼') : ''; });
    const list = sorted();
    tbody.innerHTML = list.map((r, i) => `<tr data-i="${data.indexOf(r)}" class="${onRowClick ? 'click ' : ''}${rowClass ? rowClass(r) : ''}">${columns.map(c => `<td data-c="${c.key}" class="${c.num ? 'num ' : ''}${c.cls || ''}">${cellHtml(c, r)}</td>`).join('')}</tr>`).join('');
    renderFoot();
  }
  function renderFoot() {
    if (!footer) { tfoot.innerHTML = ''; return; }
    const f = footer(data); if (!f) { tfoot.innerHTML = ''; return; }
    tfoot.innerHTML = `<tr>${columns.map(c => `<td class="${c.num ? 'num' : ''}">${f[c.key] ?? ''}</td>`).join('')}</tr>`;
  }
  tbody.addEventListener('click', e => {
    if (!onRowClick) return; if (e.target.closest('input,button,select,textarea,a,summary,details,.thumb,.seeimgs')) return;
    const trEl = e.target.closest('tr'); if (trEl) onRowClick(data[+trEl.dataset.i], e);
  });
  if (onInput) ['input', 'change'].forEach(ev => tbody.addEventListener(ev, e => {
    const inp = e.target.closest('[data-f]'); if (!inp) return; const trEl = inp.closest('tr');
    onInput(data[+trEl.dataset.i], inp.dataset.f, inp.value, inp, trEl, ev);
  }));
  renderBody();
  return { el: wrap, table, refresh(r) { if (r) data = r.slice(); renderBody(); }, foot: renderFoot, get rows() { return data; }, tbody };
}

/* ---------------- auth & shell ---------------- */
async function boot() {
  const { data: { session } } = await sb.auth.getSession();
  S.session = session;
  sb.auth.onAuthStateChange((ev, s) => { if (ev === 'SIGNED_OUT') { S.session = null; S.profile = null; route(); } });
  if (!session) return showLogin();
  await loadProfile();
  route();
}
async function loadProfile() {
  const p = await q(sb.from('profiles').select('*').eq('id', S.session.user.id).maybeSingle());
  if (!p) { await sb.auth.signOut(); toast('Usuario sin acceso / User without access', 5000); return showLogin(); }
  S.profile = p; S.isAdmin = p.role === 'admin';
  S.lang = p.lang || (S.isAdmin ? 'es' : 'en'); localStorage.setItem('lang', S.lang); S.supplierName = '';
  S.settings = await q(sb.from('settings').select('*').eq('id', 1).maybeSingle()) || {};
  if (!S.isAdmin) { const s = await q(sb.from('suppliers').select('name').eq('id', p.supplier_id).maybeSingle()); S.supplierName = s?.name || ''; }
}
function shell() {
  $('#topbar').classList.remove('hidden');
  const PV = S.isAdmin && S.preview;
  const links = S.isAdmin && !PV ? [['#/rfqs', 'rfqs'], ['#/catalog', 'catalog'], ['#/suppliers', 'suppliers'], ['#/history', 'history'], ['#/settings', 'settings']] : [['#/my', 'myRfqs']];
  $('#nav').innerHTML = links.map(([h, k]) => `<a href="${h}" class="${location.hash.startsWith(h.split('/').slice(0, 2).join('/')) ? 'on' : ''}">${esc(t(k))}</a>`).join('');
  $('#brand').textContent = S.isAdmin && !PV ? 'Cotizaciones · Alsasa' : 'Alsasa · Supplier portal';
  $('#who').textContent = PV ? '' : (S.profile.full_name || S.profile.email || '') + (S.supplierName ? ' · ' + S.supplierName : '');
  let pb = $('#pvbar'); if (!pb) { pb = document.createElement('div'); pb.id = 'pvbar'; $('#topbar').after(pb); }
  pb.className = PV ? 'pvbar' : 'hidden';
  pb.innerHTML = PV ? `👁 ${esc(t('previewAs'))}: <b>${esc(S.preview.name)}</b> <button class="btn sm" id="pvExit">${esc(t('exitPreview'))}</button>` : '';
  if (PV) $('#pvExit').onclick = () => exitPreview();
  let pvb = $('#pvBtn'); if (!pvb) { pvb = document.createElement('button'); pvb.id = 'pvBtn'; pvb.className = 'btn ghost sm'; $('#topbar .right').prepend(pvb); }
  pvb.classList.toggle('hidden', !S.isAdmin || !!PV); pvb.textContent = '👁 ' + t('supplierView'); pvb.onclick = () => startPreview();
  $('#logout').textContent = t('logout'); $('#logout').onclick = () => sb.auth.signOut();
  $$('#langSwitch button').forEach(b => { b.classList.toggle('on', b.dataset.l === S.lang); b.onclick = async () => { S.lang = b.dataset.l; if (!PV) { localStorage.setItem('lang', S.lang); sb.from('profiles').update({ lang: S.lang }).eq('id', S.profile.id).then(() => { }); } route(); }; });
  document.documentElement.lang = S.lang;
}
async function showLogin() {
  $('#topbar').classList.add('hidden');
  let hasAdmin = true; try { hasAdmin = await q(sb.rpc('has_admin')); } catch (e) { }
  const L = S.lang;
  app().innerHTML = `<div class="login"><div class="card">
    <div class="row" style="justify-content:flex-end"><div class="lang" style="border-color:#cfd4da"><button data-l="es" style="color:#111">ES</button><button data-l="en" style="color:#111">EN</button></div></div>
    <h1>${hasAdmin ? esc(t('login')) : esc(t('setup'))}</h1>
    ${hasAdmin ? '' : `<p class="muted">${esc(t('setupText'))}</p><label class="f">${esc(t('name'))}<input id="lgName"></label><br>`}
    <label class="f">${esc(t('email'))}<input id="lgEmail" type="email" autocomplete="username"></label><br>
    <label class="f">${esc(hasAdmin ? t('password') : t('password8'))}<input id="lgPwd" type="password" autocomplete="current-password"></label><br>
    <button class="btn" id="lgBtn" style="width:100%">${esc(hasAdmin ? t('enter') : t('createAdmin'))}</button>
    <p id="lgErr" class="miss small"></p></div></div>`;
  $$('.login .lang button').forEach(b => { b.style.background = b.dataset.l === L ? '#e5e7eb' : 'none'; b.onclick = () => { S.lang = b.dataset.l; localStorage.setItem('lang', S.lang); showLogin(); }; });
  const go = async () => {
    const email = $('#lgEmail').value.trim(), password = $('#lgPwd').value; $('#lgErr').textContent = '';
    try {
      if (!hasAdmin) {
        const { data, error } = await sb.functions.invoke('users', { body: { action: 'bootstrap', email, password, full_name: $('#lgName').value.trim() } });
        if (error || data?.error) throw new Error(data?.error || await errMsg(error));
      }
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      S.session = data.session; await loadProfile(); if (!location.hash || location.hash === '#/') location.hash = S.isAdmin ? '#/rfqs' : '#/my'; route();
    } catch (e) { $('#lgErr').textContent = e.message; }
  };
  $('#lgBtn').onclick = go; $('#lgPwd').onkeydown = e => { if (e.key === 'Enter') go(); };
}
async function errMsg(error) { try { const j = await error.context.json(); return j.error || error.message; } catch (e) { return error?.message || String(error); } }
async function fn(body) { const { data, error } = await sb.functions.invoke('users', { body }); if (error) throw new Error(await errMsg(error)); if (data?.error) throw new Error(data.error); return data; }

window.addEventListener('hashchange', () => route());
async function route() {
  if (!S.session || !S.profile) return showLogin();
  const h = location.hash || (S.isAdmin ? '#/rfqs' : '#/my');
  const [, page, id] = h.split('/');
  shell();
  app().innerHTML = '<div class="loading">…</div>';
  try {
    if (S.isAdmin && S.preview) {
      if (page === 'quote' && id) return await pageQuote(id);
      if (page === 'pq' && id) return await pageQuote(null, id);
      return await pageMy();
    }
    if (S.isAdmin) {
      if (page === 'rfq' && id) return await pageRfq(id);
      if (page === 'quote' && id) return await pageQuote(id);
      if (page === 'catalog') return await pageCatalog();
      if (page === 'product' && id) return await pageProduct(id);
      if (page === 'suppliers') return await pageSuppliers();
      if (page === 'history') return await pageHistory();
      if (page === 'settings') return await pageSettings();
      return await pageRfqs();
    } else {
      if (page === 'quote' && id) return await pageQuote(id);
      return await pageMy();
    }
  } catch (e) { fail(e); app().innerHTML = `<div class="banner warn">${esc(e.message)}</div>`; }
}

/* ================= ADMIN: lista de solicitudes ================= */
async function pageRfqs() {
  const rows = await q(sb.from('rfq_summary').select('*').order('created_at', { ascending: false }));
  app().innerHTML = `<div class="row"><h1>${esc(t('rfqs'))}</h1><span class="spacer"></span><button class="btn" id="newRfq">${esc(t('newRfq'))}</button></div><div class="card" id="tbl"></div>`;
  const dt = DataTable({
    id: 'rfqs', rows, onRowClick: r => location.hash = '#/rfq/' + r.id,
    columns: [
      { key: 'po_number', label: t('po'), render: r => `<b>${esc(r.po_number)}</b>` },
      { key: 'title', label: t('title') },
      { key: 'rfq_date', label: t('date'), render: r => fmtDate(r.rfq_date) },
      { key: 'due_date', label: t('due'), render: r => fmtDate(r.due_date) },
      { key: 'status', label: t('status'), render: r => stTag(r.status) },
      { key: 'n_items', label: t('items'), num: true, get: r => +r.n_items },
      { key: 'total_ctn', label: t('ctns'), num: true, get: r => +r.total_ctn, render: r => fmt(r.total_ctn) },
      { key: 'total_pcs', label: t('pcs'), num: true, get: r => +r.total_pcs, render: r => fmt(r.total_pcs) },
      { key: 'total_cbm', label: t('cbm'), num: true, get: r => +r.total_cbm, render: r => fmt(r.total_cbm, 2) },
      { key: 'answers', label: t('answers'), num: true, get: r => +r.n_answered, render: r => `${r.n_answered} / ${r.n_suppliers}` },
    ]
  });
  $('#tbl').appendChild(dt.el);
  $('#newRfq').onclick = () => {
    const today = new Date().toISOString().slice(0, 10);
    const m = modal(t('newRfq'), `<div class="grid"><label class="f">${t('po')}<input id="nPo"></label><label class="f wide">${t('title')}<input id="nTitle"></label><label class="f">${t('date')}<input id="nDate" type="date" value="${today}"></label><label class="f">${t('due')}<input id="nDue" type="date"></label></div>`,
      [[t('cancel'), 'ghost'], [t('save'), '', async () => {
        const po = $('#nPo').value.trim(); if (!po) { toast(t('po') + '?'); return false; }
        const r = await q(sb.from('rfqs').insert({ po_number: po, title: $('#nTitle').value.trim() || null, rfq_date: $('#nDate').value || today, due_date: $('#nDue').value || null, payment_terms: S.settings.default_payment || null, containers: null }).select().single());
        location.hash = '#/rfq/' + r.id;
      }]]);
    setTimeout(() => $('#nPo').focus(), 50);
  };
}

/* ================= ADMIN: detalle de solicitud ================= */
async function loadRfqItems(rfqId) {
  return await q(sb.from('rfq_items').select('*, products(*, product_images(*))').eq('rfq_id', rfqId).order('sort'));
}
async function pageRfq(id, tab) {
  const rfq = await q(sb.from('rfqs').select('*').eq('id', id).single());
  const items = await loadRfqItems(id);
  const rss = await q(sb.from('rfq_suppliers').select('*, suppliers(name)').eq('rfq_id', id).order('created_at'));
  const quotes = rss.length ? await q(sb.from('quotes').select('*').in('rfq_supplier_id', rss.map(r => r.id))) : [];
  const u = await signUrls(items.map(i => mainImg(i.products)?.path));
  tab = tab || sessionStorage.getItem('rfqtab:' + id) || 'items';
  const locked = rfq.status === 'closed';
  const tot = items.reduce((a, i) => (a.ctn += i.qty_ctn, a.pcs += i.qty_ctn * i.pcs_per_ctn, a.cbm += i.qty_ctn * (+i.cbm_per_ctn || 0), a), { ctn: 0, pcs: 0, cbm: 0 });
  app().innerHTML = `
  <div class="row"><a href="#/rfqs">${t('back')}</a></div>
  <div class="row"><h1>${esc(rfq.po_number)} ${rfq.title ? '· ' + esc(rfq.title) : ''}</h1>${stTag(rfq.status)}<span class="spacer"></span>
    ${rfq.status === 'draft' ? `<button class="btn ok" id="send">${t('sendToSuppliers')}</button>` : ''}
    ${rfq.status === 'sent' ? `<button class="btn ghost" id="closeR">${t('closeRfq')}</button>` : ''}
    ${rfq.status === 'closed' ? `<button class="btn ghost" id="reopen">${t('reopen')}</button>` : ''}
    <button class="btn ghost" id="pvRfq">👁 ${t('supplierView')}</button>
    <button class="btn ghost" id="pdfRfq">${t('pdfRfq')}</button>
    <button class="btn ghost" id="dup">${t('duplicate')}</button>
    <button class="btn danger" id="delR">${t('delete')}</button></div>
  ${rfq.status === 'draft' ? `<div class="banner warn">${t('draftInfo')}</div>` : ''}
  <div class="kpis"><div class="kpi"><b>${items.length}</b><span>${t('items')}</span></div><div class="kpi"><b>${fmt(tot.ctn)}</b><span>${t('ctns')}</span></div><div class="kpi"><b>${fmt(tot.pcs)}</b><span>${t('pcs')}</span></div><div class="kpi"><b>${fmt(tot.cbm, 2)}</b><span>${t('cbm')}</span></div><div class="kpi"><b>${rss.filter(r => ['submitted', 'approved'].includes(r.status)).length} / ${rss.length}</b><span>${t('answers')}</span></div></div>
  <div class="tabs"><a data-t="items">${t('items')}</a><a data-t="suppliers">${t('invitedSuppliers')}</a><a data-t="compare">${t('comparison')}</a><a data-t="header">${t('headerTab')}</a></div>
  <div id="tabBody"></div>`;
  $$('.tabs a').forEach(a => { a.classList.toggle('on', a.dataset.t === tab); a.onclick = () => { sessionStorage.setItem('rfqtab:' + id, a.dataset.t); pageRfq(id, a.dataset.t); }; });
  const reload = () => pageRfq(id, tab);
  const setStatus = async s => { await q(sb.from('rfqs').update({ status: s }).eq('id', id)); reload(); };
  $('#send') && ($('#send').onclick = async () => { if (!items.length) return toast(t('noItems')); if (!rss.length) return toast(t('noSuppliers')); await setStatus('sent'); toast(t('st_sent')); });
  $('#closeR') && ($('#closeR').onclick = () => setStatus('closed'));
  $('#reopen') && ($('#reopen').onclick = () => setStatus('sent'));
  $('#delR').onclick = async () => { if (!confirm(t('confirmDelete'))) return; await q(sb.from('rfqs').delete().eq('id', id)); location.hash = '#/rfqs'; };
  $('#dup').onclick = async () => {
    const { id: _, created_at, ...rest } = rfq;
    const n = await q(sb.from('rfqs').insert({ ...rest, po_number: rfq.po_number + '-COPIA', status: 'draft', rfq_date: new Date().toISOString().slice(0, 10) }).select().single());
    if (items.length) await q(sb.from('rfq_items').insert(items.map(i => ({ rfq_id: n.id, product_id: i.product_id, qty_ctn: i.qty_ctn, pcs_per_ctn: i.pcs_per_ctn, cbm_per_ctn: i.cbm_per_ctn, note: i.note, sort: i.sort }))));
    location.hash = '#/rfq/' + n.id;
  };
  $('#pvRfq').onclick = () => startPreview(id);
  $('#pdfRfq').onclick = () => pdfDialog({ rfq, items, rs: null, quotes: [], supplierName: '' });
  const body = $('#tabBody');

  if (tab === 'header') {
    const f = (k, lab, type = 'text', cls = '') => `<label class="f ${cls}">${lab}<input data-k="${k}" type="${type}" value="${esc(rfq[k] ?? '')}"></label>`;
    body.innerHTML = `<div class="card"><div class="grid">${f('po_number', t('po'))}${f('title', t('title'), 'text', 'wide')}${f('rfq_date', t('date'), 'date')}${f('due_date', t('due'), 'date')}
      ${f('incoterm', t('incoterm'))}${f('port', t('port'))}${f('payment_terms', t('payment'), 'text', 'wide')}${f('shipment_time', t('shipment'))}${f('containers', t('containers'))}
      <label class="f full">${t('tolerance')}<input data-k="tolerance" value="${esc(rfq.tolerance ?? '')}"></label>
      <label class="f full">${t('remarks')}<textarea data-k="remarks">${esc(rfq.remarks ?? '')}</textarea></label></div><br>
      <button class="btn" id="saveH">${t('save')}</button></div>`;
    $('#saveH').onclick = async () => { const o = {}; $$('[data-k]', body).forEach(i => o[i.dataset.k] = i.value.trim() || null); if (!o.po_number) return toast(t('po') + '?'); await q(sb.from('rfqs').update(o).eq('id', id)); toast(t('saved')); reload(); };
    return;
  }

  if (tab === 'items') {
    body.innerHTML = `${rfq.status === 'sent' ? `<div class="banner warn">${t('sentWarn')}</div>` : ''}
      <div class="row" style="margin-bottom:8px">${locked ? '' : `<button class="btn" id="addCat">${t('addFromCatalog')}</button><button class="btn ghost" id="paste">${t('pasteExcel')}</button>`}<span class="spacer"></span><span id="svd" class="saved"></span></div><div class="card" id="itbl"></div>`;
    const dt = DataTable({
      id: 'rfqitems', rows: items,
      columns: [
        { key: 'img', label: t('photo'), nosort: true, render: r => thumbHtml(r.products, u) },
        { key: 'code', label: t('code'), get: r => r.products.code, render: r => `<b>${esc(r.products.code)}</b>` },
        { key: 'desc', label: t('description'), get: r => pName(r.products), render: r => `<div class="desc">${esc(pName(r.products))}</div>` },
        { key: 'pcs_per_ctn', label: t('pcsCtn'), num: true },
        { key: 'qty_ctn', label: t('ctns'), num: true, render: r => locked ? fmt(r.qty_ctn) : `<input class="cell" data-f="qty_ctn" type="number" min="0" step="1" value="${r.qty_ctn}">` },
        { key: 'pcs', label: t('pcs'), num: true, get: r => r.qty_ctn * r.pcs_per_ctn, render: r => locked ? fmt(r.qty_ctn * r.pcs_per_ctn) : `<input class="cell" data-f="pcs" type="number" min="0" step="${r.pcs_per_ctn}" value="${r.qty_ctn * r.pcs_per_ctn}">` },
        { key: 'cbm_per_ctn', label: t('cbmCtn'), num: true, get: r => +r.cbm_per_ctn, render: r => fmt(r.cbm_per_ctn, 4) },
        { key: 'cbmt', label: t('cbmTotal'), num: true, get: r => r.qty_ctn * (+r.cbm_per_ctn || 0), render: r => fmt(r.qty_ctn * (+r.cbm_per_ctn || 0), 3) },
        { key: 'note', label: t('note'), render: r => locked ? esc(r.note) : `<input class="cell wide" data-f="note" value="${esc(r.note ?? '')}">` },
        { key: 'x', label: '', nosort: true, render: r => locked ? '' : `<button class="btn danger sm" data-del="${r.id}">${t('remove')}</button>` },
      ],
      footer: rows => { const s = rows.reduce((a, i) => (a.c += i.qty_ctn, a.p += i.qty_ctn * i.pcs_per_ctn, a.v += i.qty_ctn * (+i.cbm_per_ctn || 0), a), { c: 0, p: 0, v: 0 }); return { code: t('total'), qty_ctn: fmt(s.c), pcs: fmt(s.p), cbmt: fmt(s.v, 3) }; },
      onInput: (r, f, v, inp, tr, ev) => {
        if (f === 'pcs') { if (ev !== 'change') return; const c = Math.ceil((num(v) || 0) / r.pcs_per_ctn); r.qty_ctn = c; inp.value = c * r.pcs_per_ctn; $('[data-f=qty_ctn]', tr).value = c; }
        else if (f === 'qty_ctn') { r.qty_ctn = Math.max(0, Math.round(num(v) || 0)); if (ev === 'input') $('[data-f=pcs]', tr).value = r.qty_ctn * r.pcs_per_ctn; }
        else if (f === 'note') { r.note = v; }
        $('[data-c=cbmt]', tr).textContent = fmt(r.qty_ctn * (+r.cbm_per_ctn || 0), 3);
        dt.foot(); saveItem(r);
      }
    });
    const saveItem = debounce(async r => { $('#svd').textContent = t('saving'); try { await q(sb.from('rfq_items').update({ qty_ctn: r.qty_ctn, note: r.note || null }).eq('id', r.id)); $('#svd').textContent = t('saved'); } catch (e) { fail(e); } }, 500);
    $('#itbl').appendChild(dt.el);
    if (!items.length) $('#itbl').insertAdjacentHTML('afterbegin', `<p class="muted">${t('noItems')}</p>`);
    bindThumbs(dt.tbody, items.map(i => i.products));
    dt.tbody.addEventListener('click', async e => { const b = e.target.closest('[data-del]'); if (!b) return; if (!confirm(t('confirmDelete'))) return; await q(sb.from('rfq_items').delete().eq('id', b.dataset.del)); reload(); });
    $('#addCat') && ($('#addCat').onclick = () => addFromCatalog(rfq, items, reload));
    $('#paste') && ($('#paste').onclick = () => pasteExcel(rfq, items, reload));
    return;
  }

  if (tab === 'suppliers') {
    const all = await q(sb.from('suppliers').select('id,name').eq('active', true).order('name'));
    const avail = all.filter(s => !rss.some(r => r.supplier_id === s.id));
    body.innerHTML = `<div class="row" style="margin-bottom:8px">${locked ? '' : `<select id="supSel">${avail.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select><button class="btn" id="addSup" ${avail.length ? '' : 'disabled'}>${t('addSupplier')}</button>`}<a href="#/suppliers" class="small">${t('newSupplier')}…</a></div><div class="card" id="stbl"></div>`;
    const totFor = rs => { let a = 0, n = 0; items.forEach(i => { const qq = quotes.find(x => x.rfq_supplier_id === rs.id && x.rfq_item_id === i.id); if (qq?.unit_price != null) { a += qq.unit_price * i.pcs_per_ctn * i.qty_ctn; n++; } }); return { a, n }; };
    const rows = rss.map(r => ({ ...r, ...totFor(r) }));
    const dt = DataTable({
      id: 'rfqsups', rows, onRowClick: r => location.hash = '#/quote/' + r.id,
      columns: [
        { key: 'name', label: t('supplier'), get: r => r.suppliers.name, render: r => `<b>${esc(r.suppliers.name)}</b>` },
        { key: 'status', label: t('status'), render: r => stTag(r.status) },
        { key: 'submitted_at', label: t('submittedOn'), render: r => r.submitted_at ? fmtDate(r.submitted_at.slice(0, 10)) : '' },
        { key: 'n', label: t('items'), num: true, render: r => `<span class="${r.n < items.length ? 'miss' : ''}">${r.n} / ${items.length}</span>` },
        { key: 'a', label: t('amount') + ' USD', num: true, render: r => r.n ? fmt(r.a, 2) : '' },
        { key: 'supplier_comment', label: t('comment') },
        { key: 'acts', label: '', nosort: true, render: r => `<button class="btn sm ghost" data-v="${r.id}">${t('view')}</button> ${locked ? '' : `<button class="btn sm danger" data-rm="${r.id}">${t('remove')}</button>`}` },
      ]
    });
    $('#stbl').appendChild(dt.el);
    if (!rss.length) $('#stbl').insertAdjacentHTML('afterbegin', `<p class="muted">${t('noSuppliers')}</p>`);
    dt.tbody.addEventListener('click', async e => {
      const v = e.target.closest('[data-v]'); if (v) location.hash = '#/quote/' + v.dataset.v;
      const rm = e.target.closest('[data-rm]'); if (rm) { if (!confirm(t('confirmDelete'))) return; await q(sb.from('rfq_suppliers').delete().eq('id', rm.dataset.rm)); reload(); }
    });
    $('#addSup') && ($('#addSup').onclick = async () => { await q(sb.from('rfq_suppliers').insert({ rfq_id: id, supplier_id: $('#supSel').value })); reload(); });
    return;
  }

  if (tab === 'compare') {
    const sups = rss;
    const qmap = {}; quotes.forEach(x => qmap[x.rfq_supplier_id + ':' + x.rfq_item_id] = x);
    const rows = items.map(i => {
      const prices = sups.map(s => qmap[s.id + ':' + i.id]?.unit_price).map(v => v == null ? null : +v);
      const valid = prices.filter(v => v != null && v > 0); const min = valid.length ? Math.min(...valid) : null;
      const bestIdx = prices.findIndex(v => v === min);
      return { ...i, prices, min, best: bestIdx >= 0 && min != null ? sups[bestIdx].suppliers.name : '' };
    });
    const cols = [
      { key: 'img', label: t('photo'), nosort: true, render: r => thumbHtml(r.products, u) },
      { key: 'code', label: t('code'), get: r => r.products.code, render: r => `<b>${esc(r.products.code)}</b>` },
      { key: 'desc', label: t('description'), get: r => pName(r.products), render: r => `<div class="desc">${esc(pName(r.products))}</div>` },
      { key: 'qty_ctn', label: t('ctns'), num: true, render: r => fmt(r.qty_ctn) },
      { key: 'pcs', label: t('pcs'), num: true, get: r => r.qty_ctn * r.pcs_per_ctn, render: r => fmt(r.qty_ctn * r.pcs_per_ctn) },
    ];
    sups.forEach((s, k) => cols.push({
      key: 's' + k, label: s.suppliers.name.split(' ').slice(0, 2).join(' '), num: true, get: r => r.prices[k],
      render: r => { const qq = qmap[s.id + ':' + r.id]; const v = r.prices[k]; return v == null ? '' : `<span class="${v === r.min && sups.length > 1 ? 'best' : ''}" title="${esc(qq?.comment || '')}">${fmtP(v)}${qq?.comment ? ' 💬' : ''}</span>`; }
    }));
    cols.push({ key: 'best', label: t('bestSupplier') });
    cols.push({ key: 'bestamt', label: t('amount') + ' (' + t('best').toLowerCase() + ')', num: true, get: r => r.min == null ? null : r.min * r.pcs_per_ctn * r.qty_ctn, render: r => r.min == null ? '' : fmt(r.min * r.pcs_per_ctn * r.qty_ctn, 2) });
    const dt = DataTable({
      id: 'compare', rows, columns: cols,
      footer: rows => {
        const f = { code: t('total') + ' USD' };
        sups.forEach((s, k) => { let a = 0, n = 0; rows.forEach(r => { if (r.prices[k] != null) { a += r.prices[k] * r.pcs_per_ctn * r.qty_ctn; n++; } }); f['s' + k] = n ? `${fmt(a, 2)}<div class="small ${n < rows.length ? 'miss' : 'muted'}">${n}/${rows.length}</div>` : ''; });
        f.bestamt = fmt(rows.reduce((a, r) => a + (r.min == null ? 0 : r.min * r.pcs_per_ctn * r.qty_ctn), 0), 2);
        return f;
      }
    });
    body.innerHTML = `<p class="muted small">${S.lang === 'es' ? 'Precio unitario por pieza (USD). En verde el más bajo. 💬 = el proveedor dejó comentario (pasa el mouse).' : 'Unit price per piece (USD). Lowest in green.'}</p><div class="card" id="ctbl"></div>`;
    $('#ctbl').appendChild(dt.el);
    bindThumbs(dt.tbody, items.map(i => i.products));
  }
}
function thumbHtml(p, u) {
  const im = mainImg(p); const n = (p.product_images || []).length;
  return im ? `<img class="thumb" data-pid="${p.id}" src="${u(im.path)}" loading="lazy">${n > 1 ? `<span class="seeimgs" data-pid="${p.id}">${esc(t('seeImages'))} (${n})</span>` : ''}` : `<div class="noimg">—</div>`;
}
function bindThumbs(root, products) {
  root.addEventListener('click', e => { const el = e.target.closest('[data-pid]'); if (!el) return; const p = products.find(x => x.id === el.dataset.pid); if (p) gallery(p); });
}
async function addFromCatalog(rfq, items, reload) {
  const prods = await q(sb.from('products').select('*, product_images(*)').eq('active', true).order('code'));
  const u = await signUrls(prods.map(p => mainImg(p)?.path));
  const have = new Set(items.map(i => i.product_id));
  const box = document.createElement('div');
  box.innerHTML = `<div class="row" style="margin-bottom:8px"><input id="fq" placeholder="${t('search')}" style="width:260px"><span class="spacer"></span><span class="muted" id="selc"></span></div><div id="ptbl" style="max-height:60vh;overflow:auto"></div>`;
  const sel = new Map();
  const dt = DataTable({
    id: 'pick', rows: prods,
    columns: [
      { key: 'chk', label: '✓', nosort: true, render: p => have.has(p.id) ? '✔' : `<input type="checkbox" data-f="chk" ${sel.has(p.id) ? 'checked' : ''}>` },
      { key: 'img', label: t('photo'), nosort: true, render: p => thumbHtml(p, u) },
      { key: 'code', label: t('code'), render: p => `<b>${esc(p.code)}</b>` },
      { key: 'name', label: t('description'), get: p => pName(p) },
      { key: 'pcs_per_ctn', label: t('pcsCtn'), num: true },
      { key: 'qty', label: t('ctns'), nosort: true, num: true, render: p => have.has(p.id) ? '' : `<input class="cell" type="number" min="0" data-f="qty" value="${sel.get(p.id) ?? ''}">` },
    ],
    onInput: (p, f, v, inp) => { if (f === 'chk') { inp.checked ? sel.set(p.id, sel.get(p.id) || 0) : sel.delete(p.id); } if (f === 'qty') { sel.set(p.id, Math.max(0, Math.round(num(v) || 0))); const c = inp.closest('tr').querySelector('[data-f=chk]'); if (c) c.checked = true; } $('#selc').textContent = sel.size + ' ✓'; }
  });
  $('#ptbl', box).appendChild(dt.el); bindThumbs(dt.tbody, prods);
  $('#fq', box).oninput = e => { const s = e.target.value.toLowerCase(); dt.refresh(prods.filter(p => (p.code + ' ' + p.name_en + ' ' + (p.name_es || '')).toLowerCase().includes(s))); };
  modal(t('selectProducts'), box, [[t('cancel'), 'ghost'], [t('addSelected'), '', async () => {
    if (!sel.size) return;
    let sort = Math.max(0, ...items.map(i => i.sort)) + 1;
    const rows = [...sel].map(([pid, qty]) => { const p = prods.find(x => x.id === pid); return { rfq_id: rfq.id, product_id: pid, qty_ctn: qty || 0, pcs_per_ctn: p.pcs_per_ctn, cbm_per_ctn: p.cbm_per_ctn, sort: sort++ }; });
    await q(sb.from('rfq_items').insert(rows)); reload();
  }]], { width: 1000 });
}
async function pasteExcel(rfq, items, reload) {
  const prods = await q(sb.from('products').select('id,code,pcs_per_ctn,cbm_per_ctn'));
  modal(t('pasteExcel'), `<p class="muted">${t('pasteHelp')}</p><div class="row" style="margin-bottom:6px">${t('qtyIn')}: <select id="pu"><option value="ctn">${t('ctns')}</option><option value="pcs">${t('pcs')}</option></select></div><textarea id="pt" style="min-height:220px;font-family:monospace" placeholder="CM-ANT0921020AZ\t168"></textarea><p id="pnf" class="miss small"></p>`,
    [[t('cancel'), 'ghost'], [t('save'), '', async () => {
      const unit = $('#pu').value; const notf = []; const ins = []; const upd = [];
      let sort = Math.max(0, ...items.map(i => i.sort)) + 1;
      $('#pt').value.split(/\r?\n/).map(l => l.split(/\t|;|,(?=\s*\d)/)).forEach(([c, v]) => {
        c = (c || '').trim().toUpperCase(); if (!c) return; const p = prods.find(x => x.code.toUpperCase() === c); if (!p) { notf.push(c); return; }
        let qn = num(String(v || '').replace(/,/g, '').trim()) || 0; if (unit === 'pcs') qn = Math.ceil(qn / p.pcs_per_ctn);
        const ex = items.find(i => i.product_id === p.id);
        ex ? upd.push([ex.id, qn]) : ins.push({ rfq_id: rfq.id, product_id: p.id, qty_ctn: qn, pcs_per_ctn: p.pcs_per_ctn, cbm_per_ctn: p.cbm_per_ctn, sort: sort++ });
      });
      if (ins.length) await q(sb.from('rfq_items').insert(ins));
      for (const [iid, qn] of upd) await q(sb.from('rfq_items').update({ qty_ctn: qn }).eq('id', iid));
      if (notf.length) { $('#pnf').textContent = t('notFound') + ': ' + notf.join(', '); toast(`${ins.length + upd.length} OK`); reload(); return false; }
      reload();
    }]], { width: 700 });
}

/* ================= Vista proveedor (admin) ================= */
async function startPreview(rfqId) {
  let opts;
  if (rfqId) {
    const rss = await q(sb.from('rfq_suppliers').select('id, supplier_id, suppliers(name)').eq('rfq_id', rfqId));
    opts = rss.map(r => ({ id: r.supplier_id, name: r.suppliers.name, rs: r.id }));
  } else {
    opts = (await q(sb.from('suppliers').select('id,name').eq('active', true).order('name'))).map(s => ({ id: s.id, name: s.name }));
  }
  const go = o => {
    S.preview = { id: o.id, name: o.name, lang: S.lang, back: rfqId ? '#/rfq/' + rfqId : (location.hash || '#/rfqs') }; sessionStorage.setItem('preview', JSON.stringify(S.preview));
    S.lang = 'en';
    location.hash = o.rs ? '#/quote/' + o.rs : (rfqId ? '#/pq/' + rfqId : '#/my'); route();
  };
  if (!rfqId && opts.length === 1) return go(opts[0]);
  const box = document.createElement('div');
  box.innerHTML = opts.map((o, k) => `<button class="btn ghost" style="display:block;width:100%;margin-bottom:6px;text-align:left" data-k="${k}">${esc(o.name)}</button>`).join('') +
    (rfqId ? `<button class="btn ghost" style="display:block;width:100%;text-align:left" data-k="g">${esc(t('anySupplier'))}</button>` : '');
  const m = modal(t('chooseSupplier'), box, [], { width: 460 });
  $$('[data-k]', box).forEach(b => b.onclick = () => { m.close(); go(b.dataset.k === 'g' ? { id: null, name: t('anySupplier') } : opts[+b.dataset.k]); });
}
function exitPreview() {
  const back = S.preview?.back; S.lang = S.preview?.lang || 'es'; S.preview = null; sessionStorage.removeItem('preview');
  location.hash = back || '#/rfqs'; route();
}

/* ================= Cotización (proveedor y admin) ================= */
async function pageMy() {
  const PV = S.isAdmin && S.preview;
  let qry = sb.from('rfq_suppliers').select('*, rfqs(*)').order('created_at', { ascending: false });
  if (PV) qry = qry.eq('supplier_id', S.preview.id || '00000000-0000-0000-0000-000000000000');
  const rows = await q(qry);
  const counts = {};
  if (rows.length) { const its = await q(sb.from('rfq_items').select('rfq_id').in('rfq_id', rows.map(r => r.rfq_id))); its.forEach(i => counts[i.rfq_id] = (counts[i.rfq_id] || 0) + 1); }
  app().innerHTML = `<h1>${t('myRfqs')}</h1><div class="card" id="tbl"></div>`;
  const dt = DataTable({
    id: 'my', rows, onRowClick: r => location.hash = '#/quote/' + r.id,
    columns: [
      { key: 'po', label: t('po'), get: r => r.rfqs.po_number, render: r => `<b>${esc(r.rfqs.po_number)}</b>` },
      { key: 'title', label: t('title'), get: r => r.rfqs.title },
      { key: 'date', label: t('date'), get: r => r.rfqs.rfq_date, render: r => fmtDate(r.rfqs.rfq_date) },
      { key: 'due', label: t('due'), get: r => r.rfqs.due_date, render: r => fmtDate(r.rfqs.due_date) },
      { key: 'items', label: t('items'), num: true, get: r => counts[r.rfq_id] || 0 },
      { key: 'status', label: t('status'), render: r => r.rfqs.status === 'closed' ? stTag('closed') : r.rfqs.status === 'draft' ? `<span class="st st-draft">${esc(t('previewDraft'))}</span>` : stTag(r.status) },
    ]
  });
  $('#tbl').appendChild(dt.el);
  if (!rows.length) $('#tbl').innerHTML = `<p class="muted">${t('noData')}</p>`;
}

async function pageQuote(rsId, previewRfqId) {
  const PV = !!(S.isAdmin && S.preview), adm = S.isAdmin && !PV;
  const rs = rsId ? await q(sb.from('rfq_suppliers').select('*, rfqs(*), suppliers(name)').eq('id', rsId).single())
    : { id: null, status: 'invited', supplier_comment: '', admin_comment: '', suppliers: { name: t('anySupplier') }, rfqs: await q(sb.from('rfqs').select('*').eq('id', previewRfqId).single()) };
  const rfq = rs.rfqs;
  const items = await loadRfqItems(rfq.id);
  const quotes = rsId ? await q(sb.from('quotes').select('*').eq('rfq_supplier_id', rsId)) : [];
  const qm = {}; quotes.forEach(x => qm[x.rfq_item_id] = x);
  const u = await signUrls(items.map(i => mainImg(i.products)?.path));
  const editable = !S.isAdmin && rfq.status === 'sent' && ['invited', 'in_progress', 'returned'].includes(rs.status);
  const looks = editable || (PV && ['draft', 'sent'].includes(rfq.status) && ['invited', 'in_progress', 'returned'].includes(rs.status));
  const dis = PV ? 'disabled' : '';
  let prev = {};
  if (adm && items.length) {
    const hist = await q(sb.from('price_history').select('product_id,unit_price,rfq_date,po_number,supplier').in('product_id', items.map(i => i.product_id)).neq('po_number', rfq.po_number).order('rfq_date', { ascending: false }));
    hist.forEach(h => { if (!prev[h.product_id]) prev[h.product_id] = h; });
  }
  const rows = items.map(i => ({ ...i, q: qm[i.id] || { unit_price: null, comment: '' } }));
  const amt = r => r.q.unit_price == null ? null : r.q.unit_price * r.pcs_per_ctn * r.qty_ctn;
  app().innerHTML = `
    <div class="row"><a href="${adm ? '#/rfq/' + rfq.id : '#/my'}">${t('back')}</a></div>
    <div class="row"><h1>${adm ? esc(rs.suppliers.name) + ' · ' : t('yourQuote') + ' · '}${esc(rfq.po_number)} ${rfq.title ? '· ' + esc(rfq.title) : ''}</h1>${rfq.status === 'closed' ? stTag('closed') : stTag(rs.status)}<span class="spacer"></span><span id="svd" class="saved"></span>
      <button class="btn ghost" id="pdf">${t('pdf')}</button>
      ${adm && rs.status === 'submitted' ? `<button class="btn ok" id="appr">${t('approve')}</button><button class="btn ghost" id="ret">${t('returnQ')}</button>` : ''}
      ${adm && rs.status === 'approved' ? `<button class="btn ghost" id="ret">${t('returnQ')}</button>` : ''}
      ${looks ? `<button class="btn ok" id="submit" ${dis}>${t('submitQuote')}</button>` : ''}</div>
    ${PV && rfq.status === 'draft' ? `<div class="banner warn">${t('previewDraft')}</div>` : ''}${PV ? `<p class="muted small">${t('previewNoEdit')}</p>` : ''}
    ${rs.status === 'returned' && rs.admin_comment ? `<div class="banner warn">${t('returnedMsg')} <b>${esc(rs.admin_comment)}</b></div>` : ''}
    ${!adm && rs.status === 'submitted' ? `<div class="banner ok">${t('quoteSubmitted')}</div>` : ''}
    <div class="card"><div class="grid small">
      <div><span class="muted">${t('date')}</span><br><b>${fmtDate(rfq.rfq_date)}</b></div>
      ${rfq.due_date ? `<div><span class="muted">${t('dueBy')}</span><br><b>${fmtDate(rfq.due_date)}</b></div>` : ''}
      <div><span class="muted">${t('incoterm')}</span><br><b>${esc([rfq.incoterm, rfq.port].filter(Boolean).join(' '))}</b></div>
      ${rfq.payment_terms ? `<div><span class="muted">${t('payment')}</span><br><b>${esc(rfq.payment_terms)}</b></div>` : ''}
      ${rfq.shipment_time ? `<div><span class="muted">${t('shipment')}</span><br><b>${esc(rfq.shipment_time)}</b></div>` : ''}
      ${rfq.containers ? `<div><span class="muted">${t('containers')}</span><br><b>${esc(rfq.containers)}</b></div>` : ''}
      ${rfq.remarks ? `<div class="full"><span class="muted">${t('remarks')}</span><br>${esc(rfq.remarks)}</div>` : ''}
    </div></div>
    ${looks ? `<p class="muted small">${t('priceHint')}</p>` : ''}
    <div class="card" id="qtbl"></div>
    <div class="card"><label class="f">${t('generalComment')}<textarea id="gc" ${editable ? '' : 'disabled'}>${esc(rs.supplier_comment || '')}</textarea></label>
    ${adm ? `<br><label class="f">${t('adminComment')}<textarea id="ac">${esc(rs.admin_comment || '')}</textarea></label>` : ''}</div>`;
  const cols = [
    { key: 'img', label: t('photo'), nosort: true, render: r => thumbHtml(r.products, u) },
    { key: 'code', label: t('code'), get: r => r.products.code, render: r => `<b>${esc(r.products.code)}</b>${adm && r.products.supplier_ref ? `<div class="small muted">${esc(r.products.supplier_ref)}</div>` : ''}` },
    {
      key: 'desc', label: t('description'), get: r => pName(r.products), render: r => {
        const p = r.products; const sp = pSpecs(p);
        return `<div class="desc">${esc(pName(p))}${r.note ? `<div class="small" style="color:var(--warn)">${esc(r.note)}</div>` : ''}${pComp(p) ? `<details class="specs"><summary>${t('components')}</summary><pre>${esc(pComp(p))}</pre></details>` : ''}${sp ? `<details class="specs"><summary>${t('specs')}</summary><pre>${esc(sp)}</pre></details>` : ''}</div>`;
      }
    },
    { key: 'pcs_per_ctn', label: t('pcsCtn'), num: true },
    { key: 'qty_ctn', label: t('ctns'), num: true, render: r => fmt(r.qty_ctn) },
    { key: 'pcs', label: t('pcs'), num: true, get: r => r.qty_ctn * r.pcs_per_ctn, render: r => fmt(r.qty_ctn * r.pcs_per_ctn) },
    { key: 'cbmt', label: t('cbmTotal'), num: true, get: r => r.qty_ctn * (+r.cbm_per_ctn || 0), render: r => fmt(r.qty_ctn * (+r.cbm_per_ctn || 0), 3) },
    { key: 'price', label: t('unitPrice') + ' USD', num: true, get: r => r.q.unit_price == null ? null : +r.q.unit_price, render: r => looks ? `<input class="cell" ${dis} data-f="price" type="number" min="0" step="0.0001" value="${r.q.unit_price ?? ''}">` : fmtP(r.q.unit_price) },
    { key: 'ctnp', label: t('ctnPrice'), num: true, get: r => r.q.unit_price == null ? null : r.q.unit_price * r.pcs_per_ctn, render: r => r.q.unit_price == null ? '' : fmt(r.q.unit_price * r.pcs_per_ctn, 2) },
    { key: 'amt', label: t('amount'), num: true, get: amt, render: r => amt(r) == null ? '' : fmt(amt(r), 2) },
    { key: 'comment', label: t('comment'), get: r => r.q.comment, render: r => looks ? `<input class="cell wide" ${dis} data-f="comment" value="${esc(r.q.comment || '')}">` : esc(r.q.comment || '') },
  ];
  if (adm) cols.push({ key: 'prev', label: t('prevPrice'), num: true, get: r => prev[r.product_id]?.unit_price, render: r => { const h = prev[r.product_id]; if (!h) return ''; const d = r.q.unit_price != null ? (r.q.unit_price - h.unit_price) / h.unit_price : null; return `<span title="${esc(h.supplier + ' · ' + h.po_number + ' · ' + h.rfq_date)}">${fmtP(h.unit_price)}</span>${d != null && Math.abs(d) > 0.0001 ? `<div class="small" style="color:${d > 0 ? 'var(--bad)' : 'var(--ok)'}">${d > 0 ? '+' : ''}${(d * 100).toFixed(1)}%</div>` : ''}`; } });
  const dt = DataTable({
    id: 'quote', rows, columns: cols,
    footer: rs_ => { const s = rs_.reduce((a, r) => (a.c += r.qty_ctn, a.p += r.qty_ctn * r.pcs_per_ctn, a.v += r.qty_ctn * (+r.cbm_per_ctn || 0), a.a += amt(r) || 0, a.n += r.q.unit_price != null ? 1 : 0, a), { c: 0, p: 0, v: 0, a: 0, n: 0 }); return { code: t('total'), qty_ctn: fmt(s.c), pcs: fmt(s.p), cbmt: fmt(s.v, 3), price: `<span class="small ${s.n < rs_.length ? 'miss' : 'muted'}">${s.n}/${rs_.length}</span>`, amt: 'USD ' + fmt(s.a, 2) }; },
    onInput: (r, f, v, inp, tr, ev) => {
      if (f === 'price') { const n = num(v); r.q.unit_price = n == null ? null : n; $('[data-c=ctnp]', tr).textContent = n == null ? '' : fmt(n * r.pcs_per_ctn, 2); $('[data-c=amt]', tr).textContent = n == null ? '' : fmt(amt(r), 2); dt.foot(); }
      if (f === 'comment') r.q.comment = v;
      saveQ(r);
    }
  });
  const pending = new Map();
  const flush = debounce(async () => {
    const batch = [...pending.values()]; pending.clear(); if (!batch.length) return;
    $('#svd').textContent = t('saving');
    try { await q(sb.from('quotes').upsert(batch.map(r => ({ rfq_supplier_id: rsId, rfq_item_id: r.id, unit_price: r.q.unit_price, comment: r.q.comment || null })), { onConflict: 'rfq_supplier_id,rfq_item_id' })); $('#svd').textContent = '✓ ' + t('saved'); }
    catch (e) { fail(e); $('#svd').textContent = ''; }
  }, 600);
  const saveQ = r => { pending.set(r.id, r); flush(); };
  $('#qtbl').appendChild(dt.el); bindThumbs(dt.tbody, items.map(i => i.products));
  if (editable) $('#gc').addEventListener('input', debounce(async e => { await q(sb.from('rfq_suppliers').update({ supplier_comment: e.target.value || null }).eq('id', rsId)); $('#svd').textContent = '✓ ' + t('saved'); }, 700));
  if (adm) $('#ac').addEventListener('input', debounce(async e => { await q(sb.from('rfq_suppliers').update({ admin_comment: e.target.value || null }).eq('id', rsId)); $('#svd').textContent = '✓ ' + t('saved'); }, 700));
  !PV && $('#submit') && ($('#submit').onclick = async () => {
    flush(); await new Promise(r => setTimeout(r, 800));
    const miss = rows.filter(r => r.q.unit_price == null).length;
    if (miss && !confirm(`${miss} ${t('missingPrices')}`)) return;
    if (!miss && !confirm(t('confirmSubmit'))) return;
    await q(sb.from('rfq_suppliers').update({ status: 'submitted', supplier_comment: $('#gc').value || null }).eq('id', rsId));
    toast(t('quoteSubmitted')); pageQuote(rsId);
  });
  $('#appr') && ($('#appr').onclick = async () => { await q(sb.from('rfq_suppliers').update({ status: 'approved' }).eq('id', rsId)); pageQuote(rsId); });
  $('#ret') && ($('#ret').onclick = async () => {
    const c = prompt(t('adminComment') + ':', rs.admin_comment || ''); if (c === null) return;
    await q(sb.from('rfq_suppliers').update({ status: 'returned', admin_comment: c || null }).eq('id', rsId)); pageQuote(rsId);
  });
  $('#pdf').onclick = () => pdfDialog({ rfq, items, rs: { ...rs, supplier_comment: $('#gc').value }, quotes: rows.map(r => ({ rfq_item_id: r.id, ...r.q })), supplierName: rs.suppliers.name });
}

/* ================= PDF ================= */
function pdfDialog(ctx) {
  const L = S.lang;
  modal(t('pdfOptions'), `<div class="row" style="gap:18px"><label><input type="checkbox" id="oSpecs" checked> ${t('includeSpecs')}</label><label><input type="checkbox" id="oAnnex"> ${t('includeAnnex')}</label>
    <label>${t('lang')}: <select id="oLang"><option value="en" ${L === 'en' ? 'selected' : ''}>English</option><option value="es" ${L === 'es' ? 'selected' : ''}>Español</option></select></label></div>`,
    [[t('cancel'), 'ghost'], [t('generate'), '', async bt => { bt.textContent = t('generating'); await makePdf({ ...ctx, specs: $('#oSpecs').checked, annex: $('#oAnnex').checked, lang: $('#oLang').value }); }]], { width: 560 });
}
async function imgData(path, max = 360) {
  const u = await signUrls([path]); const url = u(path); if (!url) return null;
  try {
    const blob = await (await fetch(url)).blob(); const bmp = await createImageBitmap(blob);
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height)); const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(bmp, 0, 0, c.width, c.height);
    return { data: c.toDataURL('image/jpeg', 0.85), w: c.width, h: c.height };
  } catch (e) { console.warn(e); return null; }
}
const pdfTxt = v => v == null ? '' : String(v).normalize('NFKC').replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF\u2022\u2013\u2014\u20AC]/g, '');
async function makePdf({ rfq, items, rs, quotes, supplierName, specs, annex, lang }) {
  const T_ = k => tl(k, lang);
  const { jsPDF } = window.jspdf; const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 28;
  const st = S.settings || {};
  const qm = {}; (quotes || []).forEach(x => qm[x.rfq_item_id] = x);
  const withPrices = !!rs;
  const imgs = await Promise.all(items.map(i => { const m = mainImg(i.products); return m ? imgData(m.path) : null; }));
  // encabezado
  doc.setFillColor(31, 41, 55); doc.rect(0, 0, W, 6, 'F');
  doc.setTextColor(31, 41, 55); doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.text(pdfTxt(st.company_name), M, 32);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(90);
  doc.text(doc.splitTextToSize(pdfTxt([st.address, [st.phone, st.email].filter(Boolean).join(' · ')].filter(Boolean).join('\n')), 380), M, 45);
  doc.setTextColor(31, 41, 55); doc.setFont('helvetica', 'bold'); doc.setFontSize(18);
  const ttl = withPrices ? (lang === 'es' ? 'COTIZACIÓN' : 'QUOTATION') : (lang === 'es' ? 'SOLICITUD DE COTIZACIÓN' : 'REQUEST FOR QUOTATION');
  doc.text(ttl, W - M, 32, { align: 'right' });
  doc.setFontSize(9); doc.setFont('helvetica', 'normal');
  const meta = [[T_('po'), rfq.po_number], [T_('date'), rfq.rfq_date], rfq.due_date ? [T_('due'), rfq.due_date] : null].filter(Boolean);
  meta.forEach(([k, v], i) => { doc.setTextColor(110); doc.text(k + ':', W - M - 120, 48 + i * 12); doc.setTextColor(31, 41, 55); doc.setFont('helvetica', 'bold'); doc.text(String(v || ''), W - M, 48 + i * 12, { align: 'right' }); doc.setFont('helvetica', 'normal'); });
  // banda de condiciones
  let y = 86;
  const terms = [[T_('supplier'), supplierName || '—'], [T_('incoterm'), [rfq.incoterm, rfq.port].filter(Boolean).join(' ')], [T_('payment'), rfq.payment_terms], [T_('shipment'), rfq.shipment_time], [T_('containers'), rfq.containers]].filter(x => x[1]);
  doc.setDrawColor(227, 230, 234); doc.setFillColor(246, 247, 249); doc.roundedRect(M, y - 12, W - 2 * M, 40, 4, 4, 'FD');
  const cw = (W - 2 * M) / terms.length;
  terms.forEach(([k, v], i) => { doc.setFontSize(7); doc.setTextColor(110); doc.text(k.toUpperCase(), M + 8 + i * cw, y - 2); doc.setFontSize(9); doc.setTextColor(31, 41, 55); doc.setFont('helvetica', 'bold'); doc.text(doc.splitTextToSize(pdfTxt(v), cw - 12).slice(0, 2), M + 8 + i * cw, y + 10); doc.setFont('helvetica', 'normal'); });
  y += 40;
  // tabla
  const head = [T_('photo'), T_('code'), T_('description'), T_('pcsCtn'), T_('ctns'), T_('pcs'), T_('cbmTotal')];
  if (withPrices) head.push(T_('unitPrice'), T_('ctnPrice'), T_('amount'), T_('comment'));
  const tot = { c: 0, p: 0, v: 0, a: 0 };
  const body = items.map(i => {
    const p = i.products; const qq = qm[i.id]; const up = qq?.unit_price == null ? null : +qq.unit_price;
    let d = pName(p, lang);
    if (i.note) d += `\n${T_('note')}: ${i.note}`;
    if (specs && pComp(p, lang)) d += `\n${T_('components')}:\n` + pComp(p, lang).split('\n').map(x => '• ' + x).join('\n');
    if (specs && pSpecs(p, lang)) d += `\n${T_('specs')}:\n` + pSpecs(p, lang);
    const pcs = i.qty_ctn * i.pcs_per_ctn, cbm = i.qty_ctn * (+i.cbm_per_ctn || 0), am = up == null ? null : up * i.pcs_per_ctn * i.qty_ctn;
    tot.c += i.qty_ctn; tot.p += pcs; tot.v += cbm; tot.a += am || 0;
    const r = ['', p.code, d, fmt(i.pcs_per_ctn), fmt(i.qty_ctn), fmt(pcs), fmt(cbm, 3)];
    if (withPrices) r.push(up == null ? '' : fmtP(up), up == null ? '' : fmt(up * i.pcs_per_ctn, 2), am == null ? '' : fmt(am, 2), qq?.comment || '');
    return r.map(pdfTxt);
  });
  const foot = ['', T_('total'), '', '', fmt(tot.c), fmt(tot.p), fmt(tot.v, 3)];
  if (withPrices) foot.push('', '', 'USD ' + fmt(tot.a, 2), '');
  const colStyles = { 0: { cellWidth: 62, minCellHeight: 58 }, 1: { cellWidth: 96, fontStyle: 'bold', fontSize: 7 }, 2: { cellWidth: 'auto' } };
  [3, 4, 5, 6, 7, 8, 9].forEach(k => colStyles[k] = { halign: 'center', cellWidth: k >= 7 ? 54 : 42 });
  if (withPrices) colStyles[10] = { cellWidth: 92, fontSize: 7 };
  doc.autoTable({
    startY: y, head: [head], body, foot: [foot], margin: { left: M, right: M, bottom: 30 }, theme: 'plain',
    styles: { fontSize: 7.4, cellPadding: 4, valign: 'middle', textColor: [31, 41, 55], lineColor: [227, 230, 234], lineWidth: { bottom: 0.6 } },
    headStyles: { fillColor: [31, 41, 55], textColor: 255, fontStyle: 'bold', halign: 'center', valign: 'middle' },
    footStyles: { fillColor: [243, 244, 246], fontStyle: 'bold', halign: 'center' },
    columnStyles: colStyles, showFoot: 'lastPage', rowPageBreak: 'avoid',
    didParseCell: d => { if (d.section === 'body' && d.column.index === 2) d.cell.styles.valign = 'top'; },
    didDrawCell: d => {
      if (d.section !== 'body' || d.column.index !== 0) return; const im = imgs[d.row.index]; if (!im) return;
      const bw = d.cell.width - 8, bh = Math.min(d.cell.height - 8, 54); const k = Math.min(bw / im.w, bh / im.h);
      const w = im.w * k, h = im.h * k; doc.addImage(im.data, 'JPEG', d.cell.x + (d.cell.width - w) / 2, d.cell.y + (d.cell.height - h) / 2, w, h);
    }
  });
  y = doc.lastAutoTable.finalY + 14;
  const notes = [[T_('tolerance'), rfq.tolerance], [T_('remarks'), rfq.remarks], withPrices ? [T_('generalComment') + ' (' + (supplierName || '') + ')', rs?.supplier_comment] : null].filter(x => x && x[1]);
  notes.forEach(([k, v]) => {
    const lines = doc.splitTextToSize(pdfTxt(v), W - 2 * M);
    if (y + 12 + lines.length * 10 > H - 30) { doc.addPage(); y = 40; }
    doc.setFontSize(8); doc.setTextColor(110); doc.setFont('helvetica', 'bold'); doc.text(k.toUpperCase(), M, y);
    doc.setFont('helvetica', 'normal'); doc.setTextColor(31, 41, 55); doc.setFontSize(8.5); doc.text(lines, M, y + 11); y += 18 + lines.length * 10;
  });
  // anexo de imágenes
  if (annex) {
    for (const i of items) {
      const list = sortImgs(i.products.product_images); if (!list.length) continue;
      doc.addPage(); doc.setFontSize(12); doc.setFont('helvetica', 'bold'); doc.setTextColor(31, 41, 55);
      doc.text(pdfTxt(`${i.products.code} - ${pName(i.products, lang)}`), M, 32); doc.setFont('helvetica', 'normal');
      const cols = 4, gap = 10, cwid = (W - 2 * M - gap * (cols - 1)) / cols, ch = cwid * 0.85; let k = 0, yy = 46;
      for (const im of list) {
        const d = await imgData(im.path, 700); if (!d) continue;
        if (k && k % cols === 0) { yy += ch + gap; if (yy + ch > H - 30) { doc.addPage(); yy = 40; } }
        const x = M + (k % cols) * (cwid + gap); const s = Math.min(cwid / d.w, ch / d.h);
        doc.setDrawColor(227, 230, 234); doc.rect(x, yy, cwid, ch);
        doc.addImage(d.data, 'JPEG', x + (cwid - d.w * s) / 2, yy + (ch - d.h * s) / 2, d.w * s, d.h * s); k++;
      }
    }
  }
  const n = doc.getNumberOfPages();
  for (let p = 1; p <= n; p++) { doc.setPage(p); doc.setFontSize(7.5); doc.setTextColor(140); doc.text(`${rfq.po_number}${supplierName ? ' · ' + supplierName : ''}`, M, H - 14); doc.text(`${lang === 'es' ? 'Página' : 'Page'} ${p}/${n}`, W - M, H - 14, { align: 'right' }); }
  doc.save(`${rfq.po_number}${supplierName ? '_' + supplierName.split(' ')[0] : ''}_${withPrices ? 'quotation' : 'RFQ'}.pdf`.replace(/[^\w.\-]+/g, '_'));
}

/* ================= ADMIN: catálogo ================= */
async function pageCatalog() {
  const prods = await q(sb.from('products').select('*, product_images(*)').order('code'));
  const u = await signUrls(prods.map(p => mainImg(p)?.path));
  app().innerHTML = `<div class="row"><h1>${t('catalog')}</h1><span class="muted">(${prods.length})</span><span class="spacer"></span><input id="fq" placeholder="${t('search')}" style="width:240px"><button class="btn" id="newP">${t('newProduct')}</button></div><div class="card" id="tbl"></div>`;
  const dt = DataTable({
    id: 'catalog', rows: prods, onRowClick: p => location.hash = '#/product/' + p.id,
    columns: [
      { key: 'img', label: t('photo'), nosort: true, render: p => thumbHtml(p, u) },
      { key: 'code', label: t('code'), render: p => `<b>${esc(p.code)}</b>` },
      { key: 'supplier_ref', label: t('ref') },
      { key: 'name_en', label: t('nameEn'), render: p => `<div class="desc">${esc(p.name_en)}</div>` },
      { key: 'name_es', label: t('nameEs'), render: p => `<div class="desc">${esc(p.name_es)}</div>` },
      { key: 'pcs_per_ctn', label: t('pcsCtn'), num: true },
      { key: 'cbm_per_ctn', label: t('cbmCtn'), num: true, get: p => +p.cbm_per_ctn, render: p => fmt(p.cbm_per_ctn, 4) },
      { key: 'nimg', label: t('images'), num: true, get: p => p.product_images.length },
      { key: 'active', label: t('active'), get: p => p.active ? '✔' : '✖' },
    ]
  });
  $('#tbl').appendChild(dt.el); bindThumbs(dt.tbody, prods);
  $('#fq').oninput = e => { const s = e.target.value.toLowerCase(); dt.refresh(prods.filter(p => [p.code, p.name_en, p.name_es, p.supplier_ref].join(' ').toLowerCase().includes(s))); };
  $('#newP').onclick = async () => { const code = prompt(t('code') + ':'); if (!code) return; const p = await q(sb.from('products').insert({ code: code.trim().toUpperCase(), name_en: code.trim().toUpperCase() }).select().single()); location.hash = '#/product/' + p.id; };
}
async function resizeImage(file, max = 1600) {
  const bmp = await createImageBitmap(file); const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(bmp, 0, 0, c.width, c.height);
  return await new Promise(r => c.toBlob(r, 'image/jpeg', 0.86));
}
async function pageProduct(id) {
  const p = await q(sb.from('products').select('*, product_images(*)').eq('id', id).single());
  const imgs = sortImgs(p.product_images); const u = await signUrls(imgs.map(i => i.path));
  const f = (k, lab, type = 'text', cls = '') => `<label class="f ${cls}">${lab}<input data-k="${k}" type="${type}" ${type === 'number' ? 'step="any"' : ''} value="${esc(p[k] ?? '')}"></label>`;
  const ta = (k, lab) => `<label class="f wide">${lab}<textarea data-k="${k}" style="min-height:130px">${esc(p[k] ?? '')}</textarea></label>`;
  app().innerHTML = `<div class="row"><a href="#/catalog">${t('back')}</a></div>
  <div class="row"><h1>${esc(p.code)}</h1><span class="spacer"></span><button class="btn danger" id="delP">${t('delete')}</button></div>
  <div class="card"><div class="grid">${f('code', t('code'))}${f('supplier_ref', t('ref'))}${f('category', t('category'))}${f('pcs_per_ctn', t('pcsCtn'), 'number')}${f('cbm_per_ctn', t('cbmCtn'), 'number')}
  <label class="f">${t('active')}<select data-k="active"><option value="true" ${p.active ? 'selected' : ''}>✔</option><option value="false" ${!p.active ? 'selected' : ''}>✖</option></select></label>
  ${f('name_en', t('nameEn'), 'text', 'full')}${f('name_es', t('nameEs'), 'text', 'full')}
  ${ta('specs_en', t('specsEn'))}${ta('specs_es', t('specsEs'))}${ta('components_en', t('componentsEn'))}${ta('components_es', t('componentsEs'))}</div><br>
  <button class="btn" id="saveP">${t('save')}</button></div>
  <div class="card"><div class="row"><h2 style="margin:0">${t('images')} (${imgs.length})</h2><span class="spacer"></span><label class="btn ghost">${t('uploadImages')}<input type="file" id="up" accept="image/*" multiple hidden></label></div><br>
  <div class="imgs">${imgs.map((im, k) => `<div class="im ${k === 0 ? 'main' : ''}"><img src="${u(im.path)}" data-k="${k}"><div class="acts">
    ${k === 0 ? `<span class="small" style="color:var(--accent);font-weight:600">★ ${t('main')}</span>` : `<button class="btn sm ghost" data-main="${im.id}">★ ${t('setMain')}</button>`}
    <button class="btn sm ghost" data-mv="${k}:-1" ${k === 0 ? 'disabled' : ''}>‹</button><button class="btn sm ghost" data-mv="${k}:1" ${k === imgs.length - 1 ? 'disabled' : ''}>›</button>
    <button class="btn sm danger" data-del="${im.id}">✕</button></div></div>`).join('')}</div></div>`;
  $('#saveP').onclick = async () => {
    const o = {}; $$('[data-k]').forEach(i => { let v = i.value.trim(); o[i.dataset.k] = v === '' ? null : v; });
    o.active = o.active === 'true'; o.pcs_per_ctn = Math.max(1, Math.round(+o.pcs_per_ctn || 1)); o.cbm_per_ctn = num(o.cbm_per_ctn); if (!o.name_en) o.name_en = o.code;
    await q(sb.from('products').update(o).eq('id', id)); toast(t('saved')); pageProduct(id);
  };
  $('#delP').onclick = async () => { if (!confirm(t('confirmDelete'))) return; try { await q(sb.from('products').delete().eq('id', id)); location.hash = '#/catalog'; } catch (e) { await q(sb.from('products').update({ active: false }).eq('id', id)); toast(S.lang === 'es' ? 'Está usado en solicitudes: se marcó como inactivo' : 'Used in requests: set inactive', 4000); pageProduct(id); } };
  $$('.imgs img').forEach(im => im.onclick = () => gallery(p, +im.dataset.k));
  const reorder = async list => { for (let k = 0; k < list.length; k++) await q(sb.from('product_images').update({ sort: k, is_main: k === 0 }).eq('id', list[k].id)); pageProduct(id); };
  $$('[data-main]').forEach(b => b.onclick = () => { const l = imgs.slice(); const i = l.findIndex(x => x.id === b.dataset.main); l.unshift(...l.splice(i, 1)); reorder(l); });
  $$('[data-mv]').forEach(b => b.onclick = () => { const [k, d] = b.dataset.mv.split(':').map(Number); const l = imgs.slice(); [l[k], l[k + d]] = [l[k + d], l[k]]; reorder(l); });
  $$('.imgs [data-del]').forEach(b => b.onclick = async () => { if (!confirm(t('confirmDelete'))) return; const im = imgs.find(x => x.id === b.dataset.del); await q(sb.from('product_images').delete().eq('id', im.id)); if (!im.path.startsWith('excel/')) await sb.storage.from(BUCKET).remove([im.path]); reorder(imgs.filter(x => x.id !== im.id)); });
  $('#up').onchange = async e => {
    const files = [...e.target.files]; if (!files.length) return; toast(t('saving'));
    let k = imgs.length;
    for (const file of files) {
      const blob = await resizeImage(file); const path = `${id}/${crypto.randomUUID()}.jpg`;
      const { error } = await sb.storage.from(BUCKET).upload(path, blob, { contentType: 'image/jpeg' }); if (error) { fail(error); continue; }
      await q(sb.from('product_images').insert({ product_id: id, path, sort: k, is_main: k === 0 })); k++;
    }
    pageProduct(id);
  };
}

/* ================= ADMIN: proveedores ================= */
async function pageSuppliers() {
  const sups = await q(sb.from('suppliers').select('*').order('name'));
  const profs = await q(sb.from('profiles').select('*').eq('role', 'supplier'));
  app().innerHTML = `<div class="row"><h1>${t('suppliers')}</h1><span class="spacer"></span><button class="btn" id="newS">${t('newSupplier')}</button></div><div class="card" id="tbl"></div>`;
  const dt = DataTable({
    id: 'suppliers', rows: sups, onRowClick: s => editSupplier(s, profs.filter(p => p.supplier_id === s.id)),
    columns: [
      { key: 'name', label: t('supplier'), render: s => `<b>${esc(s.name)}</b>` },
      { key: 'contact_name', label: t('contact') }, { key: 'email', label: t('email') }, { key: 'phone', label: t('phone') },
      { key: 'users', label: t('users'), num: true, get: s => profs.filter(p => p.supplier_id === s.id).length },
      { key: 'active', label: t('active'), get: s => s.active ? '✔' : '✖' },
    ]
  });
  $('#tbl').appendChild(dt.el);
  $('#newS').onclick = () => editSupplier({ active: true }, []);
}
function editSupplier(s, users) {
  const f = (k, lab, cls = '') => `<label class="f ${cls}">${lab}<input data-k="${k}" value="${esc(s[k] ?? '')}"></label>`;
  const box = document.createElement('div');
  box.innerHTML = `<div class="grid">${f('name', t('supplier'), 'full')}${f('contact_name', t('contact'))}${f('email', t('email'))}${f('phone', t('phone'))}
    <label class="f">${t('active')}<select data-k="active"><option value="true" ${s.active ? 'selected' : ''}>✔</option><option value="false" ${!s.active ? 'selected' : ''}>✖</option></select></label>
    ${f('address', t('address'), 'full')}<label class="f full">${t('notes')}<textarea data-k="notes">${esc(s.notes ?? '')}</textarea></label></div>
    ${s.id ? `<h2>${t('access')}</h2><div id="ulist"></div>
    <div class="row" style="margin-top:8px"><input id="uEmail" placeholder="${t('email')}" type="email"><input id="uName" placeholder="${t('name')}"><input id="uPwd" placeholder="${t('password8')}" style="width:140px"><button class="btn sm ghost" id="gen">${t('generatePwd')}</button>
    <select id="uLang"><option value="en">EN</option><option value="es">ES</option></select><button class="btn sm" id="uAdd">${t('createAccess')}</button></div><div id="creds"></div>` : ''}`;
  const drawUsers = () => {
    const l = $('#ulist', box); if (!l) return;
    l.innerHTML = users.length ? `<table class="dt"><tbody>${users.map(u => `<tr><td>${esc(u.email)}</td><td>${esc(u.full_name || '')}</td><td>${esc((u.lang || '').toUpperCase())}</td><td><button class="btn sm ghost" data-pw="${u.id}">${t('resetPwd')}</button> <button class="btn sm danger" data-ud="${u.id}">${t('delete')}</button></td></tr>`).join('')}</tbody></table>` : `<p class="muted">—</p>`;
    $$('[data-pw]', l).forEach(b => b.onclick = async () => { const pw = prompt(t('password8'), genPwd()); if (!pw) return; try { await fn({ action: 'set_password', user_id: b.dataset.pw, password: pw }); showCreds(users.find(x => x.id === b.dataset.pw).email, pw); } catch (e) { fail(e); } });
    $$('[data-ud]', l).forEach(b => b.onclick = async () => { if (!confirm(t('confirmDelete'))) return; try { await fn({ action: 'delete_user', user_id: b.dataset.ud }); users = users.filter(x => x.id !== b.dataset.ud); drawUsers(); } catch (e) { fail(e); } });
  };
  const showCreds = (email, pw) => { $('#creds', box).innerHTML = `<div class="banner ok" style="margin-top:10px">${t('copyCreds')}<br><b>${t('portalUrl')}:</b> ${esc(location.origin + location.pathname)}<br><b>${t('email')}:</b> ${esc(email)}<br><b>${t('password')}:</b> ${esc(pw)}</div>`; };
  const m = modal(s.id ? s.name : t('newSupplier'), box, [[t('cancel'), 'ghost'], [t('save'), '', async () => {
    const o = {}; $$('[data-k]', box).forEach(i => o[i.dataset.k] = i.value.trim() || null); o.active = o.active === 'true';
    if (!o.name) { toast(t('supplier') + '?'); return false; }
    if (s.id) await q(sb.from('suppliers').update(o).eq('id', s.id)); else await q(sb.from('suppliers').insert(o));
    pageSuppliers();
  }]], { width: 820 });
  drawUsers();
  if (s.id) {
    $('#gen', box).onclick = () => $('#uPwd', box).value = genPwd();
    $('#uAdd', box).onclick = async () => {
      const email = $('#uEmail', box).value.trim(), pw = $('#uPwd', box).value.trim();
      try {
        const r = await fn({ action: 'create_user', role: 'supplier', supplier_id: s.id, email, password: pw, full_name: $('#uName', box).value.trim() || null, lang: $('#uLang', box).value });
        users.push({ id: r.id, email, full_name: $('#uName', box).value.trim(), lang: $('#uLang', box).value }); drawUsers(); showCreds(email, pw);
        $('#uEmail', box).value = $('#uPwd', box).value = $('#uName', box).value = '';
      } catch (e) { fail(e); }
    };
  }
}

/* ================= ADMIN: historial ================= */
async function pageHistory() {
  const rows = await q(sb.from('price_history').select('*').order('rfq_date', { ascending: false }));
  const prods = await q(sb.from('products').select('id,name_en,name_es'));
  const pn = {}; prods.forEach(p => pn[p.id] = p);
  app().innerHTML = `<div class="row"><h1>${t('history')}</h1><span class="spacer"></span><input id="fq" placeholder="${t('filterCode')}" style="width:260px"></div><div class="card" id="tbl"></div>`;
  const dt = DataTable({
    id: 'history', rows,
    columns: [
      { key: 'code', label: t('code'), render: r => `<b>${esc(r.code)}</b>` },
      { key: 'desc', label: t('description'), get: r => pn[r.product_id] ? pName(pn[r.product_id]) : '', render: r => `<div class="desc">${esc(pn[r.product_id] ? pName(pn[r.product_id]) : '')}</div>` },
      { key: 'supplier', label: t('supplier') },
      { key: 'po_number', label: t('po') },
      { key: 'rfq_date', label: t('date'), render: r => fmtDate(r.rfq_date) },
      { key: 'unit_price', label: t('unitPrice') + ' USD', num: true, get: r => +r.unit_price, render: r => fmtP(r.unit_price) },
      { key: 'pcs_per_ctn', label: t('pcsCtn'), num: true },
      { key: 'ctnp', label: t('ctnPrice'), num: true, get: r => r.unit_price * r.pcs_per_ctn, render: r => fmt(r.unit_price * r.pcs_per_ctn, 2) },
      { key: 'status', label: t('status'), render: r => stTag(r.status) },
    ]
  });
  $('#tbl').appendChild(dt.el);
  $('#fq').oninput = e => { const s = e.target.value.toLowerCase(); dt.refresh(rows.filter(r => (r.code + ' ' + r.supplier + ' ' + r.po_number).toLowerCase().includes(s))); };
}

/* ================= ADMIN: configuración ================= */
async function pageSettings() {
  const st = await q(sb.from('settings').select('*').eq('id', 1).single());
  const admins = await q(sb.from('profiles').select('*').eq('role', 'admin'));
  const f = (k, lab, cls = '') => `<label class="f ${cls}">${lab}<input data-k="${k}" value="${esc(st[k] ?? '')}"></label>`;
  app().innerHTML = `<h1>${t('settings')}</h1>
  <div class="card"><h2 style="margin-top:0">${t('company')}</h2><div class="grid">${f('company_name', t('companyName'), 'wide')}${f('phone', t('phone'))}${f('email', t('email'))}${f('address', t('address'), 'full')}</div><br><button class="btn" id="saveS">${t('save')}</button></div>
  <div class="card"><h2 style="margin-top:0">${t('admins')}</h2>
  <table class="dt"><tbody>${admins.map(a => `<tr><td>${esc(a.email)}</td><td>${esc(a.full_name || '')}</td><td><button class="btn sm ghost" data-pw="${a.id}">${t('resetPwd')}</button></td></tr>`).join('')}</tbody></table>
  <div class="row" style="margin-top:8px"><input id="aEmail" placeholder="${t('email')}"><input id="aName" placeholder="${t('name')}"><input id="aPwd" placeholder="${t('password8')}"><button class="btn sm" id="aAdd">${t('addAdmin')}</button></div></div>`;
  $('#saveS').onclick = async () => { const o = {}; $$('[data-k]').forEach(i => o[i.dataset.k] = i.value.trim() || null); await q(sb.from('settings').update(o).eq('id', 1)); S.settings = { ...S.settings, ...o }; toast(t('saved')); };
  $$('[data-pw]').forEach(b => b.onclick = async () => { const pw = prompt(t('password8')); if (!pw) return; try { await fn({ action: 'set_password', user_id: b.dataset.pw, password: pw }); toast(t('saved')); } catch (e) { fail(e); } });
  $('#aAdd').onclick = async () => { try { await fn({ action: 'create_user', role: 'admin', email: $('#aEmail').value.trim(), password: $('#aPwd').value.trim(), full_name: $('#aName').value.trim() || null, lang: 'es' }); toast(t('saved')); pageSettings(); } catch (e) { fail(e); } };
}

boot();
