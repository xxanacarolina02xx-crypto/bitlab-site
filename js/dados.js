const vault='bitlab.v1', legacy=['bitlab','record0','record1','record2']
const encode=s=>new TextEncoder().encode(s), decode=b=>new TextDecoder().decode(b)
function as64(bytes){let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s)}
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
async function derive(pass,salt){
 const material=await crypto.subtle.importKey('raw',encode(pass),'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,hash:'SHA-256',iterations:600000},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function seal(data,key,salt){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,encode(JSON.stringify(data)))
 return JSON.stringify({format:'bitlab-1',salt:as64(salt),iv:as64(iv),data:as64(new Uint8Array(cipher))})
}
function validate(data){
 const obj=o=>o&&typeof o==='object'&&!Array.isArray(o)
 const check=b=>{if(!b)throw Error('Formato inválido')}
 check(obj(data)&&obj(data.lessons)&&Array.isArray(data.scores)&&data.scores.length===3)
 for(const [k,v] of Object.entries(data.lessons)){
 check(keys.map(String).includes(k)&&obj(v))
 for(const [field,x] of Object.entries(v)){
 if(['text','review','guess'].includes(field))check(typeof x==='string')
 else if(field==='step')check(Number.isInteger(x)&&x>=0&&x<=4)
 else if(field==='done'||field==='focus')check(typeof x==='boolean')
 else if(field==='stage')check(Number.isInteger(x)&&x>=0&&x<=3)
 else if(field==='due')check(Number.isInteger(x)&&x>=0&&x<100000)
 else throw Error('Campo inválido')
 }}
 for(const score of data.scores)if(score!==null)check(obj(score)&&Number.isInteger(score.rate)&&score.rate>=0&&Number.isInteger(score.acc)&&score.acc>=0&&score.acc<=100)
 return data
}
async function unlock(raw,pass){
 const box=JSON.parse(raw)
 if(box.format!=='bitlab-1')throw Error()
 const salt=bytes(box.salt),iv=bytes(box.iv)
 if(salt.length!==16||iv.length!==12)throw Error()
 const key=await derive(pass,salt)
 const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,bytes(box.data))
 return {data:validate(JSON.parse(decode(clear))),key,salt}
}
const db=[], empty=()=>({lessons:{},scores:[null,null,null]})
let scores=[],guest=true,locked=true,secret=null,pending=Promise.resolve(),dirty=0,original=null,blocked=false
function snapshot(){return {lessons:Object.fromEntries(keys.flatMap((k,i)=>db[i]?[[k,db[i]]]:[])),scores}}
function start(data,temporary,credentials=null){
 guest=temporary;secret=credentials;locked=false
 db.splice(0,db.length,...keys.map(k=>data.lessons[k]));scores=data.scores
 document.querySelector('nav').hidden=false
 $('#privacy').innerHTML='<span id="mode"></span> <button class="link" onclick="settings()">Meus dados</button> <button class="link" onclick="endSession()">'+(guest?'Sair do modo compartilhado':secret?'Bloquear':'Fechar sessão')+'</button>'
 statusText();show(0)
}
function statusText(){
 $('#mode').textContent=blocked?'Gravação pausada. Salve um backup.':guest?'Compartilhado • só nesta aba':secret?'Dados protegidos por senha':'Neste navegador • sem senha'
}
function save(){
 if(guest||blocked||locked)return
 const data=snapshot()
 if(!secret){try{if(localStorage.getItem(vault))throw Error();localStorage.setItem('bitlab',JSON.stringify(data.lessons));data.scores.forEach((s,i)=>{if(s)localStorage.setItem('record'+i,JSON.stringify(s));else localStorage.removeItem('record'+i)})}catch{blocked=true;statusText()}return}
 dirty++
 pending=pending.then(async()=>{
 if(blocked)return
 const raw=await seal(data,secret.key,secret.salt)
 if(localStorage.getItem(vault)!==original)throw Error()
 localStorage.setItem(vault,raw);original=raw
 }).catch(()=>{blocked=true;statusText()}).finally(()=>dirty--)
}
function gate(){
 locked=true;secret=null;guest=true;db.length=0;scores=[];dlg.close();dlg.innerHTML=''
 document.querySelector('nav').hidden=true
 $('#privacy').innerHTML=''
 $('main').innerHTML='<article><h2>Bitlab • Seus estudos</h2><p>Abra seus dados neste navegador ou estude sem gravar respostas.</p><input id="unlock" type="password" autocomplete="off" placeholder="Senha do Bitlab" aria-label="Senha do Bitlab"><button class="primary" id="enter">Desbloquear</button> <button class="choice" id="temporary">Usar modo compartilhado</button><p id="msg" role="status"></p></article>'
 $('#temporary').onclick=()=>start(empty(),true)
 $('#enter').onclick=async()=>{const field=$('#unlock');try{const result=await unlock(original,field.value);if(locked&&field===$('#unlock'))start(result.data,false,result)}catch{if($('#msg'))$('#msg').textContent='Senha incorreta ou dados danificados. Se tiver uma cópia, abra o modo compartilhado e restaure o arquivo.'}}
 $('#unlock').onkeydown=e=>{if(e.key==='Enter')$('#enter').click()}
}
function boot(){
 try{original=localStorage.getItem(vault);if(original){gate();return}
 const data=validate({lessons:JSON.parse(localStorage.getItem('bitlab')||'{}'),scores:legacy.slice(1).map(k=>JSON.parse(localStorage.getItem(k)||'null'))})
 start(data,false)
 }catch{start(empty(),true);$('#mode').textContent='Armazenamento indisponível ou inválido. Sessão temporária.'}
}
async function endSession(){
 await pending
 if((guest||blocked)&&!confirm('Encerrar e descartar os dados temporários desta aba?'))return
 if(!guest&&!secret){start(empty(),true);dlg.innerHTML='';return}
 location.reload()
}
function settings(){
 dlg.innerHTML=`<div class=line><h2>Meus dados</h2><button class=close aria-label="Fechar" onclick="dlg.close()">×</button></div>
 <p>${guest?'Os dados desta sessão ficam só na memória e somem ao recarregar. Dados antigos do navegador permanecem separados.':'O progresso pertence a este navegador. Em um computador compartilhado, proteja os dados anteriores antes de sair.'}</p>
 ${guest?'':'<button class=choice id=temporary>Usar modo compartilhado</button>'}
 <h3>Backup protegido</h3><p>Para levar seus estudos para outro dispositivo, baixe o arquivo e abra-o em Meus dados no outro aparelho. Guarde a senha. Não há recuperação.</p>
 <input type=password id=pass autocomplete=new-password placeholder="Senha do arquivo ou nova senha" aria-label="Senha do arquivo ou nova senha">
 <input type=password id=repeat autocomplete=new-password placeholder="Repita ao criar senha ou backup" aria-label="Confirme a senha">
 <button class=choice id=download>Baixar backup</button>
 ${guest?'':'<button class=choice id=secure>'+(secret?'Alterar senha local':'Proteger dados locais com senha')+'</button>'}
 <h3>Restaurar arquivo</h3><p>Digite a senha do arquivo acima. A restauração substitui os dados da ${guest?'sessão temporária':'trilha neste navegador'} após confirmação.</p>
 <input type=file id=file accept=".bitlab,application/json"><button class=choice id=restore>Restaurar backup</button>
 <p id=result role=status></p><hr><button class=choice style="color:#ac2836" id=erase>Apagar dados ${guest?'temporários':'do Bitlab neste navegador'}</button>`
 dlg.showModal();dlg.scrollTop=0;dlg.onclose=()=>{if(!dlg.open)dlg.innerHTML=''}
 let busy=false
 const run=fn=>async()=>{if(busy)return;busy=true;const result=$('#result');result.textContent='Processando…';try{await pending;await fn(result)}catch(e){result.textContent=e.message.startsWith('Aviso')?e.message:'Não foi possível concluir. Confira a senha, o arquivo e o espaço disponível.'}finally{busy=false}}
 const warn=m=>{throw Error('Aviso • '+m)}
 async function pack(){
 const pass=$('#pass').value
 if(pass.length<12||pass!==$('#repeat').value)warn('Use pelo menos 12 caracteres e repita a mesma senha.')
 const salt=crypto.getRandomValues(new Uint8Array(16)),key=await derive(pass,salt)
 const raw=await seal(validate(snapshot()),key,salt)
 return {raw,key,salt}
 }
 if(!guest){
 $('#temporary').onclick=run(async()=>{if(blocked)warn('Faça um backup e recarregue.');dlg.close();dlg.innerHTML='';start(empty(),true);window.scrollTo(0,0)})
 $('#secure').onclick=run(async()=>{if(blocked)warn('Recarregue após fazer backup.');const box=await pack()
 if(!dlg.open||localStorage.getItem(vault)!==original)warn('Recarregue e tente novamente.')
 localStorage.setItem(vault,box.raw);original=box.raw;secret=box
 legacy.forEach(k=>localStorage.removeItem(k));dlg.close();dlg.innerHTML='';statusText();alert('Proteção ativada. Use Bloquear ao terminar.')})
 }
 $('#download').onclick=run(async result=>{const box=await pack(),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([box.raw],{type:'application/octet-stream'}));a.download='bitlab-'+new Date().toISOString().slice(0,10)+'.bitlab';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);result.textContent='Backup gerado. Confira a pasta de downloads.'})
 $('#restore').onclick=run(async result=>{const file=$('#file').files[0];if(!file||file.size>24000000)warn('Selecione um backup de até 24 MB.')
 const pass=$('#pass').value,box=await unlock(await file.text(),pass)
 if(!dlg.open||!confirm('Substituir o progresso atual por este backup? '+(guest?'Apenas nesta sessão.':'A senha do arquivo protegerá também os dados locais.')))return
 if(!guest){if(blocked||localStorage.getItem(vault)!==original)warn('Recarregue e tente novamente.')
 const raw=await seal(box.data,box.key,box.salt);localStorage.setItem(vault,raw);original=raw;legacy.forEach(k=>localStorage.removeItem(k))}
 dlg.close();dlg.innerHTML='';start(box.data,guest,guest?null:box);alert('Backup restaurado.')})
 $('#erase').onclick=run(async()=>{if(!confirm(guest?'Apagar os dados temporários desta sessão?':'Apagar permanentemente respostas, progresso e treinos do Bitlab neste navegador? Os arquivos de backup ficam intactos.'))return
 if(!guest){if(localStorage.getItem(vault)!==original)warn('Recarregue e tente novamente.');[...legacy,vault].forEach(k=>localStorage.removeItem(k));original=null}
 dlg.close();dlg.innerHTML='';start(empty(),guest)})
}
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}})
window.addEventListener('storage',e=>{if(!guest&&(e.key===vault||legacy.includes(e.key)||e.key===null)){blocked=true;statusText();if(e.key===vault||e.key===null||e.key==='bitlab'&&!e.newValue)location.reload()}})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
