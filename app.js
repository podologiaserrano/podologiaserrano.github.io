{
const I={
 pisada:'<path d="M8 3c-2 0-3 2-3 5s1 5 1 8 1 5 3 5 3-2 3-5-1-4 0-7 0-6-4-6z"/><path d="M15 4h2M15 8h4M15 12h3"/>',
 plant:'<path d="M5 18c0-6 3-13 8-13s6 4 6 7-3 8-8 8-6-1-6-2z"/><path d="M9 14c2 0 4-2 5-5"/>',
 diab:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/><path d="M12 11v5M9.5 13.5h5"/>',
 quiro:'<path d="M4 20 15 9"/><path d="M15 9l4-4 1 1-4 4"/><circle cx="7" cy="7" r="3"/>',
 una:'<path d="M7 21V9a5 5 0 0 1 10 0v12"/><path d="M9 9a3 3 0 0 1 6 0v3H9z"/>',
 ninos:'<circle cx="12" cy="6" r="3"/><path d="M8 21v-6l-2-3 4-2h4l4 2-2 3v6"/>'
};
const S=[
 {i:'pisada',big:1,t:'Estudio biomecánico de la pisada',d:'Analizo cómo apoyas y te mueves al caminar o correr para encontrar el origen de dolores en pies, rodillas, cadera o espalda.'},
 {i:'plant',t:'Plantillas personalizadas',d:'Diseñadas a partir de tu estudio de la pisada, para tu calzado y tu actividad diaria o deportiva.'},
 {i:'diab',big:1,t:'Pie diabético',d:'Revisiones periódicas, prevención de úlceras y cuidado especializado para personas con diabetes.'},
 {i:'quiro',t:'Quiropodia',d:'Tratamiento de durezas, callos y helomas para que vuelvas a caminar cómodo.'},
 {i:'una',t:'Uñas',d:'Uñas encarnadas, engrosadas u hongos, con tratamiento conservador o cirugía ungueal.'},
 {i:'ninos',t:'Podología infantil',d:'Revisión del pie y de la marcha en niños para detectar a tiempo cualquier alteración.'}
];
document.getElementById('svc').innerHTML=S.map(s=>`<article class="svc rise${s.big?' big':''}"><div class="ic"><svg viewBox="0 0 24 24">${I[s.i]}</svg></div>${s.big?'<span class="tag">Especialidad</span>':''}<h3>${s.t}</h3><p>${s.d}</p></article>`).join('');
const R=[
 {n:'Daniela T.',t:'Celia es una profesional seria con un trato amable y sereno. Se explica perfectamente. Muy buena experiencia en la clínica. Recomendable.'},
 {n:'Inmaculada R.',t:'Acudí a Celia por dolor debajo de mi uña y aunque casi no podía ni caminar, me solucionó el problema sin dolor y con mucha delicadeza. La recomiendo 100%, sin duda volveré.'},
 {n:'Borja M.',t:'Celia es encantadora y muy profesional. Me sentí súper cómodo y salí encantado con el resultado del problema que tenía con la uña. ¡Se nota que le gusta lo que hace!'}
];
document.getElementById('rv').innerHTML=R.map(r=>`<article class="rv rise"><span class="stars">★★★★★</span><q>${r.t}</q><small>${r.n} · reseña en Google</small></article>`).join('');
const M=a=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a);
const C=[
 {n:'Centro Contigo',a:'C/ Arturo Barea 2, traseras, 06011 Badajoz',h:'Días y horario por confirmar'},
 {n:'Eurokines',a:'C/ Manuel Alfaro 2, Badajoz',h:'Días y horario por confirmar'},
 {n:'Clínica del Pie Pérez y Marcelo',a:'Avenida del Perú 25, Badajoz',h:'Días y horario por confirmar'}
];
document.getElementById('loc').innerHTML=C.map(c=>`<article class="loc rise"><span class="pin"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg></span><div><h3>${c.n}</h3><p>${c.a}</p><a href="${M(c.n+', '+c.a)}" rel="noopener">Cómo llegar →</a></div></article>`).join('');
document.getElementById('centro').innerHTML=C.map(c=>`<option>${c.n}</option>`).join('')+'<option>Me da igual</option>';
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();
 const v=i=>document.getElementById(i).value.trim();
 const t=`Hola Celia, me gustaría pedir cita.\nNombre: ${v('nombre')}\nTeléfono: ${v('tel')}\nCentro: ${v('centro')}\nMotivo: ${v('motivo')}`+(v('msg')?`\nMensaje: ${v('msg')}`:'');
 const u='https://wa.me/34689690176?text='+encodeURIComponent(t);
 const ok=document.getElementById('ok');ok.style.display='block';
 ok.innerHTML='Se abrirá WhatsApp con tu mensaje listo para enviar. Si no se abre, <a href="'+u+'" rel="noopener">pulsa aquí</a>.';
 const w=window.open(u,'_blank');if(w)w.opener=null;else location.href=u;});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rise').forEach(el=>io.observe(el));
}
{
const L=document.getElementById('steps');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
const F='<svg viewBox="0 0 14 24" width="14" height="24" fill="currentColor"><ellipse cx="7" cy="15" rx="4.6" ry="7.5"/><circle cx="4" cy="4.2" r="1.9"/><circle cx="7.3" cy="2.8" r="1.5"/><circle cx="10" cy="3.6" r="1.3"/><circle cx="12" cy="5.6" r="1.1"/></svg>';
let side=1,n=0,lx=null,ly=null;
const put=(x,y,ang)=>{const e=document.createElement('div');side=-side;n++;
 const ox=-Math.sin(ang)*6*side,oy=Math.cos(ang)*6*side;
 e.className='fp'+(n%2?'':' b');e.innerHTML=F;
 e.style.left=(x+ox)+'px';e.style.top=(y+oy)+'px';
 e.style.transform=`rotate(${ang*180/Math.PI+90}deg) scaleX(${side})`;
 L.appendChild(e);setTimeout(()=>e.remove(),1900)};
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;
 if(lx===null){lx=e.clientX;ly=e.clientY;return}
 const dx=e.clientX-lx,dy=e.clientY-ly;if(dx*dx+dy*dy<45*45)return;
 put(e.clientX,e.clientY,Math.atan2(dy,dx));lx=e.clientX;ly=e.clientY},{passive:true});
let sy=scrollY,acc=0,py=innerHeight*.35;
addEventListener('scroll',()=>{const d=scrollY-sy;sy=scrollY;acc+=Math.abs(d);
 if(acc<70)return;acc=0;const down=d>0;
 py+=down?38:-38;if(py>innerHeight*.85)py=innerHeight*.2;if(py<innerHeight*.15)py=innerHeight*.8;
 const x=innerWidth<700?innerWidth-22:innerWidth-40;
 put(x,py,down?Math.PI/2:-Math.PI/2)},{passive:true});
}
}

{
// Email montado en el navegador para dificultar el spam
const u='serranocansadocelia',d='gmail.com',m=document.getElementById('mail'),t=document.getElementById('mailt');
if(m&&t){m.href='mailto:'+u+'@'+d;t.textContent=u+'@'+d;}
// Evita que otras webs muestren esta página dentro de un marco (clickjacking)
if(/\.github\.io$/.test(location.hostname)&&window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.style.display='none'}}
}
