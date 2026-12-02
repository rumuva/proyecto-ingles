(()=>{'use strict';const b=document.body,c=b.dataset.course,u=b.dataset.unit,key='rm43:'+c;let data={},available=true;try{data=JSON.parse(localStorage.getItem(key)||'{}');if(!data||typeof data!=='object'||Array.isArray(data))data={};}catch(e){available=false;data={};}const safe=x=>Number.isInteger(x)&&x>=0&&x<=5;function update(){document.querySelectorAll('[data-status]').forEach(e=>{let s=data[e.dataset.status];e.textContent=safe(s)?(s>=4?'Superada':'En práctica')+' · '+s+'/5':'Por realizar';});const done=Object.values(data).filter(s=>safe(s)&&s>=4).length;document.querySelectorAll('[data-count]').forEach(e=>e.textContent=done);if(u==='0')document.querySelectorAll('progress').forEach(e=>e.value=Math.min(done,e.max));let e=document.querySelector('[data-unit-status]'),p=document.querySelector('[data-unit-progress]');if(e)e.textContent=(safe(data[u])?(data[u]>=4?'Superada':'En práctica')+' · mejor nota '+data[u]+'/5':'Por realizar')+(!available?' (sin almacenamiento disponible)':'');if(p)p.value=safe(data[u])?data[u]:0;}update();const form=document.querySelector('[data-rm-quiz]');if(form){let fields=[...form.querySelectorAll('fieldset[data-correct]')],out=form.querySelector('[data-result]');form.addEventListener('submit',e=>{e.preventDefault();if(fields.some(f=>!f.querySelector('input:checked'))){out.textContent='Responde las cinco preguntas antes de corregir.';out.focus();return;}let score=0;fields.forEach(f=>{let correct=f.querySelector('input:checked').value===f.dataset.correct;if(correct)score++;f.querySelector('.feedback').textContent=(correct?'Correcto. ':'Revisa esta respuesta. ')+f.dataset.explanation;});data[u]=Math.max(safe(data[u])?data[u]:0,score);try{localStorage.setItem(key,JSON.stringify(data));}catch(e){available=false;}update();out.textContent=score+'/5 · '+(score>=4?'Unidad superada.':'Todavía no superada. Repasa y vuelve a intentarlo.')+(!available?' El resultado no se ha podido guardar.':'');out.focus();});form.addEventListener('reset',()=>{fields.forEach(f=>f.querySelector('.feedback').textContent='');out.textContent='';});}document.querySelectorAll('[data-print]').forEach(e=>e.addEventListener('click',()=>window.print()));})();

(()=>{'use strict';
 const b=document.body,u=b.dataset.unit,c=b.dataset.course;
 if(!/^U\d+$/.test(u||'')||!c)return;
 const ids=['objetivos','teoria','demostracion','practica','resumen','glosario','evaluacion'];
 const sections=ids.map(id=>document.getElementById(id)).filter(Boolean);
 const card=document.querySelector('.progress-card');if(!card||!sections.length)return;
 const key='rm52:lectura:'+c+':'+u;let state={},available=true;
 try{const raw=JSON.parse(localStorage.getItem(key)||'{}');if(raw&&typeof raw==='object'&&!Array.isArray(raw))state=raw;}catch{available=false;}
 const area=document.createElement('div');area.className='rm52-reading';
 const heading=document.createElement('h2');heading.textContent='Lectura personal';
 const status=document.createElement('p');status.setAttribute('role','status');
 const bar=document.createElement('progress');bar.max=sections.length;bar.setAttribute('aria-label','Secciones revisadas');
 const note=document.createElement('p');note.className='muted';
 const sync=()=>{const n=sections.filter(s=>state[s.id]===true).length;bar.value=n;status.textContent=n+' de '+sections.length+' secciones marcadas';note.textContent='Control personal, no calificación. '+(available?'Registro local cuando esté disponible.':'Sin almacenamiento: progreso temporal.');};
 area.append(heading,status,bar,note);card.append(area);
 for(const s of sections){const label=document.createElement('label');label.className='rm52-mark';const cb=document.createElement('input');cb.type='checkbox';cb.checked=state[s.id]===true;label.append(cb,document.createTextNode(' Sección revisada'));s.append(label);cb.addEventListener('change',()=>{state[s.id]=cb.checked;try{localStorage.setItem(key,JSON.stringify(state));}catch{available=false;}sync();});}
 sync();
 const g=document.getElementById('glosario');if(!g)return;
 const entries=[];for(const term of g.querySelectorAll('dt')){const defs=[];for(let x=term.nextElementSibling;x&&x.tagName==='DD';x=x.nextElementSibling)defs.push(x);if(defs.length)entries.push([term,...defs]);}
 if(!entries.length)return;
 const wrap=document.createElement('div');wrap.className='rm52-search';const label=document.createElement('label');label.textContent='Buscar en el glosario';const input=document.createElement('input');input.type='search';label.append(input);const count=document.createElement('p');count.setAttribute('role','status');wrap.append(label,count);g.querySelector('h2').after(wrap);
 const norm=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es');
 const filter=()=>{let n=0;const q=norm(input.value.trim());for(const group of entries){const ok=norm(group.map(el=>el.textContent).join(' ')).includes(q);group.forEach(el=>el.hidden=!ok);n+=Number(ok);}count.textContent=n+' de '+entries.length+' conceptos';};
 input.addEventListener('input',filter);filter();
 window.addEventListener('beforeprint',()=>entries.flat().forEach(el=>el.hidden=false));window.addEventListener('afterprint',filter);
})();
