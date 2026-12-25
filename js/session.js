/* =====================================================
   কাস্টমার লগইন (এই ফোন/ব্রাউজারে মনে রাখা)
   ===================================================== */

function getSession(){
  try{ return JSON.parse(localStorage.getItem('hp_session')) || null; }catch(e){ return null; }
}

function saveSession(r){
  try{
    localStorage.setItem('hp_session', JSON.stringify({ token: r.token, name: r.name, phone: r.phone, discount: Number(r.discount) || 0 }));
  }catch(e){}
  if (typeof buildMenu === 'function') buildMenu();
}

// এই কাস্টমারের ছাড় (শতকরা); লগ ইন না থাকলে 0
function discountPct(){
  const s = getSession();
  const n = s ? Number(s.discount) : 0;
  return n > 0 ? Math.min(90, n) : 0;
}
// ছাড় বসিয়ে টাকা (দুই দশমিক)
function disc(v){
  const p = discountPct();
  return p ? Math.round(v * (100 - p)) / 100 : v;
}
// "B&W Single (2.5 tk/page)" লেখায় ছাড় বসানো দাম
function discLabel(text){
  const p = discountPct();
  return p ? String(text).replace(/\((\d+(?:\.\d+)?) tk\//, (m, n) => '(' + (Math.round(Number(n) * (100 - p)) / 100) + ' tk/') : text;
}

function clearSession(){
  try{ localStorage.removeItem('hp_session'); }catch(e){}
  if (typeof buildMenu === 'function') buildMenu();
}

// বাংলা/ইংরেজি সংখ্যা ও +880 মিলিয়ে 01XXXXXXXXX; ভুল হলে ''
function normPhone(v){
  let p = String(v || '')
    .replace(/[০-৯]/g, c => '০১২৩৪৫৬৭৮৯'.indexOf(c))
    .replace(/\D/g, '')
    .replace(/^(00)?880/, '0');
  if (/^1\d{9}$/.test(p)) p = '0' + p;
  return /^01\d{9}$/.test(p) ? p : '';
}
