(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],
N='5548999694145',rm=matchMedia('(prefers-reduced-motion: reduce)').matches,
ops=$$('#op button'),pers=$$('#per button'),esp=$$('#esp button'),zap=$('#zap'),err=$('#err'),form=$('#form'),
on=l=>l.filter(b=>b.getAttribute('aria-pressed')==='true');

/* mensagem do WhatsApp */
function texto(){
const nome=$('#nome').value.trim(),pet=$('#pet').value.trim(),tipo=(on(esp)[0]||{dataset:{}}).dataset.v||'',obs=$('#obs').value.trim(),
a=on(ops).map(b=>b.dataset.v).join(', ')||'Atendimento geral',
p=(on(pers)[0]||pers[0]).dataset.v,
meupet=[pet,tipo&&(pet?'('+tipo+')':tipo)].filter(Boolean).join(' '),
L=['Olá! 🐾 Vim pelo site do *Pet Shop Bicho Urbano* e gostaria de pedir atendimento.',''];
if(nome)L.push('👤 *Meu nome:* '+nome);
if(meupet)L.push('🐶 *Meu pet:* '+meupet);
L.push('📌 *Assunto:* '+a,'🕒 *Melhor período:* '+p);
if(obs)L.push('📝 *Detalhes:* '+obs);
L.push('','Podem me informar os horários disponíveis? Desde já, obrigado!');
return L.join('\n')}
const link=()=>{zap.href='https://wa.me/'+N+'?text='+encodeURIComponent(texto())};

/* efeitos */
function burst(el,n){
if(rm)return;
const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,E=['🐶','🐱','🐾','💚'];
for(let i=0;i<n;i++){
const s=document.createElement('i');s.className='pum';s.textContent=E[i%4];
s.style.left=x+'px';s.style.top=y+'px';document.body.append(s);
const a=Math.random()*6.28,d=60+Math.random()*100;
s.animate([{transform:'translate(-50%,-50%) scale(.6)',opacity:1},
{transform:'translate(calc(-50% + '+Math.cos(a)*d+'px),calc(-50% + '+Math.sin(a)*d+'px)) rotate(360deg) scale(1.2)',opacity:0}],
{duration:900,easing:'ease-out'}).onfinish=()=>s.remove()}}
function aviso(t){
const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;
document.body.append(d);setTimeout(()=>d.remove(),3500)}

/* formulário */
ops.forEach(b=>b.addEventListener('click',()=>{
const ativo=b.getAttribute('aria-pressed')!=='true';
b.setAttribute('aria-pressed',String(ativo));err.hidden=true;link();
if(ativo)burst(b,5)}));
pers.forEach(b=>b.addEventListener('click',()=>{
pers.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));link()}));
esp.forEach(b=>b.addEventListener('click',()=>{
const ativo=b.getAttribute('aria-pressed')!=='true';
esp.forEach(x=>x.setAttribute('aria-pressed',String(ativo&&x===b)));link()}));
form.addEventListener('input',link);
form.addEventListener('submit',e=>e.preventDefault());
link();

zap.addEventListener('click',e=>{
if(!on(ops).length){
e.preventDefault();err.hidden=false;
form.classList.remove('shake');void form.offsetWidth;form.classList.add('shake');
$('#op').scrollIntoView({behavior:rm?'auto':'smooth',block:'center'});
ops[0].focus({preventScroll:true});return}
link();burst(zap,14);aviso('Abrindo o WhatsApp… é só tocar em enviar. 💚')});

/* entrada ao rolar e contador */
function cont(n){
const to=+n.dataset.to;if(rm)return;
const t0=performance.now();
(function f(t){
const k=Math.min((t-t0)/1400,1);
n.textContent=Math.round(to*(1-Math.pow(1-k,3)));
if(k<1)requestAnimationFrame(f)})(t0)}
const rv=$$('.rv');
rv.forEach(el=>{
const irmaos=[...el.parentElement.children].filter(c=>c.classList.contains('rv'));
el.style.setProperty('--i',irmaos.indexOf(el))});
if(!('IntersectionObserver' in window)){rv.forEach(el=>el.classList.add('in'))}
else{
const io=new IntersectionObserver(l=>l.forEach(x=>{
if(!x.isIntersecting)return;
x.target.classList.add('in');
const n=x.target.querySelector('.num');if(n)cont(n);
io.unobserve(x.target)}),{threshold:.15});
rv.forEach(el=>io.observe(el))}

/* barra de progresso e menu */
const bar=$('.progress'),nav=$('.nav');
function rolar(){
const h=document.documentElement,m=h.scrollHeight-h.clientHeight;
bar.style.transform='scaleX('+(m>0?scrollY/m:0)+')';
nav.classList.toggle('sc',scrollY>30)}
addEventListener('scroll',rolar,{passive:true});rolar();

/* faixa de serviços sem emenda */
const mq=$('.marquee div');mq.innerHTML+=mq.innerHTML;

/* aberto agora (horário de Brasília, seg a sex, 7h30 às 19h) */
try{
const f=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()),
g=t=>f.find(p=>p.type===t).value,
min=(+g('hour'))*60+(+g('minute')),
ok=['Mon','Tue','Wed','Thu','Fri'].includes(g('weekday'))&&min>=540&&min<1110,
s=$('#st');
s.className='st '+(ok?'on':'off');
s.querySelector('b').textContent=ok?'Aberto agora':'Fechado agora';
s.hidden=false}catch(_){}
/* bichinhos flutuando no topo */
if(!rm){
const H=$('.hero'),E=['🐶','🐱','🐾'];
for(let i=0;i<10;i++){
const s=document.createElement('i');s.className='voa';s.textContent=E[i%3];
s.style.cssText='left:'+(Math.random()*92).toFixed(1)+'%;animation-duration:'+(6+Math.random()*5).toFixed(2)+'s;animation-delay:-'+(Math.random()*10).toFixed(2)+'s';
H.append(s)}}
})();
