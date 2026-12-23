const $=s=>document.querySelector(s),dlg=$('dialog'),all=modules.flatMap(m=>m.slice(1)),stored=JSON.parse(localStorage.bitlab||'{}'),db=keys.map(k=>stored[k]),save=()=>localStorage.bitlab=JSON.stringify(Object.fromEntries(keys.map((k,i)=>[k,db[i]]))),fmt=s=>s.replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a target="_blank" rel="noopener" href="$2">$1 ↗</a>'),pad=i=>String(i).padStart(2,'0'),day=()=>{let d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
let page=0
const oldQuiz=`O aplicativo de música é um programa, ou seja, um software?|Sim|O aplicativo dá instruções ao aparelho. Já o fone é uma peça física, o hardware.
Quatro bits permitem 16 combinações?|Sim|Cada bit dobra as possibilidades. Dois elevado a quatro é 16.
O SSD precisa de energia contínua para conservar um arquivo?|Não|A RAM é volátil. O SSD mantém os dados sem energia.
Um navegador pode ter vários processos?|Sim|Abas e serviços podem executar em processos separados.
Trocar .txt por .jpg converte o conteúdo?|Não|A extensão muda, os bytes do conteúdo permanecem.
Get-Location lista todos os arquivos?|Não|Ele mostra a localização atual. Get-ChildItem lista os itens.
Disco cheio prova que a RAM acabou?|Não|Armazenamento e memória de trabalho são recursos diferentes.
Uma rede Wi-Fi pode funcionar sem internet?|Sim|Dispositivos locais ainda podem se comunicar.
Um domínio pode apontar para vários IPs?|Sim|O DNS pode retornar vários registros de endereço.
O navegador costuma ser o cliente HTTP?|Sim|Ele inicia pedidos ao servidor.
Em /livros?id=5, id=5 faz parte do caminho?|Não|Depois da interrogação vem a consulta.
Um 404 significa que houve resposta HTTP?|Sim|O servidor respondeu que o recurso não foi encontrado.
Sincronizar garante recuperação após exclusão?|Não|A exclusão também pode ser sincronizada.
Testar outro navegador ajuda a isolar a falha?|Sim|Você compara dois programas na mesma rede e máquina.
Começar o maior em zero funciona para −4 e −7?|Não|O maior é −4. Zero nem está na lista.
"4" + "1" produz "41" em Python?|Sim|O operador concatena duas strings.
int("4") * 3 resulta em 12?|Sim|A conversão produz um inteiro antes da multiplicação.
25 > 25 é verdadeiro?|Não|O sinal > exclui a igualdade.
Um laço for sobre uma lista vazia executa o corpo uma vez?|Não|Não há elemento para percorrer.
return e print têm a mesma função?|Não|return devolve um valor. print escreve na saída.
A média de uma lista vazia é zero?|Não|A divisão por zero é indefinida.
Uma linha pode representar uma sessão de estudos?|Sim|As colunas guardam atributos da sessão.
Uma chave primária aceita dois valores idênticos?|Não|O identificador deve ser único.
Um objeto JSON associa nomes e valores?|Sim|Cada chave nomeia um valor.
SELECT tema retorna todas as colunas de estudos?|Não|Só a coluna solicitada aparece.
DESC coloca os maiores números primeiro?|Sim|A ordem numérica é decrescente.
SUM conta quantas linhas há no grupo?|Não|SUM soma valores. COUNT(*) conta linhas.
Duas sessões de 15 minutos somam a mesma duração que uma de 30?|Sim|A duração coincide e a frequência difere.
Alteração indevida afeta a integridade?|Sim|Integridade diz respeito à preservação dos dados.
Fazer login garante permissão para editar tudo?|Não|A autorização limita as ações.
Uma mensagem urgente justifica compartilhar o código de acesso?|Não|Verifique pelo canal oficial sem repassar o código.
Para ler uma nota é preciso acesso de edição?|Não|O acesso de leitura basta.
Restaurar uma cópia testa o backup?|Sim|É preciso conferir se o conteúdo recuperado está íntegro.
Um commit local cria automaticamente uma cópia remota?|Não|O registro pode existir só na sua máquina.
Uma cópia apenas no notebook protege contra a perda do próprio notebook?|Não|Uma cópia independente deve estar acessível em outro local.
Uma automação pode começar com um clique manual?|Sim|O gatilho pode ser manual e os passos seguintes automáticos.
Path("a.TXT").suffix já devolve .txt em minúsculas?|Não|suffix preserva a caixa. Use lower() para normalizar.
get permite definir um valor para chaves ausentes?|Sim|O segundo argumento é o padrão.
print move arquivos entre pastas?|Não|Ele só exibe a sugestão.
A última extensão de aula.tar.gz é .gz?|Sim|suffix retorna a última extensão.
Uma referência absoluta acompanha a seleção?|Não|Ela mantém o endereço fixo.
Uma extensão conhecida garante que o conteúdo seja válido?|Não|O nome pode enganar. A prévia é uma etapa de conferência.`.split('\n').map(s=>s.split('|'))
const quiz=keys.map(k=>oldQuiz.concat(extra)[k]);
function show(tab=page,opened){
if(tab===3)return training()
page=tab;document.querySelectorAll('.tabs button').forEach((b,i)=>b.classList.toggle('on',i===tab))
let done=all.filter((_,i)=>db[i]?.done).length,next=all.findIndex((_,i)=>!db[i]?.done),n=next<0?0:next,m=opened??Math.floor(n/7),due=all.map((_,i)=>i).filter(i=>db[i]?.due<=day()),pct=Math.round(done/84*100)
const item=(i,r=false)=>'<button class="lesson '+(i===next?'current':'')+'" onclick="lesson('+i+','+r+')"><b class=check>'+(db[i]?.done?'✓':'○')+'</b><em>'+pad(i+1)+'</em>'+all[i][0]+'<span>›</span></button>'
const pod=(p,i)=>'<div class=pod><i>▶</i><div><strong>'+p[0]+'</strong><p>'+p[3]+'</p><a target=_blank href="'+p[1]+'">YouTube Music ↗</a> · <a target=_blank href="'+p[2]+'">Original ↗</a></div></div>'
$('main').innerHTML=(tab===0?`<section class=hero>${$('#art').innerHTML}<small>${done===84?'Trilha concluída':'Módulo '+pad(m===Math.floor(n/7)?m+1:Math.floor(n/7)+1)+' &nbsp; / &nbsp; Aula '+pad(n+1)}</small><h1>${done===84?'Hora de revisar':all[n][0]}</h1><p>${modules[Math.floor(n/7)][0][0]} &nbsp; • &nbsp; 20 a 30 min</p><button class=primary onclick="${done===84?'show(1)':'lesson('+n+')'}">${done===84?'Ver revisões':db[n]?'Continuar aula':'Começar aula'} &nbsp; →</button></section>
<div class=grid><section><div class="line space"><h2>Trilha de estudos</h2><em>12 módulos • 84 aulas</em></div>${modules.map((a,j)=>'<details '+(j===m?'open':'')+'><summary><div class=line><div class=row><span class=num>'+pad(j+1)+'</span><b>'+a[0][0]+'</b></div><em>'+a.slice(1).filter((_,k)=>db[j*7+k]?.done).length+'/7 ⌄</em></div></summary>'+a.slice(1).map((_,k)=>item(j*7+k)).join('')+'</details>').join('')}</section>
<aside><article><h3>Treino de teclado</h3><p>Pratique atalhos, acentos e velocidade.</p><button class=link onclick="show(3)">Abrir treino →</button></article><article><div class=line><h3>Seu progresso</h3><b class=link style="margin:0">${pct}%</b></div><div class=track><div style="width:${pct}%"></div></div><p>${done} de 84 aulas concluídas</p><button class=link onclick="show(1)">Revisões de hoje (${due.length}) →</button></article><article><h3>Para ouvir no trabalho</h3>${pod(podcasts[0],0)}<button class=link onclick="show(2)">Ver todos os podcasts →</button></article><article><h3>Como estudar</h3><p>Leia o exemplo, teste a ideia e compare sua resposta. Para uma correção pessoal, copie a atividade e cole no chat.</p></article></aside></div>`:tab===1?`<h1>Revisões</h1><p class=space>Tente lembrar sem consultar. Após concluir uma aula, revise em 1, 3 e 7 dias. Se precisar praticar, ela volta amanhã.</p><article><h3 class=space>Para hoje • ${due.length}</h3>${due.map(i=>item(i,true)).join('')||'Tudo em dia. As revisões aparecem aqui quando chegar a hora.'}</article><article><h3>Próximas revisões</h3>${all.map((a,i)=>db[i]?.due>day()?'<p>'+a[0]+' • em '+(db[i].due-day())+' dia(s)</p>':'').join('')||'Conclua uma aula para começar.'}</article><button class=primary onclick="show(0)">Voltar à trilha</button>`:'<h1>Podcasts</h1><p class=space>Busque no YouTube Music ou ouça pela fonte original. Depois, explique uma ideia em uma frase.</p>'+podcasts.map((p,i)=>'<article>'+pod(p,i)+'</article>').join(''))+'<footer>Bitlab • Seu progresso e suas respostas ficam salvos neste navegador.</footer>'
}
function lesson(i,review=false){
let [title,c,e,g]=all[i],[q,yes,why]=quiz[i],d=db[i]??={},mod=Math.floor(i/7),hint=keys[i]===24?'CREATE TABLE estudos (id INTEGER PRIMARY KEY, tema TEXT, minutos INTEGER);\nINSERT INTO estudos VALUES (1,\'Redes\',20),(2,\'Python\',30),(3,\'Redes\',10);':keys[i]===38?'from pathlib import Path\npastas = {".jpg":"Fotos", ".pdf":"Textos"}\nfor nome in ["FOTO.JPG", "livro.pdf", "LEIA"]:\n    ext = Path(nome).suffix.lower()\n    print(nome, "→", pastas.get(ext, "Revisar"))':''
dlg.innerHTML=`<div class=line><small>${review?'Revisão':'Aula'} ${pad(i+1)} / 84</small><button class=close aria-label=Fechar onclick="dlg.close()">×</button></div><h2>${title}</h2><p>${fmt(c)}</p><div class=feedback><b>${i?'Exemplo':'Uma comparação'}</b><p>${examples[keys[i]]}</p></div><h3>Vamos conferir?</h3>${q}<div><button class=choice>Sim</button><button class=choice>Não</button><button class=choice>Ainda não entendi</button></div><div id=fb role=status></div><section id=body hidden><h3>Agora é sua vez</h3>${keys[i]===48?'<button class=link onclick="dlg.close();show(3)">Abrir treino →</button>':""}${hint?'<pre>'+hint+'</pre>':''}<p>${fmt(e)}</p><textarea aria-label="Sua tentativa" placeholder="Escreva sua solução ou explique o que observou…"></textarea><details><summary>Conferir resposta comentada</summary><p>${fmt(g)}</p></details><button id=copy class=link>Copiar para corrigir no chat</button><p>Material de apoio • ${fmt(modules[mod][0][1])}</p><div class=line><button id=finish class=primary>${review?'Lembrei sozinho':d.done?'Voltar à trilha':'Concluir aula ✓'}</button><button class=link id=again>Praticar amanhã</button></div><p id=note role=status></p></section>`
dlg.showModal();dlg.scrollTop=0
document.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{d.guess=b.textContent;save();$('#fb').innerHTML='<div class=feedback><b>'+(yes===d.guess?'Acertou! ':'Vamos rever. ')+'</b>'+yes+'. '+(keys[i]<42?why:fmt(c))+'</div>';$('#body').hidden=false;document.querySelectorAll('.choice').forEach(x=>x.disabled=true)})
let area=$('textarea');area.value=review?'':d.text||'';area.oninput=()=>{d[review?'review':'text']=area.value;save()}
$('#copy').onclick=async()=>{let s='Use $ensinar-ti para corrigir minha tentativa na aula '+(i+1)+' do Bitlab. '+title+'\n'+q+' Respondi '+d.guess+'.\n'+e+'\nMinha tentativa: '+area.value;try{await navigator.clipboard.writeText(s);$('#copy').textContent='Copiado! Cole na conversa do ChatGPT.'}catch{window.prompt('Copie para o chat',s)}}
function finish(again){if(!again&&!d.done&&!area.value.trim()){ $('#note').textContent='Registre uma tentativa antes de concluir.';area.focus();return }
if(again){d.stage=0;d.due=day()+1}else if(review||!d.done){d.done=true;d.stage=review?(d.stage||0)+1:0;d.due=d.stage>=3?null:day()+[1,2,4][d.stage];if(d.due===null)delete d.due}
save();dlg.close();show();window.scrollTo(0,0)}
$('#finish').onclick=()=>finish(false);$('#again').onclick=()=>finish(true)
}
show()
