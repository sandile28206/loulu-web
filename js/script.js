// ===== Editable settings =====
const CONFIG={whatsapp:'27785950159',email:'nokulungangeleka31@gmail.com',
 address:'4 New Street, Gandhi Square',mapQuery:'4 New Street, Gandhi Square',
 hours:[['Monday – Friday','09:00 – 17:00'],['Saturday','09:00 – 17:00'],['Sunday','09:00 – 17:00']],
 slots:['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00']};
const SERVICES=[
 {id:1,name:'Installation',desc:'Flawless wig and weave installation.',price:300,from:true,img:'frontal-install'},
 {id:2,name:'Frontal Pondos',desc:'Neat frontal pondo styling.',price:550,from:true,img:'frontal-pondo',pos:'center 15%'},
 {id:3,name:'Makeup',desc:'Glam makeup for any occasion.',price:450,from:true,img:'hero-glam'},
 {id:4,name:'Normal Pondo',desc:'Classic pondo hairstyle.',price:350,from:false,img:'pondo',pos:'center 65%'},
 {id:5,name:'Individual Lashes',desc:'Natural, fluffy individual lashes.',price:150,from:true,img:'lashes'},
 {id:6,name:'Tint',desc:'Brow and lash tint.',price:100,from:false,img:'tint',pos:'center'}];
const GALLERY=[{img:'frontal-install',cat:'Frontal & Installation'},{img:'hair-styling',cat:'Hair Styling'},{img:'hero-glam',cat:'Makeup'},{img:'lashes',cat:'Lashes'},{img:'frontal-pondo',cat:'Frontal & Installation',pos:'center 15%'},{img:'pondo',cat:'Pondo Hairstyles',pos:'center 65%'},{img:'tint',cat:'Brow Tint',pos:'center'}];
// ===== Helpers =====
const $=id=>document.getElementById(id),esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const price=s=>(s.from?'From ':'')+'R'+s.price,wa=t=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
let selTime='',selSvc='';
// ===== Nav =====
$('menuBtn').onclick=()=>{const o=$('menu').classList.toggle('open');$('menuBtn').setAttribute('aria-expanded',o)};
$('menu').onclick=e=>{if(e.target.tagName==='A')$('menu').classList.remove('open')};
$('yr').textContent=new Date().getFullYear();
// ===== Services =====
$('serviceGrid').innerHTML=SERVICES.map(s=>`<article class="card"><img src="images/${s.img}.jpg" alt="${esc(s.name)}" loading="lazy"${s.pos?` style="object-position:${s.pos}"`:''}><div><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>
<div class="price"><b>${price(s)}</b><a href="#book" class="btn" data-book="${s.id}">Book Now</a></div></div></article>`).join('');
$('serviceGrid').onclick=e=>{const b=e.target.closest('[data-book]');if(b){$('service').value=b.dataset.book;update()}};
// ===== Gallery =====
const cats=['All',...new Set(GALLERY.map(g=>g.cat))];
function drawGallery(f='All'){
 $('filters').innerHTML=cats.map(c=>`<button class="${c===f?'on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
 $('galleryGrid').innerHTML=GALLERY.filter(g=>f==='All'||g.cat===f).map(g=>`<button data-img="images/${g.img}.jpg" aria-label="View ${esc(g.cat)} photo"><img src="images/${g.img}.jpg" alt="${esc(g.cat)}" loading="lazy"${g.pos?` style="object-position:${g.pos}"`:''}></button>`).join('')
 }
$('filters').onclick=e=>{if(e.target.dataset.c)drawGallery(e.target.dataset.c)};
$('galleryGrid').onclick=e=>{const b=e.target.closest('[data-img]');if(b){$('lightbox').firstElementChild.src=b.dataset.img;$('lightbox').hidden=false}};
$('lightbox').onclick=()=>$('lightbox').hidden=true;document.onkeydown=e=>{if(e.key==='Escape')$('lightbox').hidden=true};
drawGallery();
// ===== Booking =====
$('service').innerHTML='<option value="">Select a service</option>'+SERVICES.map(s=>`<option value="${s.id}">${esc(s.name)} – ${price(s)}</option>`).join('');
const today=new Date().toISOString().slice(0,10);$('date').min=today;
function drawTimes(){const d=$('date').value,now=new Date(),isToday=d===today;
 $('times').innerHTML=d?CONFIG.slots.map(t=>{const past=isToday&&+t.slice(0,2)<=now.getHours();return `<button type="button" role="radio" class="${t===selTime?'on':''}" data-t="${t}" ${past?'disabled':''}>${t}</button>`}).join(''):'<span class="small">Choose a date first.</span>'}
$('times').onclick=e=>{if(e.target.dataset.t){selTime=e.target.dataset.t;drawTimes();update()}};
function update(){const s=SERVICES.find(x=>x.id==$('service').value),d=$('date').value;
 $('review').hidden=!(s&&d&&selTime);if(!$('review').hidden)$('review').innerHTML=`<b>Review:</b> ${esc(s.name)} · ${price(s)} · ${d} at ${selTime}`}
$('date').onchange=()=>{selTime='';drawTimes();update()};$('service').onchange=update;drawTimes();
$('bookForm').onsubmit=e=>{e.preventDefault();const s=SERVICES.find(x=>x.id==$('service').value),v=id=>$(id).value.trim();
 const bad=!s?'Please select a service.':!$('date').value?'Please choose a date.':!selTime?'Please select a time.':v('name').length<2?'Please enter your full name.':!/^[0-9+\s]{9,15}$/.test(v('phone'))?'Please enter a valid phone number.':!/^\S+@\S+\.\S+$/.test(v('email'))?'Please enter a valid email address.':'';
 $('err').textContent=bad;if(bad)return;
 const msg=`Hi Loulou Beauty Boutique, I'd like to book:\nService: ${s.name} (${price(s)})\nDate: ${$('date').value}\nTime: ${selTime}\nName: ${v('name')}\nPhone: ${v('phone')}\nEmail: ${v('email')}${v('notes')?'\nNotes: '+v('notes'):''}`;
 window.open(wa(msg),'_blank','noopener')};
// ===== Contact =====
$('waLink').href=wa('Hi Loulou Beauty Boutique, I would like to make a booking enquiry.');
$('hours').innerHTML=CONFIG.hours.map(h=>`<li>${esc(h[0])}: ${esc(h[1])}</li>`).join('');
$('address').textContent=CONFIG.address;$('mapLink').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(CONFIG.mapQuery);
$('contactForm').onsubmit=e=>{e.preventDefault();const n=$('cName').value.trim(),m=$('cEmail').value.trim(),t=$('cMsg').value.trim();
 const bad=!n?'Please enter your name.':!/^\S+@\S+\.\S+$/.test(m)?'Please enter a valid email.':!t?'Please write a message.':'';$('cErr').textContent=bad;if(bad)return;
 location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent('Website enquiry from '+n)}&body=${encodeURIComponent(t+'\n\nFrom: '+n+' ('+m+')')}`};
