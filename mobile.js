document.querySelectorAll('.nav .tg').forEach(b=>b.addEventListener('click',()=>{const g=b.parentElement,o=!g.classList.contains('open');
 g.parentElement.querySelectorAll(':scope>.g').forEach(x=>{const on=x===g&&o;x.classList.toggle('open',on);x.querySelector('.tg').setAttribute('aria-expanded',on)})}));
(()=>{const nav=document.querySelector('header .nav');if(!nav)return;
const ul=nav.querySelector(':scope>ul'),res=nav.querySelector(':scope>a.ico'),home=ul.querySelector('li a');
const bar=document.createElement('div');bar.className='mbar';
bar.innerHTML=`<a href="${home.getAttribute('href')}">Ritu Kumari</a><button class="mbtn" type="button" aria-expanded="false" aria-controls="mmenu"><span>Menu</span><i aria-hidden="true"></i></button>`;
nav.prepend(bar);ul.id='mmenu';
if(res){const li=document.createElement('li');li.className='mres';li.appendChild(res.cloneNode(true));ul.appendChild(li)}
const btn=bar.querySelector('button'),lab=btn.querySelector('span');
const set=o=>{document.body.classList.toggle('mopen',o);btn.setAttribute('aria-expanded',o);lab.textContent=o?'Close':'Menu'};
btn.addEventListener('click',()=>set(!document.body.classList.contains('mopen')));
ul.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
matchMedia('(min-width:761px)').addEventListener('change',e=>{if(e.matches)set(false)});})();
