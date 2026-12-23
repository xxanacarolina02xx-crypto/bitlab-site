function training(level=0){
page=3;document.querySelectorAll('.tabs button').forEach((b,i)=>b.classList.toggle('on',i===3))
const samples=['a sala fica ao lado da mesa de trabalho','A conexão está estável. Você já testou o áudio?','Chamado 108, às 14h30. O setor 2 voltou a imprimir.'],phrase=samples[level],last=JSON.parse(localStorage.getItem('record'+level)||'null')
$('main').innerHTML=`<h1>Treino de teclado</h1><p>Comece com calma. Encontre as marquinhas em F e J com os indicadores. Use os polegares para a barra de espaço.</p><div class=grid><section><article>${['Início','Acentos','Números'].map((label,i)=>'<button class=choice '+(i===level?'style="background:#174cd6;color:white"':'')+' onclick="training('+i+')">'+label+'</button>').join('')}<p style="font:22px/1.7 monospace;margin:24px 0;white-space:pre-wrap" id=target>${phrase}</p><textarea id=type autocomplete=off autocapitalize=off spellcheck=false placeholder="Digite a frase acima. O tempo começa na primeira letra." aria-label="Treino de digitação"></textarea><h3 id=score role=status>0 palavras/min • 0 de ${phrase.length} caracteres</h3><p id=tip>Use a tecla de apagar para corrigir. O treino termina quando a frase estiver igual.</p><button class=primary onclick="training(${level})">Recomeçar</button><p style="margin-top:15px">${last?'Rodada anterior • '+last.rate+' palavras/min e '+last.acc+'% de precisão.':''}</p><footer>Uma palavra equivale a cinco caracteres. A precisão considera os erros mesmo após a correção.</footer></article></section><aside><article><h3>Atalhos do Windows</h3><p>Segure a primeira tecla enquanto aperta as outras. Win é a tecla com o símbolo do Windows.</p>${['Ctrl + C / V|Copiar / colar','Ctrl + Z|Desfazer','Ctrl + F|Localizar no navegador','Alt + Tab|Trocar de janela','Win + E|Abrir pastas','Win + L|Bloquear a tela','Win + I|Configurações','Win + Shift + S|Capturar parte da tela','Ctrl + Shift + Esc|Gerenciador de Tarefas','Ctrl + Shift + T|Reabrir aba no Chrome','Win + P|Segunda tela','F2|Renomear no Explorador'].map(s=>'<p style="margin-top:12px"><b>'+s.split('|')[0]+'</b><br>'+s.split('|')[1]+'</p>').join('')}</article></aside></div>`
let t=$('#type'),start,prev='',hits=0,total=0
t.onpaste=t.ondrop=e=>{e.preventDefault();$('#tip').textContent='Tente digitar sem colar para medir sua velocidade.'}
t.oninput=e=>{if(e.isComposing)return;let v=t.value.normalize('NFC');if(!start&&!v)return;start??=performance.now()
let a=0,end=0;while(a<v.length&&prev[a]===v[a])a++
while(end<Math.min(prev.length,v.length)-a&&prev.at(-1-end)===v.at(-1-end))end++
for(let j=a;j<v.length-end;j++){total++;if(v[j]===phrase[j])hits++}
prev=v;let correct=0
$('#target').innerHTML=Array.from(phrase,(ch,i)=>{if(i>=v.length)return ch;let ok=v[i]===ch;if(ok)correct++;return '<span style="background:'+(ok?'#bcf4df':'#ffbcbc;text-decoration:underline')+'">'+ch+'</span>'}).join('')
let rate=Math.round(correct*12000/Math.max(1000,performance.now()-start)),acc=Math.round(100*hits/Math.max(total,1))
$('#score').textContent=rate+' palavras/min • '+acc+'% de precisão • '+correct+'/'+phrase.length
$('#tip').textContent=v===phrase?'Concluído! Repita a frase ou avance para o próximo treino.':correct<v.length?'Corrija a primeira diferença antes de continuar.':'Continue no seu ritmo.'
if(v===phrase){t.readOnly=true;localStorage.setItem('record'+level,JSON.stringify({rate,acc}))}}
}
