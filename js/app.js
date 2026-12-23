const $=s=>document.querySelector(s),dlg=$('dialog'),all=modules.flatMap(m=>m.slice(1)),fmt=s=>s.replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a target="_blank" rel="noopener" href="$2">$1 ↗</a>'),pad=i=>String(i).padStart(2,'0'),day=()=>{let d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
let page=0
function show(tab=page,opened){
if(locked)return
if(tab===3)return training()
page=tab;document.querySelectorAll('.tabs button').forEach((b,i)=>b.classList.toggle('on',i===tab))
let resume=db.findIndex(v=>v?.focus&&!v.done);let done=all.filter((_,i)=>db[i]?.done).length,next=all.findIndex((_,i)=>!db[i]?.done),n=resume>=0?resume:next<0?0:next,m=opened??Math.floor(n/7),due=all.map((_,i)=>i).filter(i=>db[i]?.due<=day()),pct=Math.round(done/84*100)
const item=(i,r=false)=>'<button class="lesson '+(i===n?'current':'')+'" onclick="lesson('+i+','+r+')"><b class=check>'+(db[i]?.done?'✓':'○')+'</b><em>'+pad(i+1)+'</em>'+all[i][0]+'<span>›</span></button>'
const pod=(p,i)=>'<div class=pod><i>▶</i><div><strong>'+p[0]+'</strong><p>'+p[3]+'</p><a target=_blank href="'+p[1]+'">YouTube Music ↗</a> · <a target=_blank href="'+p[2]+'">Original ↗</a></div></div>'
$('main').innerHTML=(tab===0?`<section class=hero>${$('#art').innerHTML}<small>${done===84?'Trilha concluída':'Módulo '+pad(n+1)+' de 84'}</small><h1>${done===84?'Hora de revisar':all[n][0]}</h1><p>${modules[Math.floor(n/7)][0][0]} &nbsp; • &nbsp; 5 etapas</p><button class=primary onclick="${done===84?'show(1)':'lesson('+n+')'}">${done===84?'Ver revisões':db[n]?'Continuar módulo':'Abrir módulo'} &nbsp; →</button></section>
<div class=grid><section><div class="line space"><h2>Trilha de estudos</h2><em>84 módulos • 12 áreas</em></div>${modules.map((a,j)=>'<details '+(j===m?'open':'')+'><summary><div class=line><div class=row><span class=num>'+pad(j+1)+'</span><b>'+a[0][0]+'</b></div><em>'+a.slice(1).filter((_,k)=>db[j*7+k]?.done).length+'/7 ⌄</em></div></summary>'+a.slice(1).map((_,k)=>item(j*7+k)).join('')+'</details>').join('')}</section>
<aside><article><h3>Treino de teclado</h3><p>Pratique atalhos, acentos e velocidade.</p><button class=link onclick="show(3)">Abrir treino →</button></article><article><div class=line><h3>Seu progresso</h3><b class=link style="margin:0">${pct}%</b></div><div class=track><div style="width:${pct}%"></div></div><p>${done} de 84 módulos concluídos</p><button class=link onclick="show(1)">Revisões de hoje (${due.length}) →</button></article><article><h3>Para ouvir no trabalho</h3>${pod(podcasts[0],0)}<button class=link onclick="show(2)">Ver todos os podcasts →</button></article><article><h3>Como estudar</h3><p>Escolha um assunto. Explore o mecanismo e repita as práticas no seu ritmo. As anotações são opcionais.</p></article></aside></div>`:tab===1?`<h1>Revisões</h1><p class=space>Cada módulo volta com uma prática diferente. Primeiro retome a experiência, depois altere uma condição e por fim aplique a ideia. Os intervalos são de 1, 2 e 4 dias após cada etapa.</p><article><h3 class=space>Para hoje • ${due.length}</h3>${due.map(i=>item(i,true)).join('')||'Tudo em dia. As revisões aparecem aqui quando chegar a hora.'}</article><article><h3>Próximas revisões</h3>${all.map((a,i)=>db[i]?.due>day()?'<p>'+a[0]+' • em '+(db[i].due-day())+' dia(s)</p>':'').join('')||'Conclua um módulo para começar.'}</article><button class=primary onclick="show(0)">Voltar à trilha</button>`:'<h1>Podcasts</h1><p class=space>Busque no YouTube Music ou ouça pela fonte original. Depois, explique uma ideia em uma frase.</p>'+podcasts.map((p,i)=>'<article>'+pod(p,i)+'</article>').join(''))+'<footer>Bitlab • Acesse Meus dados para proteger, transferir ou apagar o progresso.</footer>'
}
function lesson(i,review=false){
 if(locked)return
 const [title,c,e,g]=all[i], [question,base,why,first,obs,second,delta]=investigations[i], d=db[i]??={},mod=Math.floor(i/7)
 const practical=[1,2,3,4,5,6,7,8].includes(mod), labels=mod===1?['Conhecer','Ver o gesto','Praticar','Mudar o gesto','Repetir']:mod>=9?['Entender','Seguir os passos','Executar','Modificar','Criar']:practical?['Situação','Como funciona','Investigar','Outro cenário','Aplicar']:['Começo','Por quê?','Observar','Mudar a regra','Experimentar']
 const stages=[2,3,4], initial=review?stages[d.stage||0]??2:(d.step??0)
 const sql='CREATE TABLE IF NOT EXISTS estudos (id INTEGER PRIMARY KEY, tema TEXT, minutos INTEGER);\nINSERT OR IGNORE INTO estudos VALUES (1,\'Redes\',20),(2,\'Python\',30),(3,\'Redes\',10);'
 const py='from pathlib import Path\npastas = {".jpg": "Fotos", ".pdf": "Textos"}\nfor nome in ["FOTO.JPG", "livro.pdf", "LEIA"]:\n    ext = Path(nome).suffix.lower()\n    print(nome, "→", pastas.get(ext, "Revisar"))'
 const support=fmt(modules[mod][0][1])
 const setup=i>=73&&i<=76?'<p>Use o editor SQLite indicado abaixo. Em uma base de treino vazia, execute este bloco uma vez com Run. Depois substitua o texto no editor pela consulta da atividade.</p><pre>'+sql+'</pre>':i>=80&&i!==82?'<p>Abra um notebook no <a href="https://colab.research.google.com/" target="_blank" rel="noopener">Colab</a>. Cole numa célula e pressione Shift + Enter.</p><pre>'+py+'</pre>':i>=64&&i<=69||i>=78&&i<=79?'<p>Use o <a href="https://colab.research.google.com/" target="_blank" rel="noopener">Colab</a>. Crie um notebook, digite cada instrução em uma linha e execute a célula com Shift + Enter.</p>':''
 const practice=[first,second,e],answers=[obs,delta,g]

 function render(n){

 if(!review){if(!d.done){db.forEach(x=>{if(x)delete x.focus});d.focus=true}d.step=n;save()}
 let j=n-2, outcome=mod===1?'Conferir o efeito':mod>=9?'Acompanhar a execução':practical?'Ver como investigar':'Ver o que acontece'
 const explain=n===0?'<h3>'+question+'</h3><p>'+base+'</p>':n===1?'<h3>'+question+'</h3><p>'+why+'</p>':''
 const task=n<2?'':'<h3>'+labels[n]+'</h3><p>'+fmt(practice[j])+'</p>'+(n===4&&i===48?'<button class=choice id=typing>Ir ao treino de teclado</button>':'')+(setup?'<details '+([73,80].includes(i)&&n===2?'open':'')+'><summary>Preparar a prática</summary>'+setup+'<p>'+support+'</p></details>':'')+'<details class=observe><summary>'+outcome+'</summary><p>'+fmt(answers[j])+'</p></details><button class=link id=redo>↻ Repetir esta prática</button>'
 dlg.innerHTML='<div class=line><small>'+(review?'Revisão '+((d.stage||0)+1)+' • ':'')+'Módulo '+pad(i+1)+'</small><button class=close aria-label=Fechar onclick="dlg.close()">×</button></div><h2>'+title+'</h2><div class=steps>'+labels.map((t,k)=>'<button data-part="'+k+'" aria-pressed="'+(k===n)+'">'+(k+1)+' '+t+'</button>').join('')+'</div>'+explain+(n===1?'<details><summary>Ver outro exemplo</summary><p>'+examples[keys[i]]+'</p></details>':'')+'<div id=lab></div>'+task+
 '<div class=move>'+(n?'<button class=link id=back>← Voltar</button>':'')+(n<4?'<button class=primary id=next>'+labels[n+1]+' →</button>':'<button class=choice id=repeatModule>Recomeçar o módulo</button>')+'</div>'+
 '<details><summary>Dúvidas e anotações opcionais</summary><textarea autocomplete=off aria-label="Anotações" placeholder="O que ainda não fez sentido?"></textarea><button class=link id=copy>Copiar dúvida para o chat</button><p>Material de apoio • '+support+'</p></details>'+
 '<div class=move><button class=link id=again>Retomar amanhã</button>'+((review||n===4)?'<button class=primary id=finish>'+(review?'Concluir revisão':d.done?'Voltar à trilha':'Concluir módulo ✓')+'</button>':'')+'</div>'
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
 dlg.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>render(+b.dataset.part))
 const on=(id,fn)=>{const b=dlg.querySelector('#'+id);if(b)b.onclick=fn}
 on('next',()=>render(n+1));on('back',()=>render(n-1));on('redo',()=>render(n));on('repeatModule',()=>render(0))
 on('typing',()=>{dlg.close();show(3)})
 const area=dlg.querySelector('textarea[aria-label="Anotações"]'),field=review?'review':'text'
 area.value=d[field]||'';area.oninput=()=>{d[field]=area.value;save()}
 on('copy',async()=>{const msg='Use $ensinar-ti. Módulo '+(i+1)+' • '+title+'. '+(n<2?question:practice[j])+' Minha dúvida: '+area.value;try{await navigator.clipboard.writeText(msg);$('#copy').textContent='Copiado. Cole no chat.'}catch{window.prompt('Copie para o chat',msg)}})
 on('again',()=>finish(true));on('finish',()=>finish(false))
 if(n>0)labFor(i,n)
 }
 function finish(again){
 if(again){d.stage=0;d.due=day()+1}
 else if(review||!d.done){d.done=true;delete d.focus;d.step=0;d.stage=review?(d.stage||0)+1:0;if(d.stage>=3)delete d.due;else d.due=day()+[1,2,4][d.stage]}
 else d.step=0
 save();dlg.close();show(page,mod);window.scrollTo(0,0)
 }
 render(initial)
}
function labFor(i,n){
 const box=$('#lab')
 if(i===1){
 let size=n===1?1:n===2?2:3,copy=n===3
 function draw(){
 const vals=Array.from({length:2**size},(_,v)=>v.toString(2).padStart(size,'0')),ok=s=>!copy||size===1||s.at(-1)===s.at(-2)
 box.innerHTML='<div class=feedback><b>Explore os estados possíveis</b><div class=move><button class=choice id=less '+(size===1?'disabled':'')+'>− 1 posição</button><strong>'+size+' bit'+(size===1?'':'s')+'</strong><button class=choice id=more '+(size===5?'disabled':'')+'>+ 1 posição</button></div><label style="font:inherit;letter-spacing:0;text-transform:none"><input type=checkbox id=copyBit '+(copy?'checked':'')+' '+(size===1?'disabled':'')+'> A última posição copia a anterior</label><div class=patterns>'+vals.map(v=>'<code class="'+(ok(v)?'':'invalid')+'">'+v.slice(0,-1)+'<b>'+v.slice(-1)+'</b></code>').join('')+'</div><b>'+vals.filter(ok).length+' combinações possíveis</b><p>'+(size===1?'Uma posição admite dois valores.':copy?'As sequências riscadas violam a condição. Para cada começo, só um final é permitido.':'Para cada começo há dois finais possíveis. São '+vals.length/2+' × 2 = '+vals.length+'.')+'</p></div>'
 $('#less').onclick=()=>{size--;if(size===1)copy=false;draw()};$('#more').onclick=()=>{size++;draw()};$('#copyBit').onchange=e=>{copy=e.target.checked;draw()}
 }
 draw()
 }else if(i>=7&&i<=10||i===13){
 box.innerHTML='<p>Área de treino livre. O texto abaixo é descartado ao trocar de etapa.</p><textarea aria-label="Área de treino livre" autocomplete=off>'+(i===9?'casa azul':i===8?'sol e lua':'')+'</textarea><button class=choice id=resetPractice>Limpar treino</button>'
 $('#resetPractice').onclick=()=>box.querySelector('textarea').value=''
 }else if(i===16||i===22||i===46||i===44||i===34){
 const cases={16:[['Mouse A na porta 1','Falhou'],['Mouse B na porta 1',n===3?'Falhou':'Funcionou'],['Mouse A na porta 2',n===3?'Funcionou':'Falhou'],['Mouse B na porta 2','Funcionou']],22:[['Observar luzes','Há energia no monitor.'],['Abrir menu do monitor',n===3?'Nada aparece.':'O menu aparece. Entrada HDMI 1.'],['Conferir conexão','O cabo está na entrada HDMI 2.']],46:[['Ouvir áudio','O fone funciona.'],['Ver indicador do microfone','O indicador se move.'],['Ver aplicativo',n===3?'Microfone diferente do usado no Windows.':'Botão de mudo ativado.']],44:[['Ver painel','Sem avisos de papel.'],['Página interna','Saiu corretamente.'],['Comparar outro computador',n===3?'Imprimiu.':'Também não imprime.']],34:[['Celular em dados móveis','Site acessível.'],['Celular no mesmo Wi-Fi',n===3?'Site acessível.':'Site indisponível.'],['Outro navegador no notebook',n===3?'Site acessível.':'Site indisponível.']]}
 box.innerHTML='<div class=feedback><b>Simulação • escolha o que testar</b><p>Você pode testar em qualquer ordem.</p>'+cases[i].map(([t,v])=>'<details><summary>'+t+'</summary><p>'+v+'</p></details>').join('')+'</div>'
 }else if(i===54||i===69||i===66||i===63){
 box.innerHTML='<div class=feedback><b>Altere um valor e observe o resultado</b><p><input type=range id=range aria-label="Valor de teste" min="'+(i===63?-10:0)+'" max="40" value="'+(i===54?8:i===63?-4:25)+'"></p><div id=output aria-live=polite></div></div>'
 const update=()=>{const v=+$('#range').value;$('#output').textContent=i===54?'A2 = '+v+' → A1 + A2 = '+(12+v)+' enquanto 12 + 8 continua 20.':i===66?v+' > 25 é '+(v>25?'verdadeiro':'falso')+'. '+v+' ≥ 25 é '+(v>=25?'verdadeiro':'falso')+'.':i===69?'(10 + 20 + '+v+') ÷ 3 = '+((30+v)/3).toLocaleString('pt-BR',{maximumFractionDigits:2}):'Maior de −9, '+v+' e −7 → '+Math.max(-9,v,-7)}
 $('#range').oninput=update;update()
 }else if(i>=70&&i<=76){
 box.innerHTML='<div class=feedback><b>Tabela de treino • escolha como ver os dados</b><div id=ops></div><div id=table></div></div>'
 const rows=[[1,'Redes',20],[2,'Python',30],[3,'Redes',10]]
 const views=[['Originais',rows],['20 min ou mais',rows.filter(r=>r[2]>=20)],['Maior primeiro',[...rows].sort((a,b)=>b[2]-a[2])],['Por tema',[['Redes',2,30],['Python',1,30]]]]
 views.forEach(([label,data],j)=>{let b=document.createElement('button');b.className='choice';b.textContent=label;b.onclick=()=>{$('#table').innerHTML='<table><thead><tr>'+(j===3?'<th>Tema</th><th>Sessões</th><th>Total (min)</th>':'<th>ID</th><th>Tema</th><th>Minutos</th>')+'</tr></thead><tbody>'+data.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>'};$('#ops').append(b);if(!j)b.click()})
 }else if(i>=77&&i!==82){
 box.innerHTML='<div class=feedback><b>Simulador • digite só um nome fictício</b><input id=filename type=text aria-label="Nome fictício" value="FOTO.JPG"><p id=preview></p></div>'
 const update=()=>{let name=$('#filename').value,idx=name.lastIndexOf('.'),ext=idx>0&&idx<name.length-1?name.slice(idx).toLowerCase():'';$('#preview').textContent='Extensão normalizada → '+(ext||'sem extensão')+' → '+({'.jpg':'Fotos','.pdf':'Textos'}[ext]||'Revisar')+'. Nenhum arquivo é movido.'}
 $('#filename').oninput=update;update()
 }
}
boot()
