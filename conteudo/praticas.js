const investigations=[
 [
  "Como uma peça executa uma instrução?",
  "Um computador é uma máquina que recebe sinais, trabalha com eles e produz um resultado. Uma peça tem existência física. Um programa é uma sequência de instruções que as peças executam.",
  "Ao pressionar uma tecla, o teclado manda um sinal. O sistema identifica a tecla e o programa aberto decide o que fazer. A mesma tecla pode ter efeitos diferentes porque o programa muda a instrução associada ao sinal.",
  "Abra um texto de teste, digite oi e pressione Enter.",
  "O editor começa outra linha. A tecla forneceu a entrada e o editor decidiu inserir uma quebra de linha.",
  "Digite oi na busca do navegador e pressione Enter. Compare com o editor.",
  "O navegador inicia uma busca. O teclado é o mesmo nos dois casos. Por isso o formato da tecla sozinho não explica o resultado."
 ],
 [
  "Como representar informação com dois estados?",
  "Informação permite distinguir possibilidades. Um bit é uma posição que pode assumir um de dois valores. Usamos os símbolos 0 e 1 por convenção. Eles permitem representar duas alternativas e também fazer contas no sistema binário.",
  "Em muitos circuitos, a tensão elétrica, medida em volts, pode ficar numa faixa baixa ou alta. O circuito foi construído para reagir a cada faixa de modo diferente. Chamar a baixa de 0 e a alta de 1 é uma convenção comum. Separar as faixas evita que pequenas oscilações mudem a leitura. Um 0 pode ter tensão diferente de zero. Outros meios, como discos magnéticos, usam outros estados físicos. Os transistores são componentes que controlam a passagem de corrente. Combinados, formam circuitos que produzem saídas conforme as entradas. Assim uma instrução pode acionar uma operação sem que a máquina precise entender o significado humano do dado.",
  "Comece com uma posição. Acrescente outra e veja o que aparece à direita de cada valor antigo.",
  "Cada valor antigo pode terminar em 0 ou em 1. De 0 saem 00 e 01. De 1 saem 10 e 11. As quatro sequências são diferentes e esgotam as opções.",
  "Ative a regra de cópia no painel. Compare com a mesma quantidade de posições livres.",
  "Se a última posição precisa repetir a anterior, ela não acrescenta uma escolha. A quantidade só dobra quando cada sequência anterior admite os dois finais. Oito bits formam um byte. Com oito posições livres há 256 sequências. O programa decide se uma sequência representa uma cor, uma letra ou outro dado."
 ],
 [
  "Por onde passa um arquivo aberto?",
  "Um arquivo é um conjunto de dados salvo com um nome. Para editá-lo, o computador precisa guardar a versão anterior, manter mudanças em andamento e executar operações.",
  "O SSD mantém dados sem energia. Ao abrir o arquivo, o sistema coloca dados em uso na memória RAM. O processador, ou CPU, executa as instruções do editor sobre esses dados. Salvar registra a nova versão no armazenamento.",
  "No Bloco de Notas, salve uma cópia com a palavra azul. Digite verde sem salvar e abra a cópia em outro editor, sem salvamento automático.",
  "O primeiro editor mostra a mudança em andamento. O segundo lê a última versão gravada. A diferença mostra por que ver algo na tela não comprova que já foi salvo.",
  "Salve a mudança e reabra o arquivo no segundo programa.",
  "Os dois agora podem ler a nova versão. A recuperação automática de alguns editores cria cópias extras e pode mudar o resultado."
 ],
 [
  "Quem distribui os recursos do computador?",
  "Vários programas precisam usar as mesmas peças. O sistema operacional é o programa que coordena esse uso. Windows é um exemplo.",
  "Ao abrir um aplicativo, o sistema cria uma ou mais tarefas em execução, chamadas processos. Ele reserva memória e distribui o tempo do processador. Por isso a quantidade de janelas e a de processos podem ser diferentes.",
  "Pressione Ctrl + Shift + Esc. Em Processos, observe o navegador e expanda seu grupo, se houver.",
  "O navegador pode separar abas e serviços em processos diferentes. A quantidade varia por versão.",
  "Feche só uma aba de teste e compare a lista.",
  "Alguns processos podem continuar porque atendem outras abas. Um processo restante não prova que o fechamento falhou."
 ],
 [
  "Como o sistema encontra um arquivo?",
  "Uma pasta agrupa itens. O caminho registra a sequência de pastas até um item. Uma extensão é a parte final do nome depois do ponto.",
  "O sistema procura um nome dentro de uma pasta específica. Por isso dois arquivos com nome igual podem existir em pastas diferentes. O programa lê os dados internos para interpretar o formato.",
  "Crie duas pastas de treino e guarde uma nota com o mesmo nome em cada uma. Escreva conteúdos diferentes.",
  "O nome sozinho é ambíguo. O caminho completo identifica qual nota abrir.",
  "Mude o nome de uma nota de teste e reabra a outra.",
  "A outra permanece igual. Renomear altera a identificação do item, sem converter os dados que estão dentro."
 ],
 [
  "Como um comando escolhe onde agir?",
  "O terminal é uma janela para enviar instruções em texto. O PowerShell é um programa que interpreta essas instruções. Ele mantém uma pasta atual.",
  "Quando um comando recebe apenas um nome de pasta, procura a partir do local atual. Consultar o local antes evita confundir pastas de mesmo nome.",
  "No Explorador, entre em Documentos. Digite powershell na barra de endereço e aperte Enter. Execute Get-Location e depois Get-ChildItem.",
  "O primeiro informa onde você está. O segundo mostra os itens encontrados ali. Compare os nomes com o Explorador.",
  "Repita a consulta abrindo o PowerShell em Downloads.",
  "O comando não mudou. A lista muda porque o ponto de partida é outro. As duas consultas apenas leem informações."
 ],
 [
  "Como separar sintoma de causa?",
  "Sintoma é o que você observa. Hipótese é uma explicação que ainda precisa ser testada. Um teste útil produz resultados diferentes para causas diferentes.",
  "Se a máquina não salva, pode faltar espaço ou permissão. Consultar o espaço e comparar duas pastas autorizadas separa essas causas melhor do que reiniciar sem observar nada.",
  "Simule uma máquina com 50 GB livres que salva em Documentos e falha em uma pasta específica.",
  "Uma falta geral de espaço no mesmo disco fica menos provável. Verifique a mensagem e a permissão daquela pasta.",
  "Mude o cenário para um disco sem espaço livre e falha em várias pastas desse disco.",
  "Agora falta de espaço é plausível. Confira o disco correto antes de propor qualquer limpeza. A mesma queixa pode ter causas diferentes."
 ],
 [
  "Como combinar teclas?",
  "No notebook, Win é a tecla com o símbolo do Windows. Ctrl, Alt e Shift podem modificar outras teclas. Ao pressionar uma tecla o teclado sinaliza que ela desceu. Ao soltar, sinaliza que ela subiu. O sistema consegue saber quais continuam pressionadas.",
  "Shift altera o efeito de outra tecla enquanto está pressionada. A escrita Shift + A significa segurar Shift, tocar A e soltar. O sinal de soma apenas separa os nomes.",
  "Com Caps Lock desligado, digite a, depois segure Shift e digite a novamente.",
  "A segunda letra sai maiúscula porque a tecla modificadora estava ativa.",
  "Solte Shift antes de tocar a letra e compare.",
  "Você volta à minúscula. A ordem e o intervalo importam. Em teclados diferentes a tecla Fn pode mudar o comportamento das teclas superiores."
 ],
 [
  "Onde fica o texto copiado?",
  "Selecionar indica um trecho. A área de transferência é um espaço onde o sistema mantém o conteúdo copiado para o próximo uso.",
  "Ctrl + C guarda uma cópia. Ctrl + V insere o que está guardado na posição do cursor. Colar não consome o conteúdo.",
  "Digite sol, selecione a palavra, copie e cole duas vezes em outra linha.",
  "As duas cópias saíram da mesma seleção. A original ainda existe.",
  "Selecione lua em outro texto, copie e cole novamente.",
  "A colagem comum usa a cópia mais recente. Recortar com Ctrl + X também retira a seleção de um texto editável."
 ],
 [
  "Como editar uma palavra inteira?",
  "O cursor é a marca que indica onde o próximo caractere será inserido. A seleção cobre o trecho que será substituído.",
  "As setas movem o cursor. Ctrl muda o tamanho do salto para uma palavra em muitos editores. Shift mantém o início da seleção enquanto você move a outra ponta.",
  "Digite casa azul. No fim da linha pressione Ctrl + Shift + seta esquerda e digite verde.",
  "O trecho selecionado é substituído. O resultado esperado é casa verde.",
  "Desfaça e repita o movimento sem Shift.",
  "Só o cursor se move. Digitar agora insere texto em vez de substituir a palavra inteira."
 ],
 [
  "Como alternar sem perder o trabalho?",
  "Uma janela é uma área de um programa na tela. Uma aba mostra um conteúdo dentro da janela. São dois níveis diferentes de organização.",
  "O Windows controla as janelas. O navegador controla suas abas. Um atalho pode ser tratado por um ou por outro.",
  "No Chrome, abra duas abas com Ctrl + T e alterne entre elas com Ctrl + Tab.",
  "O conteúdo muda dentro do navegador. A outra aba continua aberta.",
  "Abra o Bloco de Notas e use Alt + Tab.",
  "O sistema alterna janelas. Em algumas configurações o Windows também inclui abas do Edge."
 ],
 [
  "Onde a busca procura?",
  "Uma busca só examina o conjunto de itens que o programa escolheu. Esse conjunto é o alcance da busca.",
  "No Chrome, Ctrl + F procura texto da página. No Explorador você pode procurar itens de uma pasta. A mesma palavra pode existir em um lugar e faltar no outro.",
  "Use Ctrl + F nesta página para localizar uma palavra visível.",
  "O navegador destaca ocorrências presentes na página. Ele não procurou documentos no seu computador.",
  "Use Win + E, entre em uma pasta de teste e procure o nome de uma nota ali.",
  "O resultado agora depende da pasta e dos arquivos disponíveis. Antes de concluir que um item sumiu, confira onde procurou."
 ],
 [
  "Como registrar um erro sem expor a tela?",
  "Uma captura guarda uma imagem dos pixels visíveis. Tudo que ficou na área selecionada pode aparecer na imagem final.",
  "Win + Shift + S permite recortar a área antes de compartilhar. Uma seleção menor reduz a quantidade de informação capturada.",
  "Crie uma mensagem fictícia no Bloco de Notas e capture só uma linha.",
  "Cole em um documento de teste e confira as bordas. Só a região selecionada deve aparecer.",
  "Faça outra captura incluindo a janela inteira e compare quais detalhes extras surgiram.",
  "Título da janela, outras linhas e nomes podem revelar contexto desnecessário. Prefira o menor recorte que ainda explica o erro."
 ],
 [
  "Por que medir precisão junto com velocidade?",
  "Velocidade mede produção ao longo do tempo. Precisão mede a proporção de caracteres certos entre as tentativas registradas.",
  "Repetir uma tecla errada e apagá-la custa tempo. Um texto final correto pode ter exigido várias correções. O treino usa cinco caracteres como uma palavra de referência.",
  "Digite a frase inicial devagar. Anote velocidade e precisão. Recomece com a mesma frase.",
  "Manter a frase igual permite comparar o efeito do ritmo sem misturar a dificuldade do texto.",
  "Agora treine acentos. Observe quais movimentos exigem mais pausas.",
  "Uma queda no ritmo pode vir da nova sequência de teclas. Repita a mesma frase antes de avaliar a evolução."
 ],
 [
  "O que torna um chamado investigável?",
  "Chamado é o registro de um problema. Um relato útil permite que outra pessoa reconheça a falha e tente reproduzi-la.",
  "Ao separar ação, resultado esperado e resultado observado você identifica em qual etapa ocorreu a diferença. Horário e alcance permitem comparar com mudanças recentes.",
  "Reconstrua o relato “a impressão parou” usando o dado de que um PDF ficou na fila às 9h e outros colegas imprimem.",
  "O pedido chegou à fila. A falha parece limitada a uma máquina ou documento. Ainda falta saber qual impressora foi selecionada.",
  "Descubra que ninguém imprime desde as 9h. O que muda no registro?",
  "Atualize o alcance e procure uma causa compartilhada. Não atribua culpa ao computador que abriu o primeiro chamado."
 ],
 [
  "Como decidir quem atender primeiro?",
  "Impacto mede o trabalho afetado. Urgência mede quanto tempo existe até a consequência. Uma alternativa temporária muda a urgência.",
  "Uma equipe parada pode ter uma saída alternativa. Uma única pessoa pode executar uma tarefa crítica com prazo imediato. A prioridade depende das duas dimensões e dos acordos da empresa.",
  "Compare vinte pessoas sem impressora, mas com outra no corredor, e uma pessoa impedida de fechar a folha hoje.",
  "A segunda situação pode exigir atenção primeiro porque o prazo está próximo e não há alternativa.",
  "Retire a impressora reserva e informe que o setor inteiro depende de etiquetas para despachar pedidos.",
  "O impacto e a urgência do primeiro problema aumentam. Reavalie a fila e informe a nova previsão aos envolvidos."
 ],
 [
  "Como saber se a falha está no mouse ou na porta?",
  "Uma porta USB é a conexão física entre o acessório e o computador. Se um dos dois falhar, o sintoma pode ser idêntico.",
  "Trocar só o mouse mantém a porta constante. Trocar só a porta mantém o mouse constante. A comparação mostra qual item acompanha a falha.",
  "Mouse A falha na porta 1. Mouse B funciona na mesma porta. Teste A na porta 2 e observe que também falha.",
  "A falha seguiu A. O mouse é o principal suspeito. Ainda podem existir incompatibilidades específicas.",
  "Agora A e B falham na porta 1 e funcionam na porta 2.",
  "A falha seguiu a porta 1. Investigue conexão e configuração da porta antes de comprar um mouse."
 ],
 [
  "O que significa um computador lento?",
  "Lentidão é um tempo maior que o esperado para uma tarefa. É preciso definir a tarefa e comparar com outra execução.",
  "O Gerenciador de Tarefas mostra atividade de processamento, memória e disco. Um recurso pode ficar ocupado enquanto os outros esperam. Uma medida isolada não revela toda a causa.",
  "Use Ctrl + Shift + Esc e acompanhe o mesmo programa ao abrir e depois de estabilizar.",
  "Um pico que desaparece ao abrir o programa é diferente de uso alto persistente associado à lentidão.",
  "Compare o caso em que só um site está lento, mas as pastas locais abrem normalmente.",
  "O contraste enfraquece a hipótese de lentidão geral. Compare outros sites e a conexão antes de recomendar troca de peças."
 ],
 [
  "O que significa “Não respondendo”?",
  "Um aplicativo precisa receber e processar ações da janela. Se demora muito, o sistema pode informar que ele parou de responder.",
  "O aplicativo pode estar ocupado, aguardando um arquivo ou travado. A mensagem mede falta de resposta naquele momento e não informa a causa.",
  "Uma planilha grande parou de responder, mas o navegador ainda funciona. Simule a primeira decisão.",
  "O sistema ainda processa outras janelas. Preserve os demais trabalhos e aguarde a operação antes de tentar fechar a planilha.",
  "O mesmo aviso aparece só ao abrir um arquivo específico em uma pasta de rede.",
  "Compare com uma cópia de teste autorizada e outro arquivo da mesma pasta. Se apenas um arquivo falhar, o conteúdo dele merece investigação."
 ],
 [
  "Como ligar uma mensagem de erro ao problema certo?",
  "Um registro de evento guarda horário, origem e uma descrição. Há registros de problemas e também de atividades normais.",
  "Vários programas escrevem no mesmo período. Coincidência de horário é uma pista. A força da pista cresce quando a mesma sequência se repete junto com o problema.",
  "Uma falha às 14h10 aparece ao lado de um aviso das 9h e um erro do mesmo aplicativo às 14h10.",
  "Comece pelo evento do aplicativo no horário correspondente. Registre o identificador e a mensagem sem dados pessoais.",
  "O mesmo evento aparece a cada minuto, inclusive quando tudo funciona.",
  "Ele explica menos do que parecia. Compare uma execução normal e uma com falha antes de propor uma mudança."
 ],
 [
  "Quando um chamado realmente terminou?",
  "Resolver é restabelecer a atividade. Encaminhar é transferir a investigação com informações suficientes para a próxima pessoa.",
  "Um teste intermediário pode passar sem que a tarefa final funcione. Por isso a validação precisa reproduzir o objetivo original.",
  "A impressora voltou a ligar, mas o pedido era imprimir uma etiqueta com código legível. Defina o teste.",
  "Use uma etiqueta fictícia, confira tamanho e leitura e peça confirmação de quem executa a tarefa.",
  "A etiqueta sai, mas o leitor não reconhece o código.",
  "Ainda há falha. Registre o resultado e encaminhe com modelo e configuração, sem declarar resolução."
 ],
 [
  "O que precisa estar conectado para o computador funcionar?",
  "Uma placa-mãe contém conexões físicas e circuitos que permitem a comunicação entre componentes. A fonte fornece energia adequada ao conjunto.",
  "Receber energia e trocar dados são funções distintas. Uma luz ligada só confirma que alguma parte recebeu energia.",
  "Use o desenho do manual do seu modelo e localize alimentação, processador e memória. Não abra o equipamento.",
  "Separe a função de fornecer energia da função de executar instruções e guardar dados temporários.",
  "Uma ventoinha gira, mas não aparece imagem. Qual etapa esse sinal não confirma?",
  "O giro não confirma que a memória foi reconhecida ou que o sistema iniciou. Observe os indicadores de diagnóstico do modelo."
 ],
 [
  "Onde começa uma falha de tela preta?",
  "Para ver imagem, o computador precisa produzir um sinal, transmiti-lo e exibi-lo. O monitor também precisa de energia e da entrada correta.",
  "Se o menu do monitor aparece, a tela consegue produzir ao menos a própria imagem. A ausência do computador na tela pode vir da entrada, do cabo ou da origem.",
  "Um monitor mostra “sem sinal” e o cabo está ligado à entrada HDMI 2. O menu aponta HDMI 1.",
  "Selecione a entrada correspondente. Se a imagem aparecer, o teste resolveu o desencontro sem alterar o computador.",
  "Agora nem o menu do próprio monitor aparece.",
  "Confira energia e indicadores externos. Com cabo danificado ou cheiro de queimado, interrompa o uso e acione assistência."
 ],
 [
  "Por que a ventilação muda o desempenho?",
  "Ao funcionar, os componentes transformam parte da energia em calor. O dissipador recebe calor e o fluxo de ar ajuda a levá-lo para fora.",
  "Se a saída de calor não acompanha a produção, a temperatura sobe. Muitos processadores reduzem o ritmo para se proteger.",
  "Com o aparelho desligado, localize as entradas e saídas de ar no manual. Observe se a superfície habitual as cobre.",
  "Uma superfície macia pode bloquear aberturas. Use uma base firme e deixe passagem de ar, sem provocar aquecimento para testar.",
  "O equipamento continua desligando sozinho em superfície livre.",
  "Obstrução externa não explica tudo. Interrompa o uso e encaminhe. Bateria estufada exige assistência e o aparelho não deve ser carregado."
 ],
 [
  "Como decidir qual capacidade está faltando?",
  "Capacidade mede quanto cabe. A memória RAM atende tarefas em uso. O armazenamento guarda arquivos e programas mesmo depois de desligar.",
  "Para abrir várias tarefas é preciso espaço de trabalho disponível. Para gravar um arquivo é preciso espaço livre no destino. São limites diferentes.",
  "Compare um SSD com 500 MB livres e um vídeo de 2 GB que você quer salvar ali.",
  "O arquivo é maior que o espaço livre. Aumentar a memória RAM não altera esse limite.",
  "Agora o disco tem 100 GB livres e a memória permanece quase cheia ao abrir vários aplicativos.",
  "Observe qual programa consome memória e se fechar tarefas dispensáveis, depois de salvar, muda a lentidão. Não conclua por uma única leitura."
 ],
 [
  "Por que uma peça pode encaixar e não funcionar?",
  "Compatibilidade exige formato físico, conexão elétrica e comunicação suportada. A ficha técnica lista o que cada modelo aceita.",
  "M.2 identifica um formato. Duas unidades semelhantes podem depender de formas diferentes de comunicação. O equipamento precisa reconhecer a escolhida.",
  "Compare uma entrada documentada apenas para M.2 SATA com uma unidade M.2 NVMe.",
  "O formato comum não garante que o computador consiga conversar com a unidade NVMe. Consulte o manual antes de comprar.",
  "A ficha cita NVMe, mas a unidade é mais comprida do que o espaço permitido.",
  "A comunicação é compatível, mas o tamanho continua sendo um requisito independente."
 ],
 [
  "O que acontece antes do Windows aparecer?",
  "Ao ligar, o computador executa instruções básicas gravadas no equipamento. Esse programa inicial é chamado firmware.",
  "O firmware prepara componentes e procura como iniciar o sistema. Só depois o Windows assume. A etapa alcançada restringe as causas possíveis.",
  "Aparece o logotipo do fabricante e depois a mensagem de que não foi encontrado dispositivo de inicialização.",
  "O aparelho chegou a exibir uma mensagem anterior ao Windows. Falta confirmar reconhecimento do armazenamento e integridade da inicialização. Preserve os arquivos.",
  "O Windows chega à tela de entrar na conta e a senha é recusada.",
  "A inicialização foi longe o suficiente para chegar à conta. Investigue identidade e teclado antes de considerar o disco."
 ],
 [
  "Como o Windows conversa com uma peça?",
  "Driver é um programa que adapta pedidos do sistema às operações de um dispositivo específico.",
  "O Windows pode detectar que há algo conectado e ainda não conseguir usar todas as funções. Reconhecer a presença e controlar a peça são etapas distintas.",
  "Abra o Gerenciador de Dispositivos e consulte as propriedades de uma saída de áudio. Observe estado e versão sem alterar nada.",
  "O estado mostra o que o sistema relata sobre o dispositivo. Não confirma que o aplicativo selecionou essa saída.",
  "O som parou após conectar um monitor e não há alerta no dispositivo.",
  "Verifique se o áudio passou para o monitor. A mudança de destino explica o sintoma sem presumir defeito no driver."
 ],
 [
  "O que funciona dentro de uma rede local?",
  "Rede é um conjunto de aparelhos que podem trocar dados. Uma rede local conecta equipamentos próximos. A internet conecta redes diferentes.",
  "O Wi-Fi é uma forma de chegar à rede local. Um equipamento local pode receber dados mesmo se a saída para a internet falhar.",
  "Desenhe o caminho do notebook até uma impressora da mesma rede e, em separado, até um site externo.",
  "A conexão com o provedor só é indispensável no segundo caminho quando a impressora aceita impressão local direta.",
  "A impressora usa um serviço de impressão na nuvem.",
  "O serviço acrescenta uma etapa externa. Estar ao lado da impressora já não garante que o trabalho chegue."
 ],
 [
  "Como um nome leva a um endereço?",
  "IP é um endereço usado para encaminhar dados. DNS é o sistema que consulta informações associadas a nomes como example.org.",
  "Um nome pode apontar para vários endereços. Consultar o nome é uma etapa separada de conectar ao serviço encontrado.",
  "No PowerShell, execute Resolve-DnsName example.org e procure registros A e AAAA.",
  "A indica endereço IPv4. AAAA indica IPv6. Não é obrigatório que os dois tipos apareçam em toda consulta.",
  "Compare a ideia de um nome com vários endereços e de vários nomes no mesmo servidor.",
  "O nome e o endereço não têm relação obrigatória de um para um. Um endereço sozinho não identifica sempre o site desejado."
 ],
 [
  "Quem pede e quem responde?",
  "Cliente é o programa que inicia um pedido. Servidor é o programa que atende aquele pedido. Os nomes descrevem funções na comunicação.",
  "Ao abrir um site, o navegador pede conteúdo. O servidor pode pedir dados a outro serviço para preparar a resposta. Nesse segundo pedido ele é cliente.",
  "Trace o caminho de uma música do aplicativo ao serviço e de volta ao aparelho.",
  "O aplicativo solicita áudio e recebe dados. A reprodução ainda depende de o aparelho conseguir decodificar e reproduzir esses dados.",
  "A música já está salva para uso offline.",
  "A reprodução pode usar os dados locais. Ouvir música não prova que o servidor está acessível agora."
 ],
 [
  "Como ler um endereço da web?",
  "Um endereço web, ou URL, identifica como chegar a um recurso. Ele é dividido em partes que cumprem funções diferentes.",
  "Em https://example.org/fotos?ano=2026 o protocolo é https, o domínio é example.org, o caminho é /fotos e a consulta é ano=2026.",
  "Troque só o ano por 2025 no papel. Identifique o que ficou igual.",
  "O pedido continua apontando para o mesmo domínio e caminho. O serviço decide como usar o ano.",
  "Compare example.org/fotos com fotos.example.org.",
  "No primeiro, fotos é parte do caminho. No segundo, faz parte do nome do servidor. A posição da barra muda a interpretação."
 ],
 [
  "O que uma resposta HTTP comprova?",
  "HTTP define como clientes pedem recursos e servidores respondem. Um código resume o resultado. HTTPS acrescenta proteção à comunicação.",
  "Uma página inexistente pode receber a resposta 404. Para receber esse código, algum serviço precisou responder. Uma falha antes de chegar ao serviço é diferente.",
  "Compare “404” e “não foi possível encontrar o endereço do servidor”.",
  "O primeiro sugere revisar o caminho. O segundo indica que é preciso verificar como o nome foi resolvido.",
  "Uma página fraudulenta abre com HTTPS.",
  "O canal protegido não verifica a intenção de quem controla o site. Confira o domínio e a origem do link."
 ],
 [
  "Por que sincronizar pode replicar uma perda?",
  "Uma cópia guarda um estado. A sincronização tenta manter estados alinhados quando há alterações.",
  "Se o serviço entende uma exclusão como alteração válida, pode remover o mesmo item em outro dispositivo. A recuperação depende de histórico, lixeira ou cópia independente.",
  "Em papel, desenhe duas pastas sincronizadas com um arquivo e uma terceira cópia desconectada. Simule remover o arquivo da primeira.",
  "Quando a alteração chega à segunda, a terceira ainda guarda a versão original.",
  "Agora salve por cima do arquivo com conteúdo errado.",
  "A sincronização também pode espalhar o erro. Uma versão anterior permite recuperar o conteúdo correto."
 ],
 [
  "Como localizar uma falha de acesso?",
  "O acesso a um site depende do aplicativo, do dispositivo, da rede e do próprio serviço. Compare essas partes uma por vez.",
  "Se dois testes mudam aparelho e rede ao mesmo tempo, um resultado diferente não revela qual mudança importou.",
  "Um site abre no celular em dados móveis e falha no notebook por Wi-Fi. Coloque o celular no mesmo Wi-Fi para comparar, se autorizado.",
  "Se o celular também falhar nessa rede, aumenta a suspeita de uma condição compartilhada.",
  "O celular continua funcionando no mesmo Wi-Fi e outro navegador no notebook também funciona.",
  "O primeiro navegador passa a ser a pista mais específica. Compare as configurações sem apagar o perfil."
 ],
 [
  "Por onde os dados passam no escritório?",
  "Um aparelho precisa de uma conexão para enviar dados. O cabo pode chegar a um switch. O Wi-Fi chega a um ponto de acesso.",
  "O switch encaminha dados entre equipamentos da rede local. O roteador encaminha entre redes. Um único aparelho pode exercer várias funções.",
  "Trace o percurso de duas máquinas ligadas ao mesmo switch e na mesma rede.",
  "O tráfego local pode ficar no switch. A saída para o provedor não é necessária nesse percurso.",
  "Só os equipamentos sem fio perderam acesso. Os cabeados continuam normais.",
  "Investigue o ponto de acesso e a conexão sem fio comum antes de culpar o provedor."
 ],
 [
  "O que o ipconfig está mostrando?",
  "Um adaptador é a interface de conexão do computador. Cada adaptador pode ter seu próprio endereço e configuração.",
  "ipconfig mostra grupos separados. O endereço identifica a interface, a máscara ajuda a determinar a rede local e o gateway é a saída usual para outras redes.",
  "Abra o Prompt de Comando, digite ipconfig e localize o grupo em uso. Não envie os endereços a ninguém.",
  "Um grupo desconectado não descreve a conexão que você está usando.",
  "Analise um computador fictício com endereço local e sem gateway padrão nem rota externa configurada.",
  "Ele pode falar com vizinhos locais e ainda assim não ter caminho para fora da rede."
 ],
 [
  "Como o aparelho recebe um endereço?",
  "Para se comunicar em uma rede IP, o aparelho precisa de configuração. DHCP é o serviço que pode fornecê-la automaticamente.",
  "O aparelho pede configuração à rede. Sem resposta, o Windows pode escolher um endereço local da faixa 169.254 para comunicação limitada.",
  "Uma máquina apresenta 169.254 e todas as vizinhas têm configurações normais.",
  "Confira o adaptador, o cabo e a conexão dessa máquina. O sintoma não identifica por si só um servidor com defeito.",
  "Toda uma sala passou a apresentar a mesma situação.",
  "Procure o elemento compartilhado, como o acesso ao serviço DHCP. Não atribua endereços aleatórios."
 ],
 [
  "Que caminho o ping realmente testa?",
  "Ping envia uma solicitação de resposta e mede quanto tempo ela demora a voltar.",
  "O endereço 127.0.0.1 aponta para a própria máquina. A resposta pode voltar sem passar por cabo, Wi-Fi ou internet.",
  "Execute ping 127.0.0.1 no Prompt e observe as respostas.",
  "O teste verifica uma parte local da comunicação. Ele não alcança a rede externa.",
  "Uma página abre, mas um teste de ping autorizado ao mesmo destino não recebe resposta.",
  "O destino pode aceitar tráfego web e filtrar o tipo de mensagem usado pelo ping. Ausência de resposta não demonstra indisponibilidade total."
 ],
 [
  "Como interpretar uma consulta de nome?",
  "O programa nslookup envia uma consulta ao serviço DNS. A resposta pode conter um ou mais endereços.",
  "O primeiro servidor mostrado costuma ser quem responde à consulta. Os endereços na resposta pertencem ao nome pesquisado. São papéis distintos.",
  "Execute nslookup example.org. Localize a parte da resposta referente ao nome consultado.",
  "Encontrar um endereço mostra que a consulta teve resposta. A página ainda precisa aceitar uma conexão.",
  "O mesmo nome é resolvido, mas a página devolve 404.",
  "A resolução funcionou. Investigue o caminho solicitado e o serviço web."
 ],
 [
  "O que faz o Wi-Fi variar?",
  "O Wi-Fi utiliza ondas de rádio. Paredes, distância e outras transmissões podem reduzir a qualidade da comunicação.",
  "Quando dados não chegam corretamente pode ser necessário retransmiti-los. Assim, o indicador de conexão pode continuar ligado enquanto a velocidade cai.",
  "Compare a mesma tarefa no mesmo notebook em dois pontos da casa. Repita voltando ao ponto inicial.",
  "Se a diferença acompanha o local, o ambiente ganha força como explicação. Uma única medição pode coincidir com variação do serviço.",
  "A conexão por cabo também piora no mesmo horário.",
  "Há fatores compartilhados além do rádio, como o uso simultâneo da rede. Compare horários antes de trocar equipamentos."
 ],
 [
  "Por que uma VPN conectada pode não abrir a pasta?",
  "Uma rede privada virtual, ou VPN, fornece uma conexão protegida para alcançar recursos de outra rede.",
  "Chegar ao servidor e ter permissão para ler um arquivo são etapas distintas. O servidor ainda verifica a identidade e as regras da pasta.",
  "A VPN está ativa e a pasta informa acesso negado. Registre a mensagem e teste outro recurso permitido da empresa.",
  "Se outro recurso funciona, confira a conta e a autorização da pasta com o responsável.",
  "Nenhum recurso interno é localizado, mas sites externos abrem.",
  "Verifique o estado da VPN oficial e o acesso à rede interna com o suporte. A internet doméstica sozinha não comprova esse caminho."
 ],
 [
  "Para onde vai um trabalho de impressão?",
  "O aplicativo envia o documento ao destino escolhido. Esse destino pode ser uma máquina física ou um programa que gera arquivos.",
  "O mesmo botão Imprimir pode iniciar ações diferentes porque o destino recebe o pedido e decide como processá-lo.",
  "Em um documento fictício, pressione Ctrl + P e confira o destino sem confirmar.",
  "Salvar como PDF cria um arquivo. Não há pedido de papel para a impressora.",
  "Selecione uma impressora autorizada, compare a prévia e cancele.",
  "O tamanho e as margens podem mudar conforme as capacidades do destino."
 ],
 [
  "Por que um documento fica na fila?",
  "Uma fila guarda pedidos que aguardam processamento. O serviço de impressão do Windows é chamado spooler.",
  "O programa pode terminar de enviar os dados antes que o papel saia. Um item com erro pode atrasar pedidos posteriores.",
  "Simule uma fila com A em erro e B e C aguardando. Localize a primeira etapa parada.",
  "Comece por A e pelo estado da impressora. Reenviar B pode gerar duplicatas.",
  "A fila está vazia e o usuário tem um PDF recém-criado.",
  "Verifique o destino escolhido. O pedido pode nunca ter chegado à impressora física."
 ],
 [
  "O que significa impressora offline?",
  "Offline indica que o sistema vê a impressora como indisponível. Energia, conexão e configuração local influenciam esse estado.",
  "Uma página interna de teste, quando permitida pelo manual, usa o próprio equipamento e dispensa o computador.",
  "A impressora imprime a página interna, mas nenhum computador consegue imprimir.",
  "O mecanismo conseguiu imprimir. A conexão compartilhada ou o serviço de impressão ainda precisam ser verificados.",
  "Outro computador imprime normalmente na mesma impressora.",
  "A falha parece mais localizada. Compare a fila e o destino configurados na máquina afetada."
 ],
 [
  "Por que o texto de um PDF pode não ser pesquisável?",
  "Um scanner captura uma imagem do papel. A imagem contém pontos de cor. O texto pesquisável exige caracteres identificados.",
  "O reconhecimento óptico de caracteres, chamado OCR, tenta associar os formatos da imagem a letras e números.",
  "Em dois documentos fictícios, um digitalizado e outro exportado de um editor, procure uma palavra com Ctrl + F.",
  "Uma palavra visível pode existir apenas como imagem. A busca pode não reconhecer letras que você consegue ler.",
  "Compare o número 0 e a letra O após o reconhecimento.",
  "O reconhecimento pode confundir formas semelhantes. Confira campos importantes com o documento original."
 ],
 [
  "Por que consigo ouvir mas ninguém me ouve?",
  "O microfone transforma som em sinal de entrada. A saída transforma dados de áudio em som nos fones ou alto-falantes.",
  "Os dois caminhos têm seleção, volume e permissões próprios. O funcionamento de um não confirma o outro.",
  "Nas configurações de som, observe o indicador de entrada ao falar sem gravar uma reunião.",
  "Se o indicador se move, o Windows recebe sinal daquele microfone. O aplicativo ainda pode usar outra entrada.",
  "O indicador funciona e a chamada continua muda.",
  "Confira o botão de mudo, a entrada selecionada e a permissão do aplicativo."
 ],
 [
  "Como o Windows distribui imagens entre telas?",
  "Cada monitor pode mostrar a mesma área ou uma parte diferente da área de trabalho.",
  "Duplicar repete a imagem. Estender cria mais espaço e o ponteiro pode cruzar de uma tela para a outra.",
  "Pressione Win + P para ler os modos e use Esc para sair. Imagine uma apresentação com anotações privadas.",
  "Ao duplicar, tudo que aparece na tela duplicada também pode aparecer ao público.",
  "Em modo estendido, a janela está no monitor errado.",
  "Mova a janela e confira a tela que será projetada. Estender por si só não escolhe o conteúdo de cada uma."
 ],
 [
  "Por que carregar não comprova transferência de dados?",
  "USB é um padrão de conexão. Energia e comunicação de dados usam funções distintas dentro do conjunto.",
  "Um cabo pode fornecer energia mesmo quando não há caminho funcional para os dados. O aparelho também pode exigir permissão.",
  "Um telefone próprio carrega mas não aparece no computador pessoal. Compare com um cabo de dados conhecido, na mesma porta.",
  "Se o segundo cabo permite transferência com as mesmas opções, o primeiro é suspeito.",
  "Os dois cabos carregam e o telefone informa apenas carregamento.",
  "Confira o modo escolhido e a autorização. Não conecte dispositivos desconhecidos ou equipamentos pessoais sem permissão da empresa."
 ],
 [
  "Como uma conta recebe acesso?",
  "Uma conta identifica uma pessoa ou serviço. Um diretório corporativo guarda contas e grupos de forma centralizada.",
  "Uma permissão atribuída a um grupo pode valer para seus integrantes. Trocar de grupo pode alterar acessos sem mudar a senha.",
  "Uma pessoa mudou de setor e entra no computador, mas perdeu a pasta antiga.",
  "O login funciona. Verifique se a mudança de grupo explica a retirada e se o acesso ainda é necessário.",
  "Um novo colega do mesmo setor também não recebe a pasta.",
  "Peça ao responsável que confira a atribuição do grupo e as regras do recurso. Nunca use uma conta emprestada."
 ],
 [
  "Para que serve o segundo fator?",
  "Autenticar é verificar a identidade. Senha é algo que você sabe. Um dispositivo registrado pode comprovar algo que você possui.",
  "Exigir fatores diferentes reduz a chance de uma senha exposta bastar para entrar. Aprovar uma solicitação alheia elimina parte dessa proteção.",
  "Surge um pedido de aprovação que você não iniciou. Simule a decisão.",
  "Recuse, verifique a conta pelo canal oficial e avise o suporte. Não compartilhe códigos.",
  "Você perdeu o aparelho registrado.",
  "Use a recuperação oficial com verificação de identidade. A urgência não substitui essa verificação."
 ],
 [
  "Por que posso abrir e não salvar?",
  "Uma pasta compartilhada é acessada pela rede. Ler, criar, modificar e apagar são operações distintas.",
  "O sistema avalia a ação solicitada. Além de permissões, um bloqueio de edição ou o estado somente leitura pode impedir alterações.",
  "A usuária edita outros arquivos da pasta, mas um documento informa que outra pessoa está editando.",
  "Investigue o bloqueio desse arquivo antes de solicitar acesso mais amplo.",
  "Nenhum arquivo pode ser alterado, mas todos podem ser lidos.",
  "Verifique as permissões efetivas com o administrador e solicite somente a operação necessária."
 ],
 [
  "Como preservar versões em conflito?",
  "Uma versão registra o conteúdo em um momento. Quando dois aparelhos alteram cópias sem trocar informações, nenhuma das versões contém necessariamente tudo.",
  "O horário mais recente indica quando houve uma gravação. Ele não garante que as alterações anteriores estejam presentes.",
  "A cópia A contém uma nova linha e B contém uma correção no título. Planeje a recuperação sem sobrescrever nada.",
  "Guarde ambas, compare e produza uma terceira cópia combinada. Valide com os autores.",
  "O arquivo correto só aparece no navegador.",
  "Confira conta, pasta e estado do OneDrive antes de redefinir o aplicativo. Preserve alterações locais."
 ],
 [
  "Em qual etapa o e-mail parou?",
  "O aplicativo mostra uma visão da caixa mantida no servidor. Enviar, entregar e exibir são etapas diferentes.",
  "Uma mensagem visível na versão web chegou àquela caixa. Se não aparece no aplicativo, há diferença de conta, filtro ou atualização.",
  "Compare a mesma conta no navegador e no aplicativo usando uma mensagem de teste já existente.",
  "Se a busca geral encontra a mensagem, confira a pasta e os filtros da visualização.",
  "A mensagem permanece na caixa de saída do remetente.",
  "A investigação volta ao envio. Não presuma que o destinatário apagou algo que pode nem ter saído."
 ],
 [
  "Por que uma fórmula se atualiza?",
  "Uma célula é o encontro de coluna e linha. Uma fórmula iniciada por = pode guardar uma referência a outra célula em vez de repetir seu valor.",
  "Quando a célula de origem muda, o programa recalcula as fórmulas dependentes se o cálculo automático estiver ativo.",
  "Digite 12 em A1 e 8 em A2. Em B1 digite =A1+A2 e em B2 digite =12+8.",
  "As duas exibem 20. Somente a primeira depende das células A1 e A2.",
  "Troque A2 por 9.",
  "B1 passa a 21 e B2 continua 20. Resultados iguais inicialmente podem esconder regras diferentes."
 ],
 [
  "O que preservar em um incidente?",
  "Um incidente é um evento que ameaça dados ou o funcionamento do serviço. Uma evidência é um registro que ajuda a entender o ocorrido.",
  "Alterar arquivos ou conectar uma cópia de segurança a um equipamento suspeito pode comprometer a recuperação e eliminar pistas.",
  "Em uma simulação, várias pastas mudam de nome ao mesmo tempo e surge pedido de pagamento.",
  "Interrompa o uso e comunique imediatamente a equipe. Siga o procedimento de isolamento da empresa, sem conectar backups nem apagar registros.",
  "Apenas um arquivo foi renomeado por um colega e a ação era esperada.",
  "O contexto muda a interpretação. Registre fatos e confirme a origem antes de classificar um evento isolado como ataque."
 ],
 [
  "O que exatamente precisa ser protegido?",
  "Um dado pode ser visto por quem não deve, alterado indevidamente ou ficar inacessível. Cada problema exige uma medida diferente.",
  "Confidencialidade limita a leitura. Integridade protege o conteúdo contra alterações indevidas. Disponibilidade permite usar o recurso quando necessário.",
  "Um boletim correto foi enviado à pessoa errada. Identifique o que foi perdido.",
  "A confidencialidade foi comprometida mesmo que todas as notas estejam corretas.",
  "O boletim está disponível apenas ao aluno certo, mas a nota foi modificada por engano.",
  "A integridade foi afetada. Se ninguém conseguir abrir o boletim, investigue também a disponibilidade."
 ],
 [
  "Qual é a diferença entre identidade e permissão?",
  "Identidade responde quem está usando o sistema. Permissão indica quais ações essa pessoa pode realizar.",
  "Autenticação confirma a identidade. Autorização avalia a operação sobre um recurso específico. A primeira pode funcionar e a segunda recusar o pedido.",
  "Em um portal fictício, aluno e professor entram com suas contas e só o professor edita notas.",
  "Os dois foram autenticados. O direito de editar depende da função e da turma.",
  "Um professor tenta alterar notas de outra turma que não lhe foi atribuída.",
  "O cargo sozinho pode não bastar. A regra deve considerar também o recurso solicitado."
 ],
 [
  "Por que conferir pelo canal oficial?",
  "Uma mensagem pode copiar o nome e a aparência de uma empresa. O texto exibido e o destino de um link podem ser diferentes.",
  "Usar o contato que veio na própria mensagem mantém a verificação sob controle do remetente. Um aplicativo oficial já conhecido permite conferir por outro caminho.",
  "Um texto fictício avisa que sua conta será encerrada em dez minutos. Planeje como confirmar sem usar o link.",
  "Abra o aplicativo oficial por conta própria e consulte os avisos. Não entregue credenciais nem códigos.",
  "O aviso vem de uma conta conhecida, mas pede uma ação incomum.",
  "Confirme por um contato independente. Uma conta conhecida pode ter sido usada por outra pessoa."
 ],
 [
  "Quanto acesso uma tarefa exige?",
  "Uma permissão vincula uma pessoa, uma ação e um recurso. O princípio do menor privilégio limita essa combinação ao necessário.",
  "Dar acesso à pasta inteira pode incluir outros documentos atuais e futuros. A abrangência importa tanto quanto o direito de editar.",
  "Uma colega precisa revisar só a ortografia de um texto. Escolha entre leitura, comentário e edição da pasta.",
  "Comentários no arquivo podem bastar para sugerir mudanças. A edição de toda a pasta excede a tarefa.",
  "Agora ela precisa entregar a versão final diretamente no documento.",
  "Considere edição apenas do arquivo autorizado. Retire o acesso temporário ao terminar."
 ],
 [
  "O que comprova que um backup funciona?",
  "Backup é uma cópia criada para recuperação. Restaurar é reconstruir uma versão utilizável a partir dela.",
  "A existência do nome do arquivo não garante que todos os dados foram copiados ou que você tem acesso para abri-los.",
  "Crie uma nota fictícia com três linhas, copie para outro local e restaure com outro nome.",
  "Abra a restauração e confira as três linhas. O original deve continuar intacto.",
  "Altere a última linha do original e compare com o backup antigo.",
  "A restauração pode funcionar e ainda perder mudanças recentes. A frequência das cópias determina a janela de perda."
 ],
 [
  "O que um commit preserva?",
  "Git é um sistema para acompanhar versões. Um commit registra um estado escolhido do projeto e sua ligação com o histórico anterior.",
  "Editar um arquivo muda a cópia de trabalho. Registrar uma versão e enviar essa versão para outro computador são operações distintas.",
  "Rascunhe três versões de uma frase. Marque só as duas primeiras como registradas.",
  "O histórico escolhido contém as duas primeiras. A terceira existe apenas no rascunho.",
  "Imagine que o computador foi perdido antes de enviar as versões ao repositório remoto.",
  "Só as versões previamente enviadas ou copiadas para outro local estarão disponíveis ali."
 ],
 [
  "Como testar um plano de recuperação?",
  "Um plano de recuperação identifica dados essenciais, cópias, acesso e a sequência para voltar ao trabalho.",
  "Se a cópia e a única forma de acessá-la dependem do equipamento perdido, o plano tem uma dependência circular.",
  "Simule a perda do notebook e liste o que precisaria para recuperar uma anotação a partir de outro aparelho.",
  "Confirme localização da cópia, conta, segundo fator e forma de abrir o arquivo sem depender do notebook.",
  "A cópia está disponível, mas é de uma semana atrás.",
  "Identifique as mudanças perdidas e ajuste a frequência de backup conforme o prejuízo aceitável."
 ],
 [
  "Por que um algoritmo precisa funcionar em casos diferentes?",
  "Um algoritmo é uma sequência de instruções que transforma uma entrada em resultado. Cada passo deve ser possível de executar sem adivinhar.",
  "Para achar o maior número, comece com um valor da lista. Após cada comparação, o valor guardado representa o maior entre os já vistos.",
  "Percorra 3, 8, 6 e 10, anotando o valor guardado depois de cada número.",
  "Os valores guardados são 3, 8, 8 e 10. O 6 não substitui o 8 porque é menor.",
  "Percorra −9, −4 e −7 começando em zero e depois começando em −9.",
  "Zero dá um resultado fora da lista. Começar com o primeiro item dá −4. Com lista vazia, trate a falta de dados antes de começar."
 ],
 [
  "Por que o mesmo sinal de soma produz duas coisas?",
  "Python é uma linguagem para escrever instruções. Um interpretador lê essas instruções. print mostra um resultado e as aspas delimitam texto.",
  "O interpretador identifica o tipo dos dois valores antes de aplicar +. Entre números, soma quantidades. Entre textos, coloca um depois do outro.",
  "No Colab, crie um notebook. Execute print(3 + 4) e depois print(\"3\" + \"4\") em células separadas com Shift + Enter.",
  "A primeira célula mostra 7. A segunda mostra 34 porque os caracteres foram unidos.",
  "Agora tente print(\"3\" + 4).",
  "O Python informa TypeError. Não escolhe sozinho entre somar e juntar. Use int(\"3\") para obter o número ou str(4) para obter texto."
 ],
 [
  "O que muda quando uma variável recebe outro valor?",
  "Uma variável é um nome associado a um valor. O sinal = faz essa associação em Python. int lê uma representação inteira em texto.",
  "Primeiro o Python calcula a expressão à direita. Só depois liga o nome da esquerda ao resultado. Uma cópia anterior de um número não muda sozinha.",
  "Execute em linhas separadas x = 4, y = x, x = 9 e print(y).",
  "A saída é 4. Quando y foi definido, x ainda indicava 4.",
  "Depois de trocar x, execute novamente y = x e print(y).",
  "Agora aparece 9. A nova atribuição leu o valor atualizado. O momento de executar cada linha importa."
 ],
 [
  "Como uma decisão muda na fronteira?",
  "Uma comparação produz verdadeiro ou falso. Um programa usa esse resultado para escolher o próximo passo.",
  "O sinal > exige um número maior. O sinal >= admite também o valor igual. A diferença aparece exatamente no limite.",
  "Execute print(24 >= 25), print(25 >= 25) e print(26 >= 25) separadamente.",
  "O resultado passa de False para True em 25. False significa falso e True significa verdadeiro.",
  "Troque >= por > nas três linhas.",
  "Só o teste de 25 muda. Testar apenas 24 e 26 não revelaria a diferença entre as duas regras."
 ],
 [
  "Como o programa sabe quantas vezes repetir?",
  "Uma lista reúne valores em ordem. Um laço for percorre cada posição e usa o valor daquela posição na instrução repetida.",
  "O número de execuções acompanha a quantidade de itens. Valores iguais podem ocupar posições diferentes.",
  "Execute for item in [\"azul\",\"azul\",\"verde\"]: print(item) em uma linha.",
  "A saída tem três linhas. Azul aparece duas vezes porque ocupa duas posições.",
  "Troque a lista por [].",
  "A lista vazia não oferece nenhum item. O corpo do laço não executa e a ausência de saída é esperada."
 ],
 [
  "Por que devolver um valor é diferente de mostrá-lo?",
  "Uma função é um conjunto de instruções com nome. Um parâmetro recebe uma entrada. return devolve o resultado a quem chamou a função.",
  "Uma expressão pode usar aquilo que a função devolve. Mostrar algo na tela com print é uma operação diferente.",
  "Em uma linha execute def dobro(n): return n * 2 e em outra print(dobro(4) + 1).",
  "Primeiro a função devolve 8. Depois a soma produz 9 e print mostra 9.",
  "Troque return n * 2 por print(n * 2) e execute de novo.",
  "Aparece 8, mas a função passa a devolver None. Somar 1 a esse valor produz erro. Mostrar não forneceu o número à soma."
 ],
 [
  "Como verificar um cálculo de média?",
  "A média divide o total de uma medida pela quantidade de observações. Em Python, sum soma os itens e len conta quantos existem.",
  "O zero registrado conta como uma observação. Uma lista vazia não tem observações. Esses dois cenários respondem perguntas diferentes.",
  "Compare [10, 20] e [10, 20, 0]. Calcule sum(lista) / len(lista) para cada uma após definir lista.",
  "O total continua 30. As quantidades são 2 e 3, então as médias são 15 e 10.",
  "Agora use lista = [] e execute print(sum(lista) / len(lista) if lista else \"Sem dados\").",
  "A condição evita dividir por zero. Sem dados é diferente de uma média igual a zero."
 ],
 [
  "O que uma linha representa?",
  "Uma tabela agrupa registros. Antes das colunas, decida qual acontecimento cada linha descreve.",
  "Se cada linha for uma sessão, um tema pode aparecer várias vezes. Se cada linha resumir um dia, a contagem passa a representar dias e não sessões.",
  "Registre Redes 10 e Redes 20 no mesmo dia como duas sessões.",
  "Você consegue contar duas sessões e somar 30 minutos.",
  "Substitua as duas linhas por uma única linha de 30 minutos.",
  "O tempo total foi preservado, mas a quantidade de sessões não pode ser reconstruída só com esse resumo."
 ],
 [
  "Por que cada registro precisa de identidade?",
  "Uma chave primária é um valor ou conjunto de valores que distingue cada registro na tabela.",
  "Se dois registros compartilham o mesmo nome, uma alteração baseada apenas nele pode atingir ambos. Um identificador único permite selecionar um só.",
  "Crie no papel as linhas 1 Ana e 2 Ana. Altere o nome apenas da segunda pelo identificador.",
  "O número 2 distingue o registro mesmo com nomes iguais.",
  "Tente adicionar 2 Bia na mesma coluna de chave primária.",
  "O número já identifica outra linha. O banco deve recusar o valor duplicado."
 ],
 [
  "Como transportar os mesmos dados em formatos diferentes?",
  "CSV organiza campos em sequência usando separadores. JSON representa objetos com chaves que nomeiam valores.",
  "No CSV, a posição da coluna define o significado quando há cabeçalho. Num objeto JSON, os nomes acompanham cada valor.",
  "Compare a linha Ana,15 sob nome,minutos com o objeto {\"nome\":\"Ana\",\"minutos\":15}.",
  "Ambos representam a mesma sessão quando você interpreta o primeiro usando o cabeçalho correto.",
  "Troque só o cabeçalho para minutos,nome.",
  "A linha passa a ser interpretada de forma errada. Em JSON, alterar a ordem dos pares sem trocar as chaves conserva a associação."
 ],
 [
  "O que uma consulta SQL seleciona?",
  "SQL é uma linguagem para conversar com um banco de dados organizado em tabelas. Uma consulta pede uma visão dos dados.",
  "SELECT indica as colunas desejadas. FROM indica a tabela de origem. Uma consulta simples de leitura não remove as outras colunas da tabela.",
  "Depois de preparar a tabela de treino com o bloco disponível, execute SELECT minutos FROM estudos.",
  "Aparecem apenas os minutos de cada registro.",
  "Execute SELECT id, tema FROM estudos.",
  "As outras colunas continuam disponíveis. A consulta anterior mudou o que foi mostrado, sem alterar a tabela."
 ],
 [
  "Como separar filtro de ordenação?",
  "WHERE decide quais linhas participam do resultado. ORDER BY define a ordem de exibição dessas linhas.",
  "Uma condição é avaliada para cada registro. A ordenação só reorganiza os registros que passaram pelo filtro.",
  "Na tabela de treino, execute SELECT * FROM estudos WHERE minutos >= 20 ORDER BY minutos ASC.",
  "Aparecem os registros de 20 e 30 minutos, nessa ordem.",
  "Mude ASC para DESC e só depois mude >= para >.",
  "A primeira alteração inverte a ordem. A segunda retira a linha de 20. São efeitos independentes."
 ],
 [
  "O que o banco faz ao agrupar?",
  "GROUP BY junta em um grupo as linhas com o mesmo valor no campo escolhido. A função de agregação calcula um resultado por grupo.",
  "Com duas sessões de Redes e uma de Python, há três registros, mas apenas dois temas. SUM soma minutos. COUNT(*) conta registros.",
  "Execute SELECT tema, COUNT(*) FROM estudos GROUP BY tema.",
  "Redes tem duas sessões e Python uma.",
  "Substitua COUNT(*) por SUM(minutos).",
  "Os dois temas somam 30. Igualdade de duração não significa igualdade de frequência."
 ],
 [
  "Como escolher uma medida para responder uma pergunta?",
  "Duração, frequência e média medem aspectos diferentes de uma mesma tabela.",
  "Ao dividir o total de cada grupo pela contagem dele você obtém duração média por sessão. AVG faz esse cálculo para os valores numéricos presentes.",
  "Na base de treino, execute SELECT tema, AVG(minutos) FROM estudos GROUP BY tema.",
  "Redes tem média de 15 e Python de 30.",
  "Compare os resultados com os totais dos temas.",
  "Ambos totalizam 30. Um tema concentrou o tempo numa sessão e o outro dividiu em duas. Escolha a medida conforme a pergunta."
 ],
 [
  "O que vale automatizar?",
  "Automatizar é fazer um sistema executar uma tarefa segundo condições definidas. Gatilho é o evento que inicia o trabalho.",
  "Se duas pessoas não conseguem explicar como decidir um caso, transformar a decisão em regra sem tratar a dúvida pode multiplicar erros.",
  "Em papel, distribua livro.pdf e foto.jpg por extensão. Reserve uma categoria para os casos incertos.",
  "Regras simples separam os dois exemplos. A categoria Revisar evita decidir sem informação suficiente.",
  "Acrescente um arquivo sem extensão e outro com extensão desconhecida.",
  "Os dois devem ir para revisão. Automatizar uma sugestão permite conferir o resultado antes de alterar os originais."
 ],
 [
  "Como o programa encontra o final de um nome?",
  "Um caminho identifica um item. A ferramenta Path do Python separa partes desse caminho sem precisar abrir o arquivo.",
  "A propriedade suffix pega a última extensão. lower cria uma versão em minúsculas para comparar grafias diferentes.",
  "Depois de from pathlib import Path, execute print(Path(\"foto.JpG\").suffix.lower()).",
  "O resultado é .jpg. O nome real não foi alterado.",
  "Troque por \"pasta.com.ponto/LEIA\".",
  "O resultado é vazio. Os pontos pertencem ao nome da pasta e não ao último componente."
 ],
 [
  "Como transformar uma extensão em destino?",
  "Em Python, um dicionário associa uma chave a um valor. A chave é o que você procura e o valor é o que recebe.",
  "get procura a chave exata. Se ela não existir, pode devolver uma alternativa definida por você.",
  "Execute destinos = {\".pdf\":\"Textos\"} e depois print(destinos.get(\".PDF\",\"Revisar\")).",
  "A chave maiúscula não é a mesma que a minúscula. O resultado é Revisar.",
  "Use print(destinos.get(\".PDF\".lower(),\"Revisar\")).",
  "Agora a comparação encontra .pdf. A transformação precisa ocorrer antes da busca."
 ],
 [
  "Como acompanhar o caminho de um arquivo no código?",
  "Um fluxo divide uma tarefa em pequenas operações. A saída de uma operação vira a entrada da seguinte.",
  "O laço escolhe o nome. Path separa a extensão. lower padroniza a grafia. get escolhe o destino. print apenas mostra o resultado.",
  "Execute o programa de treino. Logo depois de calcular ext, acrescente uma linha com a mesma indentação e print(ext).",
  "Você passa a ver o valor intermediário antes da escolha da pasta. Uma extensão vazia aparece como linha em branco.",
  "Retire apenas lower() e o ponto anterior a ele. Execute novamente.",
  "FOTO.JPG deixa de encontrar a chave minúscula. Agora é possível localizar a etapa que produz a diferença."
 ],
 [
  "Como encontrar um caso que quebra uma regra?",
  "Um caso limite é uma entrada próxima de uma fronteira ou fora do padrão mais frequente.",
  "A extensão é uma informação do nome. Um programa que lê só o nome não recebeu os bytes internos necessários para confirmar o formato.",
  "Compare foto.jpg e foto.jpg.pdf com a regra da última extensão.",
  "A segunda termina em .pdf. O programa classificará pelo último sufixo, mesmo que o restante do nome sugira outra coisa.",
  "Imagine dois arquivos chamados foto.jpg em pastas diferentes, com conteúdos distintos.",
  "A regra dará o mesmo resultado para ambos. Para identificar o conteúdo real seria necessária outra fonte de informação."
 ],
 [
  "O que uma macro deve repetir?",
  "Uma macro é uma sequência de ações gravadas. Uma referência identifica em qual célula agir.",
  "Uma referência absoluta mantém o endereço. Uma relativa guarda o deslocamento em relação à posição inicial. O tipo escolhido muda o efeito da repetição.",
  "Numa planilha vazia, grave uma ação de colocar negrito na célula atual usando referência relativa. Reproduza em B2.",
  "A ação acompanha a nova posição. Compare o destaque com o local original.",
  "Repita a experiência gravando em A1 com referência absoluta.",
  "A ação volta para A1. O modo absoluto é útil para um cabeçalho fixo, o relativo para aplicar a ação na seleção."
 ],
 [
  "Quando uma automação está pronta para uso?",
  "Uma simulação mostra decisões sem modificar os arquivos. Um teste compara cada decisão com uma expectativa definida antes de executar.",
  "Uma regra pode acertar os exemplos mais comuns e falhar em exceções. Conferir os casos separadamente revela o padrão de erro.",
  "Planeje seis nomes com .jpg, .PNG, .pdf, .mp3, .zip e sem extensão. Anote os destinos esperados antes de executar o programa de treino.",
  "Após incluir as chaves .png e .mp3 e normalizar a grafia, quatro nomes terão destinos conhecidos e dois ficarão para revisão.",
  "Acrescente dois nomes iguais vindos de locais diferentes. Imagine que ambos seriam enviados à mesma pasta.",
  "Existe risco de colisão. Uma versão que move arquivos deveria parar e pedir revisão antes de substituir um item. O programa deste módulo apenas imprime a prévia."
 ]
]
