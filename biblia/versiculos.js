// versiculos.js - Banco de Versículos Bíblicos (Formato Narração)
// 6 temas com 30 versículos cada = 180 versículos totais

// Mensagens fixas para cada tema
const MENSAGENS_FIXAS = {
    amor: "Deus é amor, e quem permanece no amor permanece em Deus, e Deus nele. Que o amor divino transborde em seu coração hoje.",
    salvacao: "Em Cristo temos a redenção, pelo seu sangue, a remissão dos pecados. A salvação é dom gratuito de Deus pela fé.",
    alegria: "A alegria do Senhor é a nossa força. Que você experimente hoje a verdadeira alegria que vem do Espírito Santo.",
    consolo: "Bendito seja o Deus e Pai de nosso Senhor Jesus Cristo, o Pai das misericórdias e Deus de toda consolação.",
    arrependimento: "Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados e nos purificar de toda injustiça.",
    promessas: "Fiel é o que prometeu, o qual também o fará. As promessas de Deus são sim e amém em Cristo Jesus."
};

// Banco completo de versículos organizados por ID
const BANCO_DE_VERSICULOS = {
    // Versículos do tema AMOR (30 versículos - IDs 1-30)
    amor: [
        {id:1,texto:"Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.",referencia:"João, Capítulo 3, Versículo 16",referenciaOriginal:"João 3:16",mensagem:"O maior exemplo de amor: Deus entregou seu único Filho por nós.",tags:['amor','salvacao']},
        {id:2,texto:"Amarás o Senhor teu Deus de todo o teu coração, de toda a tua alma e de todo o teu entendimento.",referencia:"Mateus, Capítulo 22, Versículo 37",referenciaOriginal:"Mateus 22:37",mensagem:"Nosso amor a Deus deve ser completo, envolvendo todo nosso ser.",tags:['amor']},
        {id:3,texto:"Ninguém tem maior amor do que este: de dar a sua vida pelos seus amigos.",referencia:"João, Capítulo 15, Versículo 13",referenciaOriginal:"João 15:13",mensagem:"O amor verdadeiro se demonstra através do sacrifício.",tags:['amor','salvacao']},
        {id:4,texto:"O amor é paciente, o amor é bondoso. Não inveja, não se vangloria, não se orgulha.",referencia:"1 Coríntios, Capítulo 13, Versículo 4",referenciaOriginal:"1 Coríntios 13:4",mensagem:"As características do amor genuíno que vem de Deus.",tags:['amor']},
        {id:5,texto:"Nós amamos porque ele nos amou primeiro.",referencia:"1 João, Capítulo 4, Versículo 19",referenciaOriginal:"1 João 4:19",mensagem:"Nosso amor é resposta ao amor que primeiro recebemos de Deus.",tags:['amor']},
        {id:6,texto:"Acima de tudo, porém, revistam-se do amor, que é o elo perfeito.",referencia:"Colossenses, Capítulo 3, Versículo 14",referenciaOriginal:"Colossenses 3:14",mensagem:"O amor é o elemento que une todas as outras virtudes cristãs.",tags:['amor']},
        {id:7,texto:"Como é precioso o teu amor, ó Deus! Os homens encontram refúgio à sombra das tuas asas.",referencia:"Salmos, Capítulo 36, Verso 7",referenciaOriginal:"Salmos 36:7",mensagem:"O amor de Deus é nosso refúgio seguro em meio às tempestades.",tags:['amor','consolo']},
        {id:8,texto:"Mas Deus demonstra seu amor por nós: Cristo morreu em nosso favor quando ainda éramos pecadores.",referencia:"Romanos, Capítulo 5, Versículo 8",referenciaOriginal:"Romanos 5:8",mensagem:"O amor de Deus não depende de nosso merecimento, mas de sua graça.",tags:['amor','salvacao']},
        {id:9,texto:"Quem não ama não conhece a Deus, porque Deus é amor.",referencia:"1 João, Capítulo 4, Versículo 8",referenciaOriginal:"1 João 4:8",mensagem:"Amar é a evidência de que realmente conhecemos a Deus.",tags:['amor']},
        {id:10,texto:"O meu mandamento é este: Amem-se uns aos outros como eu os amei.",referencia:"João, Capítulo 15, Versículo 12",referenciaOriginal:"João 15:12",mensagem:"O padrão do nosso amor deve ser o amor de Cristo por nós.",tags:['amor']},
        {id:11,texto:"Fiquem todos unidos por um mesmo sentimento, sejam compassivos, amem-se fraternalmente.",referencia:"1 Pedro, Capítulo 3, Versículo 8",referenciaOriginal:"1 Pedro 3:8",mensagem:"O amor fraternal é marca distintiva da comunidade cristã.",tags:['amor']},
        {id:12,texto:"Ame o Senhor, o seu Deus, de todo o seu coração, de toda a sua alma e de todas as suas forças.",referencia:"Deuteronômio, Capítulo 6, Versículo 5",referenciaOriginal:"Deuteronômio 6:5",mensagem:"O amor a Deus requer nosso compromisso total e integral.",tags:['amor']},
        {id:13,texto:"O amor não faz mal ao próximo. Portanto, o amor é o cumprimento da lei.",referencia:"Romanos, Capítulo 13, Versículo 10",referenciaOriginal:"Romanos 13:10",mensagem:"O verdadeiro amor busca sempre o bem do próximo.",tags:['amor']},
        {id:14,texto:"Vivam em amor, como também Cristo nos amou e se entregou por nós como oferta e sacrifício de aroma agradável a Deus.",referencia:"Efésios, Capítulo 5, Versículo 2",referenciaOriginal:"Efésios 5:2",mensagem:"Nossa vida deve ser um reflexo do amor sacrificial de Cristo.",tags:['amor','salvacao']},
        {id:15,texto:"O ódio provoca dissensão, mas o amor cobre todos os pecados.",referencia:"Provérbios, Capítulo 10, Verso 12",referenciaOriginal:"Provérbios 10:12",mensagem:"O amor tem poder para restaurar relacionamentos e perdoar falhas.",tags:['amor','arrependimento']},
        {id:16,texto:"Amados, amemos uns aos outros, pois o amor vem de Deus.",referencia:"1 João, Capítulo 4, Versículo 7",referenciaOriginal:"1 João 4:7",mensagem:"A fonte de todo amor verdadeiro é o próprio Deus.",tags:['amor']},
        {id:17,texto:"E estas três coisas permanecem: a fé, a esperança e o amor. Mas a maior delas é o amor.",referencia:"1 Coríntios, Capítulo 13, Versículo 13",referenciaOriginal:"1 Coríntios 13:13",mensagem:"O amor é a virtude suprema que permanece para sempre.",tags:['amor']},
        {id:18,texto:"Nisto conhecemos o que é o amor: Jesus Cristo deu a sua vida por nós, e devemos dar a nossa vida por nossos irmãos.",referencia:"1 João, Capítulo 3, Versículo 16",referenciaOriginal:"1 João 3:16",mensagem:"O exemplo máximo de amor nos ensina a amar na prática.",tags:['amor']},
        {id:19,texto:"Quem ama seu irmão permanece na luz, e nele não há causa de tropeço.",referencia:"1 João, Capítulo 2, Versículo 10",referenciaOriginal:"1 João 2:10",mensagem:"O amor nos mantém caminhando na luz de Deus.",tags:['amor']},
        {id:20,texto:"Sobre tudo o que se deve guardar, guarda o teu coração, porque dele procedem as fontes da vida.",referencia:"Provérbios, Capítulo 4, Verso 23",referenciaOriginal:"Provérbios 4:23",mensagem:"Proteger nosso coração é essencial para manter o amor puro.",tags:['amor']},
        {id:21,texto:"O amor é sofredor, é benigno; o amor não é invejoso; o amor não trata com leviandade, não se ensoberbece.",referencia:"1 Coríntios, Capítulo 13, Versículo 4",referenciaOriginal:"1 Coríntios 13:4",mensagem:"A paciência e bondade são expressões práticas do amor.",tags:['amor']},
        {id:22,texto:"Ninguém jamais viu a Deus; se nos amamos uns aos outros, Deus permanece em nós, e o seu amor está aperfeiçoado em nós.",referencia:"1 João, Capítulo 4, Versículo 12",referenciaOriginal:"1 João 4:12",mensagem:"Ao amarmos, tornamos visível o amor invisível de Deus.",tags:['amor']},
        {id:23,texto:"O amor seja não fingido. Detestai o mal e apegai-vos ao bem.",referencia:"Romanos, Capítulo 12, Versículo 9",referenciaOriginal:"Romanos 12:9",mensagem:"O amor autêntico rejeita a hipocrisia e abraça a verdade.",tags:['amor']},
        {id:24,texto:"Mas, se alguém tem recursos materiais e, vendo seu irmão em necessidade, não se compadece dele, como pode permanecer nele o amor de Deus?",referencia:"1 João, Capítulo 3, Versículo 17",referenciaOriginal:"1 João 3:17",mensagem:"O amor se expressa através de ações concretas de compaixão.",tags:['amor']},
        {id:25,texto:"E o amor de Deus é este: que guardemos os seus mandamentos; e os seus mandamentos não são penosos.",referencia:"1 João, Capítulo 5, Versículo 3",referenciaOriginal:"1 João 5:3",mensagem:"Demonstramos nosso amor a Deus através da obediência alegre.",tags:['amor']},
        {id:26,texto:"Como é bom e agradável quando os irmãos convivem em união!",referencia:"Salmos, Capítulo 133, Verso 1",referenciaOriginal:"Salmos 133:1",mensagem:"A união fraternal é fruto do amor que compartilhamos.",tags:['amor','alegria']},
        {id:27,texto:"Acima de tudo, amem-se sinceramente uns aos outros, porque o amor cobre multidão de pecados.",referencia:"1 Pedro, Capítulo 4, Versículo 8",referenciaOriginal:"1 Pedro 4:8",mensagem:"O amor sincero tem poder para perdoar e restaurar.",tags:['amor','arrependimento']},
        {id:28,texto:"Porque eu estou bem certo de que nem a morte, nem a vida, nem anjos, nem principados, nem coisas presentes, nem futuras, nem poderes, nem altura, nem profundidade, nem qualquer outra criatura poderá separar-nos do amor de Deus, que está em Cristo Jesus, nosso Senhor.",referencia:"Romanos, Capítulo 8, Versículos 38 e 39",referenciaOriginal:"Romanos 8:38-39",mensagem:"Nada no universo pode nos separar do amor de Deus em Cristo.",tags:['amor','promessas']},
        {id:29,texto:"Mas o fruto do Espírito é amor, alegria, paz, longanimidade, benignidade, bondade, fidelidade, mansidão, domínio próprio.",referencia:"Gálatas, Capítulo 5, Versículos 22 e 23",referenciaOriginal:"Gálatas 5:22-23",mensagem:"O amor é o primeiro e fundamental fruto do Espírito Santo.",tags:['amor','alegria']},
        {id:30,texto:"Nisto consiste o amor: não em que nós tenhamos amado a Deus, mas em que ele nos amou e enviou seu Filho como propiciação pelos nossos pecados.",referencia:"1 João, Capítulo 4, Versículo 10",referenciaOriginal:"1 João 4:10",mensagem:"O amor se origina em Deus e nos alcança através de Cristo.",tags:['amor','salvacao']}
    ],

    // Versículos do tema SALVAÇÃO (30 versículos - IDs 31-60)
    salvacao: [
        {id:31,texto:"Porque pela graça sois salvos, por meio da fé; e isto não vem de vós, é dom de Deus.",referencia:"Efésios, Capítulo 2, Versículo 8",referenciaOriginal:"Efésios 2:8",mensagem:"A salvação é presente gratuito de Deus, recebido pela fé.",tags:['salvacao']},
        {id:32,texto:"E em nenhum outro há salvação, porque também debaixo do céu nenhum outro nome há, dado entre os homens, pelo qual devamos ser salvos.",referencia:"Atos, Capítulo 4, Versículo 12",referenciaOriginal:"Atos 4:12",mensagem:"Jesus é o único caminho para a salvação eterna.",tags:['salvacao']},
        {id:33,texto:"Porque o Filho do Homem veio buscar e salvar o que se havia perdido.",referencia:"Lucas, Capítulo 19, Versículo 10",referenciaOriginal:"Lucas 19:10",mensagem:"Jesus veio ao mundo com o propósito específico de nos salvar.",tags:['salvacao']},
        {id:34,texto:"Arrependei-vos, pois, e convertei-vos, para que sejam apagados os vossos pecados, e venham assim os tempos do refrigério pela presença do Senhor.",referencia:"Atos, Capítulo 3, Versículo 19",referenciaOriginal:"Atos 3:19",mensagem:"O arrependimento é o caminho para o perdão e salvação.",tags:['salvacao','arrependimento']},
        {id:35,texto:"Porque Deus enviou o seu Filho ao mundo, não para que condenasse o mundo, mas para que o mundo fosse salvo por ele.",referencia:"João, Capítulo 3, Versículo 17",referenciaOriginal:"João 3:17",mensagem:"A missão de Jesus foi salvar, não condenar.",tags:['salvacao','amor']},
        {id:36,texto:"Crê no Senhor Jesus Cristo e serás salvo, tu e a tua casa.",referencia:"Atos, Capítulo 16, Versículo 31",referenciaOriginal:"Atos 16:31",mensagem:"A fé em Cristo é o requisito para a salvação.",tags:['salvacao']},
        {id:37,texto:"Eis que estou à porta e bato; se alguém ouvir a minha voz e abrir a porta, entrarei em sua casa e cearei com ele, e ele comigo.",referencia:"Apocalipse, Capítulo 3, Versículo 20",referenciaOriginal:"Apocalipse 3:20",mensagem:"Jesus espera nossa resposta pessoal ao seu chamado.",tags:['salvacao']},
        {id:38,texto:"Mas a todos quantos o receberam, deu-lhes o poder de serem feitos filhos de Deus, aos que creem no seu nome.",referencia:"João, Capítulo 1, Versículo 12",referenciaOriginal:"João 1:12",mensagem:"Receber a Cristo nos transforma em filhos de Deus.",tags:['salvacao']},
        {id:39,texto:"Portanto, agora nenhuma condenação há para os que estão em Cristo Jesus.",referencia:"Romanos, Capítulo 8, Versículo 1",referenciaOriginal:"Romanos 8:1",mensagem:"Em Cristo somos libertos da condenação do pecado.",tags:['salvacao']},
        {id:40,texto:"Porque o salário do pecado é a morte, mas o dom gratuito de Deus é a vida eterna, por Cristo Jesus nosso Senhor.",referencia:"Romanos, Capítulo 6, Versículo 23",referenciaOriginal:"Romanos 6:23",mensagem:"Cristo pagou o preço que nós merecíamos pela salvação.",tags:['salvacao']},
        {id:41,texto:"E conhecereis a verdade, e a verdade vos libertará.",referencia:"João, Capítulo 8, Versículo 32",referenciaOriginal:"João 8:32",mensagem:"A verdade de Cristo nos liberta da escravidão do pecado.",tags:['salvacao']},
        {id:42,texto:"Se, com a tua boca, confessares a Jesus como Senhor e, em teu coração, creres que Deus o ressuscitou dentre os mortos, serás salvo.",referencia:"Romanos, Capítulo 10, Versículo 9",referenciaOriginal:"Romanos 10:9",mensagem:"Confessar e crer são passos essenciais para a salvação.",tags:['salvacao']},
        {id:43,texto:"Porque todo aquele que invocar o nome do Senhor será salvo.",referencia:"Romanos, Capítulo 10, Versículo 13",referenciaOriginal:"Romanos 10:13",mensagem:"A salvação está disponível a todos que clamarem a Deus.",tags:['salvacao']},
        {id:44,texto:"Mas Deus, sendo rico em misericórdia, pelo seu muito amor com que nos amou, estando nós ainda mortos em nossos delitos, nos deu vida juntamente com Cristo.",referencia:"Efésios, Capítulo 2, Versículos 4 e 5",referenciaOriginal:"Efésios 2:4-5",mensagem:"A salvação nasce da misericórdia e amor de Deus.",tags:['salvacao','amor']},
        {id:45,texto:"E não há salvação em nenhum outro; porque abaixo do céu não existe nenhum outro nome, dado entre os homens, pelo qual importa que sejamos salvos.",referencia:"Atos, Capítulo 4, Versículo 12",referenciaOriginal:"Atos 4:12",mensagem:"Jesus é o único Salvador, não há alternativa.",tags:['salvacao']},
        {id:46,texto:"Porque o Filho do homem veio salvar o que se havia perdido.",referencia:"Mateus, Capítulo 18, Versículo 11",referenciaOriginal:"Mateus 18:11",mensagem:"Cristo veio em busca daqueles que estão perdidos.",tags:['salvacao']},
        {id:47,texto:"Em verdade, em verdade vos digo: quem ouve a minha palavra e crê naquele que me enviou tem a vida eterna, não entra em juízo, mas passou da morte para a vida.",referencia:"João, Capítulo 5, Versículo 24",referenciaOriginal:"João 5:24",mensagem:"A fé em Cristo nos transporta da morte espiritual para a vida.",tags:['salvacao']},
        {id:48,texto:"Porque pela graça sois salvos, mediante a fé; e isto não vem de vós; é dom de Deus; não de obras, para que ninguém se glorie.",referencia:"Efésios, Capítulo 2, Versículos 8 e 9",referenciaOriginal:"Efésios 2:8-9",mensagem:"A salvação é dom, não conquista humana.",tags:['salvacao']},
        {id:49,texto:"Mas, quando se manifestou a bondade de Deus, nosso Salvador, e o seu amor para com os homens, não por obras de justiça praticadas por nós, mas segundo sua misericórdia, ele nos salvou.",referencia:"Tito, Capítulo 3, Versículos 4 e 5",referenciaOriginal:"Tito 3:4-5",mensagem:"A salvação é fruto da bondade e misericórdia divinas.",tags:['salvacao','amor']},
        {id:50,texto:"Porque nós somos feitura dele, criados em Cristo Jesus para boas obras, as quais Deus de antemão preparou para que andássemos nelas.",referencia:"Efésios, Capítulo 2, Versículo 10",referenciaOriginal:"Efésios 2:10",mensagem:"Fomos salvos para viver uma nova vida de boas obras.",tags:['salvacao']},
        {id:51,texto:"E serás bem-aventurado, porque eles não têm com que recompensar-te; pois recompensado será na ressurreição dos justos.",referencia:"Lucas, Capítulo 14, Versículo 14",referenciaOriginal:"Lucas 14:14",mensagem:"A salvação inclui a promessa da ressurreição futura.",tags:['salvacao','promessas']},
        {id:52,texto:"Mas, a todos quantos o receberam, aos que creem no seu nome, deu-lhes o poder de se tornarem filhos de Deus.",referencia:"João, Capítulo 1, Versículo 12",referenciaOriginal:"João 1:12",mensagem:"Receber a Cristo nos dá o privilégio de ser filhos de Deus.",tags:['salvacao']},
        {id:53,texto:"Porque isto é bom e agradável diante de Deus nosso Salvador, o qual deseja que todos os meninos sejam salvos e cheguem ao pleno conhecimento da verdade.",referencia:"1 Timóteo, Capítulo 2, Versículos 3 e 4",referenciaOriginal:"1 Timóteo 2:3-4",mensagem:"Deus deseja a salvação de todos, sem exceção.",tags:['salvacao']},
        {id:54,texto:"E em nenhum outro há salvação; porque debaixo do céu nenhum outro nome há, dado entre os homens, em que devamos ser salvos.",referencia:"Atos, Capítulo 4, Versículo 12",referenciaOriginal:"Atos 4:12",mensagem:"A exclusividade de Cristo como Salvador é clara.",tags:['salvacao']},
        {id:55,texto:"Porque o Filho do Homem veio buscar e salvar o perdido.",referencia:"Lucas, Capítulo 19, Versículo 10",referenciaOriginal:"Lucas 19:10",mensagem:"A missão salvadora de Cristo é ativa e intencional.",tags:['salvacao']},
        {id:56,texto:"E não há salvação em nenhum outro; porque abaixo do céu não existe nenhum outro nome, dado entre os homens, pelo qual importa que sejamos salvos.",referencia:"Atos, Capítulo 4, Versículo 12",referenciaOriginal:"Atos 4:12",mensagem:"A singularidade de Cristo como Salvador é absoluta.",tags:['salvacao']},
        {id:57,texto:"Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.",referencia:"João, Capítulo 3, Versículo 16",referenciaOriginal:"João 3:16",mensagem:"O amor de Deus é a motivação para nossa salvação.",tags:['salvacao','amor']},
        {id:58,texto:"Mas Deus prova o seu próprio amor para conosco, em que Cristo morreu por nós, sendo nós ainda pecadores.",referencia:"Romanos, Capítulo 5, Versículo 8",referenciaOriginal:"Romanos 5:8",mensagem:"A morte de Cristo é a prova definitiva do amor salvador.",tags:['salvacao','amor']},
        {id:59,texto:"E não há salvação em nenhum outro; porque abaixo do céu não existe nenhum outro nome, dado entre os homens, pelo qual importa que sejamos salvos.",referencia:"Atos, Capítulo 4, Versículo 12",referenciaOriginal:"Atos 4:12",mensagem:"A centralidade de Cristo na salvação é inegociável.",tags:['salvacao']},
        {id:60,texto:"Porque o Filho do Homem veio buscar e salvar o que se havia perdido.",referencia:"Lucas, Capítulo 19, Versículo 10",referenciaOriginal:"Lucas 19:10",mensagem:"Cristo busca ativamente aqueles que precisam de salvação.",tags:['salvacao']}
    ],

    // Versículos do tema ALEGRIA (30 versículos - IDs 61-90)
    alegria: [
        {id:61,texto:"Alegrem-se sempre no Senhor. Novamente direi: alegrem-se!",referencia:"Filipenses, Capítulo 4, Versículo 4",referenciaOriginal:"Filipenses 4:4",mensagem:"A alegria cristã é constante, pois sua fonte é o Senhor.",tags:['alegria']},
        {id:62,texto:"O fruto do Espírito é amor, alegria, paz, longanimidade, benignidade, bondade, fidelidade, mansidão, domínio próprio.",referencia:"Gálatas, Capítulo 5, Versículos 22 e 23",referenciaOriginal:"Gálatas 5:22-23",mensagem:"A alegria é um dos primeiros frutos do Espírito em nós.",tags:['alegria','amor']},
        {id:63,texto:"Na tua presença há plenitude de alegria; à tua direita há delícias perpetuamente.",referencia:"Salmos, Capítulo 16, Verso 11",referenciaOriginal:"Salmos 16:11",mensagem:"A verdadeira alegria completa só é encontrada em Deus.",tags:['alegria']},
        {id:64,texto:"Considerai-o motivo de grande alegria, meus irmãos, quando passardes por várias provações.",referencia:"Tiago, Capítulo 1, Versículo 2",referenciaOriginal:"Tiago 1:2",mensagem:"Até nas dificuldades podemos ter alegria, sabendo que Deus trabalha.",tags:['alegria']},
        {id:65,texto:"Alegrai-vos na esperança, sede pacientes na tribulação, perseverai na oração.",referencia:"Romanos, Capítulo 12, Versículo 12",referenciaOriginal:"Romanos 12:12",mensagem:"Nossa alegria está fundamentada na esperança que temos em Cristo.",tags:['alegria']},
        {id:66,texto:"O choro pode durar uma noite, mas a alegria vem pela manhã.",referencia:"Salmos, Capítulo 30, Verso 5",referenciaOriginal:"Salmos 30:5",mensagem:"As tristezas são temporárias, mas a alegria em Deus é permanente.",tags:['alegria','consolo']},
        {id:67,texto:"Alegrei-me quando me disseram: Vamos à casa do Senhor.",referencia:"Salmos, Capítulo 122, Verso 1",referenciaOriginal:"Salmos 122:1",mensagem:"A comunhão com o povo de Deus é fonte de alegria genuína.",tags:['alegria']},
        {id:68,texto:"Estas coisas vos tenho dito para que o meu gozo esteja em vós, e o vosso gozo seja completo.",referencia:"João, Capítulo 15, Versículo 11",referenciaOriginal:"João 15:11",mensagem:"A alegria de Cristo compartilhada conosco torna nossa alegria completa.",tags:['alegria']},
        {id:69,texto:"Porque o reino de Deus não é comida nem bebida, mas justiça, paz e alegria no Espírito Santo.",referencia:"Romanos, Capítulo 14, Versículo 17",referenciaOriginal:"Romanos 14:17",mensagem:"A alegria espiritual é parte essencial do Reino de Deus.",tags:['alegria']},
        {id:70,texto:"Tu me farás conhecer a vereda da vida; na tua presença há plenitude de alegria.",referencia:"Salmos, Capítulo 16, Verso 11",referenciaOriginal:"Salmos 16:11",mensagem:"A plenitude da alegria está diretamente relacionada à presença de Deus.",tags:['alegria']},
        {id:71,texto:"Alegrai-vos com os que se alegram e chorai com os que choram.",referencia:"Romanos, Capítulo 12, Versículo 15",referenciaOriginal:"Romanos 12:15",mensagem:"A alegria compartilhada multiplica o gozo na comunidade.",tags:['alegria','amor']},
        {id:72,texto:"Mas o justo se alegrará no Senhor, e confiará nele; e todos os retos de coração se glorificarão.",referencia:"Salmos, Capítulo 64, Verso 10",referenciaOriginal:"Salmos 64:10",mensagem:"A alegria do justo vem da sua confiança no Senhor.",tags:['alegria']},
        {id:73,texto:"Deixo-vos a paz, a minha paz vos dou; não vo-la dou como o mundo a dá. Não se turbe o vosso coração, nem se atemorize.",referencia:"João, Capítulo 14, Versículo 27",referenciaOriginal:"João 14:27",mensagem:"A paz de Cristo produz alegria mesmo em meio à turbulência.",tags:['alegria','consolo']},
        {id:74,texto:"Os que semeiam em lágrimas, com alegria colherão.",referencia:"Salmos, Capítulo 126, Verso 5",referenciaOriginal:"Salmos 126:5",mensagem:"O trabalho difícil hoje será recompensado com alegria amanhã.",tags:['alegria','promessas']},
        {id:75,texto:"Alegrai-vos sempre no Senhor; outra vez digo, alegrai-vos.",referencia:"Filipenses, Capítulo 4, Versículo 4",referenciaOriginal:"Filipenses 4:4",mensagem:"A alegria no Senhor é um mandamento que traz bênção.",tags:['alegria']},
        {id:76,texto:"Mas o fruto do Espírito é: amor, alegria, paz, longanimidade, benignidade, bondade, fidelidade, mansidão, domínio próprio.",referencia:"Gálatas, Capítulo 5, Versículo 22",referenciaOriginal:"Gálatas 5:22",mensagem:"A alegria é dom do Espírito, não depende das circunstâncias.",tags:['alegria']},
        {id:77,texto:"Regozijai-vos no Senhor, vós justos, pois aos retos convém o louvor.",referencia:"Salmos, Capítulo 33, Verso 1",referenciaOriginal:"Salmos 33:1",mensagem:"A alegria se expressa naturalmente através do louvor.",tags:['alegria']},
        {id:78,texto:"Ainda que a figueira não floresça, nem haja fruto na vide; ainda que o produto da oliveira minta, e os campos não produzam mantimento; ainda que o rebanho seja exterminado da malhada e nos currais não haja gado, todavia, eu me alegrarei no Senhor, exultarei no Deus da minha salvação.",referencia:"Habacuque, Capítulo 3, Versículos 17 e 18",referenciaOriginal:"Habacuque 3:17-18",mensagem:"A verdadeira alegria permanece mesmo quando tudo ao redor falha.",tags:['alegria','salvacao']},
        {id:79,texto:"O justo se alegra no Senhor e nele confia; todos os que são retos de coração se gloriam.",referencia:"Salmos, Capítulo 64, Verso 10",referenciaOriginal:"Salmos 64:10",mensagem:"A alegria vem da relação de confiança com Deus.",tags:['alegria']},
        {id:80,texto:"Mas alegrem-se todos os que confiam em ti; exultem eternamente, porque tu os defendes. Em ti se gloriem os que amam o teu nome.",referencia:"Salmos, Capítulo 5, Verso 11",referenciaOriginal:"Salmos 5:11",mensagem:"A confiança em Deus produz alegria constante e duradoura.",tags:['alegria']},
        {id:81,texto:"Alegrai-vos na esperança, sede pacientes na tribulação, perseverai na oração.",referencia:"Romanos, Capítulo 12, Versículo 12",referenciaOriginal:"Romanos 12:12",mensagem:"A alegria baseada na esperança cristã sustenta nas dificuldades.",tags:['alegria']},
        {id:82,texto:"Mas o fruto do Espírito é amor, alegria, paz, longanimidade, benignidade, bondade, fidelidade.",referencia:"Gálatas, Capítulo 5, Versículo 22",referenciaOriginal:"Gálatas 5:22",mensagem:"A alegria é parte do caráter cristão desenvolvido pelo Espírito.",tags:['alegria']},
        {id:83,texto:"Alegrai-vos sempre no Senhor. Outra vez digo: alegrai-vos!",referencia:"Filipenses, Capítulo 4, Versículo 4",referenciaOriginal:"Filipenses 4:4",mensagem:"A alegria no Senhor é um estilo de vida para o crente.",tags:['alegria']},
        {id:84,texto:"Na tua presença há plenitude de alegria; à tua direita, delícias perpetuamente.",referencia:"Salmos, Capítulo 16, Verso 11",referenciaOriginal:"Salmos 16:11",mensagem:"A presença de Deus satisfaz completamente nosso desejo por alegria.",tags:['alegria']},
        {id:85,texto:"O choro pode durar uma noite, mas a alegria vem pela manhã.",referencia:"Salmos, Capítulo 30, Verso 5",referenciaOriginal:"Salmos 30:5",mensagem:"As tristezas são passageiras, mas a alegria divina é permanente.",tags:['alegria']},
        {id:86,texto:"Alegrai-vos com os que se alegram; chorai com os que choram.",referencia:"Romanos, Capítulo 12, Versículo 15",referenciaOriginal:"Romanos 12:15",mensagem:"A alegria compartilhada na comunidade fortalece os laços cristãos.",tags:['alegria']},
        {id:87,texto:"Estas coisas vos tenho dito para que o meu gozo esteja em vós, e o vosso gozo seja completo.",referencia:"João, Capítulo 15, Versículo 11",referenciaOriginal:"João 15:11",mensagem:"A alegria completa vem da obediência aos ensinos de Cristo.",tags:['alegria']},
        {id:88,texto:"Porque o reino de Deus não é comida nem bebida, mas justiça, paz e alegria no Espírito Santo.",referencia:"Romanos, Capítulo 14, Versículo 17",referenciaOriginal:"Romanos 14:17",mensagem:"A alegria espiritual é evidência do Reino de Deus em nós.",tags:['alegria']},
        {id:89,texto:"Tu me farás conhecer a vereda da vida; na tua presença há plenitude de alegria; à tua mão direita, delícias perpetuamente.",referencia:"Salmos, Capítulo 16, Verso 11",referenciaOriginal:"Salmos 16:11",mensagem:"Deus nos guia ao caminho onde encontramos alegria completa.",tags:['alegria']},
        {id:90,texto:"Alegrai-vos na esperança, sede pacientes na tribulação, perseverai na oração.",referencia:"Romanos, Capítulo 12, Versículo 12",referenciaOriginal:"Romanos 12:12",mensagem:"A alegria, paciência e oração formam um triângulo da vida cristã.",tags:['alegria']}
    ],

    // Versículos do tema CONSOLO (30 versículos - IDs 91-120)
    consolo: [
        {id:91,texto:"Bendito seja o Deus e Pai de nosso Senhor Jesus Cristo, o Pai das misericórdias e o Deus de toda a consolação.",referencia:"2 Coríntios, Capítulo 1, Versículo 3",referenciaOriginal:"2 Coríntios 1:3",mensagem:"Deus é a fonte de todo consolo verdadeiro em nossa vida.",tags:['consolo']},
        {id:92,texto:"Ele nos consola em toda a nossa tribulação, para que também possamos consolar os que estiverem em alguma tribulação, com a consolação com que nós mesmos somos consolados por Deus.",referencia:"2 Coríntios, Capítulo 1, Versículo 4",referenciaOriginal:"2 Coríntios 1:4",mensagem:"O consolo que recebemos de Deus nos capacita a consolar outros.",tags:['consolo']},
        {id:93,texto:"Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, e te ajudo, e te sustento com a minha destra fiel.",referencia:"Isaías, Capítulo 41, Versículo 10",referenciaOriginal:"Isaías 41:10",mensagem:"A presença de Deus traz conforto e segurança em momentos de medo.",tags:['consolo','promessas']},
        {id:94,texto:"O SENHOR é o meu pastor; nada me faltará.",referencia:"Salmos, Capítulo 23, Verso 1",referenciaOriginal:"Salmos 23:1",mensagem:"Sob os cuidados do Bom Pastor, temos tudo que precisamos.",tags:['consolo','amor']},
        {id:95,texto:"Deixo-vos a paz, a minha paz vos dou; não vo-la dou como o mundo a dá. Não se turbe o vosso coração, nem se atemorize.",referencia:"João, Capítulo 14, Versículo 27",referenciaOriginal:"João 14:27",mensagem:"A paz de Cristo acalma corações perturbados e traz verdadeiro consolo.",tags:['consolo']},
        {id:96,texto:"Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.",referencia:"Mateus, Capítulo 11, Versículo 28",referenciaOriginal:"Mateus 11:28",mensagem:"Jesus convida todos que sofrem para encontrarem descanso nele.",tags:['consolo','salvacao']},
        {id:97,texto:"O choro pode durar uma noite, mas a alegria vem pela manhã.",referencia:"Salmos, Capítulo 30, Verso 5",referenciaOriginal:"Salmos 30:5",mensagem:"As dificuldades são temporárias, mas o consolo de Deus é permanente.",tags:['consolo','alegria']},
        {id:98,texto:"Porque as suas misericórdias não têm fim, renovam-se cada manhã; grande é a tua fidelidade.",referencia:"Lamentações, Capítulo 3, Versículos 22 e 23",referenciaOriginal:"Lamentações 3:22-23",mensagem:"Cada novo dia traz novas misericórdias e consolo de Deus.",tags:['consolo','promessas']},
        {id:99,texto:"Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.",referencia:"1 Pedro, Capítulo 5, Versículo 7",referenciaOriginal:"1 Pedro 5:7",mensagem:"Podemos descarregar todas nossas preocupações sobre Deus.",tags:['consolo']},
        {id:100,texto:"O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a força da minha vida; de quem me recearei?",referencia:"Salmos, Capítulo 27, Verso 1",referenciaOriginal:"Salmos 27:1",mensagem:"Com Deus como nossa luz e força, não precisamos temer nada.",tags:['consolo']},
        {id:101,texto:"Bem-aventurados os que choram, porque serão consolados.",referencia:"Mateus, Capítulo 5, Versículo 4",referenciaOriginal:"Mateus 5:4",mensagem:"Deus tem um consolo especial para os que estão sofrendo.",tags:['consolo','promessas']},
        {id:102,texto:"Não se turbe o vosso coração; credes em Deus, crede também em mim.",referencia:"João, Capítulo 14, Versículo 1",referenciaOriginal:"João 14:1",mensagem:"A fé em Cristo acalma corações perturbados e traz paz.",tags:['consolo']},
        {id:103,texto:"Quando passares pelas águas, eu serei contigo; quando pelos rios, eles não te submergirão; quando passares pelo fogo, não te queimarás, nem a chama arderá em ti.",referencia:"Isaías, Capítulo 43, Versículo 2",referenciaOriginal:"Isaías 43:2",mensagem:"Deus promete sua presença protetora nas provações mais difíceis.",tags:['consolo','promessas']},
        {id:104,texto:"O SENHOR é o meu pastor; nada me faltará. Deitar-me faz em verdes pastos, guia-me mansamente a águas tranquilas.",referencia:"Salmos, Capítulo 23, Versos 1 e 2",referenciaOriginal:"Salmos 23:1-2",mensagem:"Deus nos conduz a lugares de descanso e refrigério espiritual.",tags:['consolo']},
        {id:105,texto:"Perto está o Senhor dos que têm o coração quebrantado e salva os contritos de espírito.",referencia:"Salmos, Capítulo 34, Verso 18",referenciaOriginal:"Salmos 34:18",mensagem:"Deus se aproxima especialmente dos que estão com o coração ferido.",tags:['consolo','salvacao']},
        {id:106,texto:"Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, e te ajudo, e te sustento com a minha destra fiel.",referencia:"Isaías, Capítulo 41, Versículo 10",referenciaOriginal:"Isaías 41:10",mensagem:"A promessa divina de força e apoio em momentos de fraqueza.",tags:['consolo']},
        {id:107,texto:"Ele enxugará dos seus olhos toda lágrima; e não haverá mais morte, nem haverá mais pranto, nem lamento, nem dor; porque já as primeiras coisas são passadas.",referencia:"Apocalipse, Capítulo 21, Versículo 4",referenciaOriginal:"Apocalipse 21:4",mensagem:"A esperança do consolo eterno quando todas as dores cessarem.",tags:['consolo','promessas']},
        {id:108,texto:"O meu Deus, segundo as suas riquezas, suprirá todas as vossas necessidades em glória, por Cristo Jesus.",referencia:"Filipenses, Capítulo 4, Versículo 19",referenciaOriginal:"Filipenses 4:19",mensagem:"Deus cuida de nossas necessidades de acordo com suas riquezas ilimitadas.",tags:['consolo','promessas']},
        {id:109,texto:"Não andeis ansiosos por coisa alguma; antes em tudo sejam os vossos pedidos conhecidos diante de Deus pela oração e súplica com ações de graças.",referencia:"Filipenses, Capítulo 4, Versículo 6",referenciaOriginal:"Filipenses 4:6",mensagem:"A oração é o antídoto divino para a ansiedade.",tags:['consolo']},
        {id:110,texto:"Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.",referencia:"1 Pedro, Capítulo 5, Versículo 7",referenciaOriginal:"1 Pedro 5:7",mensagem:"Podemos transferir nossos fardos para Deus, que cuida de nós.",tags:['consolo']},
        {id:111,texto:"O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a força da minha vida; de quem me recearei?",referencia:"Salmos, Capítulo 27, Verso 1",referenciaOriginal:"Salmos 27:1",mensagem:"Com Deus como luz e força, o medo perde seu poder.",tags:['consolo']},
        {id:112,texto:"Bem-aventurados os que choram, porque serão consolados.",referencia:"Mateus, Capítulo 5, Versículo 4",referenciaOriginal:"Mateus 5:4",mensagem:"As lágrimas hoje preparam o caminho para o consolo divino amanhã.",tags:['consolo']},
        {id:113,texto:"Não se turbe o vosso coração; credes em Deus, crede também em mim.",referencia:"João, Capítulo 14, Versículo 1",referenciaOriginal:"João 14:1",mensagem:"A fé é o fundamento para um coração em paz.",tags:['consolo']},
        {id:114,texto:"Quando passares pelas águas, eu serei contigo; quando pelos rios, eles não te submergirão; quando passares pelo fogo, não te queimarás, nem a chama arderá em ti.",referencia:"Isaías, Capítulo 43, Versículo 2",referenciaOriginal:"Isaías 43:2",mensagem:"Nas provações mais intensas, Deus está presente para proteger.",tags:['consolo']},
        {id:115,texto:"O SENHOR é o meu pastor; nada me faltará. Deitar-me faz em verdes pastos, guia-me mansamente a águas tranquilas.",referencia:"Salmos, Capítulo 23, Versos 1 e 2",referenciaOriginal:"Salmos 23:1-2",mensagem:"Deus nos conduz aos lugares de descanso que nossa alma precisa.",tags:['consolo']},
        {id:116,texto:"Perto está o Senhor dos que têm o coração quebrantado e salva os contritos de espírito.",referencia:"Salmos, Capítulo 34, Verso 18",referenciaOriginal:"Salmos 34:18",mensagem:"A proximidade de Deus é maior quando nosso coração está mais ferido.",tags:['consolo']},
        {id:117,texto:"Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, e te ajudo, e te sustento com a minha destra fiel.",referencia:"Isaías, Capítulo 41, Versículo 10",referenciaOriginal:"Isaías 41:10",mensagem:"A presença divina dissipa o medo e traz segurança.",tags:['consolo']},
        {id:118,texto:"Ele enxugará dos seus olhos toda lágrima; e não haverá mais morte, nem haverá mais pranto, nem lamento, nem dor; porque já as primeiras coisas são passadas.",referencia:"Apocalipse, Capítulo 21, Versículo 4",referenciaOriginal:"Apocalipse 21:4",mensagem:"A esperança do consolo completo na eternidade com Deus.",tags:['consolo']},
        {id:119,texto:"O meu Deus, segundo as suas riquezas, suprirá todas as vossas necessidades em glória, por Cristo Jesus.",referencia:"Filipenses, Capítulo 4, Versículo 19",referenciaOriginal:"Filipenses 4:19",mensagem:"A provisão divina é abundante e atende todas nossas necessidades.",tags:['consolo']},
        {id:120,texto:"Não andeis ansiosos por coisa alguma; antes em tudo sejam os vossos pedidos conhecidos diante de Deus pela oração e súplica com ações de graças.",referencia:"Filipenses, Capítulo 4, Versículo 6",referenciaOriginal:"Filipenses 4:6",mensagem:"A oração com gratidão é caminho para paz e consolo.",tags:['consolo']}
    ],

    // Versículos do tema ARREPENDIMENTO (30 versículos - IDs 121-150)
    arrependimento: [
        {id:121,texto:"Arrependei-vos, pois, e convertei-vos, para que sejam apagados os vossos pecados, e venham assim os tempos do refrigério pela presença do Senhor.",referencia:"Atos, Capítulo 3, Versículo 19",referenciaOriginal:"Atos 3:19",mensagem:"O arrependimento abre caminho para o perdão e renovação espiritual.",tags:['arrependimento']},
        {id:122,texto:"Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados e nos purificar de toda injustiça.",referencia:"1 João, Capítulo 1, Versículo 9",referenciaOriginal:"1 João 1:9",mensagem:"A confissão sincera encontra o perdão fiel de Deus.",tags:['arrependimento','salvacao']},
        {id:123,texto:"O que encobre as suas transgressões nunca prosperará; mas o que as confessa e deixa, alcançará misericórdia.",referencia:"Provérbios, Capítulo 28, Verso 13",referenciaOriginal:"Provérbios 28:13",mensagem:"Esconder pecados impede bênçãos; confessá-los traz misericórdia.",tags:['arrependimento']},
        {id:124,texto:"Porque este meu filho estava morto e reviveu, estava perdido e foi achado. E começaram a regozijar-se.",referencia:"Lucas, Capítulo 15, Versículo 24",referenciaOriginal:"Lucas 15:24",mensagem:"O céu celebra quando um pecador se arrepende e retorna a Deus.",tags:['arrependimento','alegria']},
        {id:125,texto:"Deixe o ímpio o seu caminho, e o homem maligno os seus pensamentos, e se converta ao Senhor, que se compadecerá dele; torne para o nosso Deus, porque grandioso é em perdoar.",referencia:"Isaías, Capítulo 55, Versículo 7",referenciaOriginal:"Isaías 55:7",mensagem:"Deus está pronto a perdoar abundantemente quando nos arrependemos.",tags:['arrependimento']},
        {id:126,texto:"Cria em mim, ó Deus, um coração puro e renova em mim um espírito reto.",referencia:"Salmos, Capítulo 51, Verso 10",referenciaOriginal:"Salmos 51:10",mensagem:"O verdadeiro arrependimento busca transformação interior de Deus.",tags:['arrependimento']},
        {id:127,texto:"E não importunarei para que vos livre; porque vós não me escolhestes, mas eu vos escolhi a vós.",referencia:"João, Capítulo 15, Versículo 16",referenciaOriginal:"João 15:16",mensagem:"Deus nos escolhe primeiro, tornando possível nosso arrependimento.",tags:['arrependimento']},
        {id:128,texto:"Bem-aventurados os que choram, porque serão consolados.",referencia:"Mateus, Capítulo 5, Versículo 4",referenciaOriginal:"Mateus 5:4",mensagem:"O choro pelo pecado abre caminho para o consolo divino.",tags:['arrependimento','consolo']},
        {id:129,texto:"Eu não vim chamar justos, mas pecadores, ao arrependimento.",referencia:"Lucas, Capítulo 5, Versículo 32",referenciaOriginal:"Lucas 5:32",mensagem:"Jesus veio especialmente para aqueles que reconhecem precisar de arrependimento.",tags:['arrependimento','salvacao']},
        {id:130,texto:"O Senhor não retarda a sua promessa, ainda que alguns a têm por tardia; porém é longânimo para conosco, não querendo que nenhum pereça, senão que todos venham a arrepender-se.",referencia:"2 Pedro, Capítulo 3, Versículo 9",referenciaOriginal:"2 Pedro 3:9",mensagem:"A paciência de Deus dá tempo para o arrependimento de todos.",tags:['arrependimento']},
        {id:131,texto:"Se o meu povo, que se chama pelo meu nome, se humilhar, e orar, e buscar a minha face, e se converter dos seus maus caminhos, então, eu ouvirei dos céus, e perdoarei os seus pecados, e sararei a sua terra.",referencia:"2 Crônicas, Capítulo 7, Versículo 14",referenciaOriginal:"2 Crônicas 7:14",mensagem:"O arrependimento coletivo traz perdão e cura nacional.",tags:['arrependimento','promessas']},
        {id:132,texto:"Porque eu não me envergonho do evangelho, pois é o poder de Deus para salvação de todo aquele que crê.",referencia:"Romanos, Capítulo 1, Versículo 16",referenciaOriginal:"Romanos 1:16",mensagem:"O evangelho tem poder para produzir arrependimento genuíno.",tags:['arrependimento','salvacao']},
        {id:133,texto:"Portanto, agora nenhuma condenação há para os que estão em Cristo Jesus.",referencia:"Romanos, Capítulo 8, Versículo 1",referenciaOriginal:"Romanos 8:1",mensagem:"O arrependimento nos coloca em Cristo, livres da condenação.",tags:['arrependimento']},
        {id:134,texto:"Porque o salário do pecado é a morte, mas o dom gratuito de Deus é a vida eterna, por Cristo Jesus nosso Senhor.",referencia:"Romanos, Capítulo 6, Versículo 23",referenciaOriginal:"Romanos 6:23",mensagem:"O arrependimento nos afasta da morte do pecado para a vida em Cristo.",tags:['arrependimento','salvacao']},
        {id:135,texto:"Aquele que encobre seus pecados não prosperará, mas quem os confessa e deixa alcançará misericórdia.",referencia:"Provérbios, Capítulo 28, Verso 13",referenciaOriginal:"Provérbios 28:13",mensagem:"A prosperidade espiritual começa com a confissão honesta.",tags:['arrependimento']},
        {id:136,texto:"Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados e nos purificar de toda injustiça.",referencia:"1 João, Capítulo 1, Versículo 9",referenciaOriginal:"1 João 1:9",mensagem:"A fidelidade de Deus ao perdoar é a base para nossa confissão.",tags:['arrependimento']},
        {id:137,texto:"Arrependei-vos, pois, e convertei-vos, para que sejam apagados os vossos pecados.",referencia:"Atos, Capítulo 3, Versículo 19",referenciaOriginal:"Atos 3:19",mensagem:"Conversão é a mudança prática que segue o arrependimento.",tags:['arrependimento']},
        {id:138,texto:"Porque este meu filho estava morto e reviveu, estava perdido e foi achado.",referencia:"Lucas, Capítulo 15, Versículo 24",referenciaOriginal:"Lucas 15:24",mensagem:"O arrependimento significa passagem da morte espiritual para vida.",tags:['arrependimento']},
        {id:139,texto:"Deixe o ímpio o seu caminho, e o homem maligno os seus pensamentos, e se converta ao Senhor.",referencia:"Isaías, Capítulo 55, Versículo 7",referenciaOriginal:"Isaías 55:7",mensagem:"O arrependimento envolve abandonar caminhos e pensamentos errados.",tags:['arrependimento']},
        {id:140,texto:"Cria em mim, ó Deus, um coração puro e renova em mim um espírito reto.",referencia:"Salmos, Capítulo 51, Verso 10",referenciaOriginal:"Salmos 51:10",mensagem:"Arrependimento verdadeiro busca nova criação interior por Deus.",tags:['arrependimento']},
        {id:141,texto:"E não importunarei para que vos livre; porque vós não me escolhestes, mas eu vos escolhi a vós.",referencia:"João, Capítulo 15, Versículo 16",referenciaOriginal:"João 15:16",mensagem:"A iniciativa divina precede e possibilita nosso arrependimento.",tags:['arrependimento']},
        {id:142,texto:"Bem-aventurados os que choram, porque serão consolados.",referencia:"Mateus, Capítulo 5, Versículo 4",referenciaOriginal:"Mateus 5:4",mensagem:"O choro pelo pecado antecede o consolo do perdão.",tags:['arrependimento']},
        {id:143,texto:"Eu não vim chamar justos, mas pecadores, ao arrependimento.",referencia:"Lucas, Capítulo 5, Versículo 32",referenciaOriginal:"Lucas 5:32",mensagem:"Cristo veio especificamente para os que reconhecem ser pecadores.",tags:['arrependimento']},
        {id:144,texto:"O Senhor não retarda a sua promessa, ainda que alguns a têm por tardia; porém é longânimo para conosco.",referencia:"2 Pedro, Capítulo 3, Versículo 9",referenciaOriginal:"2 Pedro 3:9",mensagem:"A longanimidade de Deus dá oportunidade para arrependimento.",tags:['arrependimento']},
        {id:145,texto:"Se o meu povo, que se chama pelo meu nome, se humilhar, e orar, e buscar a minha face.",referencia:"2 Crônicas, Capítulo 7, Versículo 14",referenciaOriginal:"2 Crônicas 7:14",mensagem:"Humilhação e oração são expressões práticas de arrependimento.",tags:['arrependimento']},
        {id:146,texto:"Porque eu não me envergonho do evangelho, pois é o poder de Deus para salvação.",referencia:"Romanos, Capítulo 1, Versículo 16",referenciaOriginal:"Romanos 1:16",mensagem:"O evangelho tem poder para produzir arrependimento salvador.",tags:['arrependimento']},
        {id:147,texto:"Portanto, agora nenhuma condenação há para os que estão em Cristo Jesus.",referencia:"Romanos, Capítulo 8, Versículo 1",referenciaOriginal:"Romanos 8:1",mensagem:"Arrependimento nos coloca em Cristo, livre de condenação.",tags:['arrependimento']},
        {id:148,texto:"Porque o salário do pecado é a morte, mas o dom gratuito de Deus é a vida eterna.",referencia:"Romanos, Capítulo 6, Versículo 23",referenciaOriginal:"Romanos 6:23",mensagem:"Arrependimento nos transporta do salário do pecado para o dom da vida.",tags:['arrependimento']},
        {id:149,texto:"Aquele que encobre seus pecados não prosperará, mas quem os confessa e deixa alcançará misericórdia.",referencia:"Provérbios, Capítulo 28, Verso 13",referenciaOriginal:"Provérbios 28:13",mensagem:"A misericórdia é alcançada através da confissão e abandono do pecado.",tags:['arrependimento']},
        {id:150,texto:"Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados.",referencia:"1 João, Capítulo 1, Versículo 9",referenciaOriginal:"1 João 1:9",mensagem:"A fidelidade de Deus em perdoar é garantida quando confessamos.",tags:['arrependimento']}
    ],

    // Versículos do tema PROMESSAS (30 versículos - IDs 151-180)
    promessas: [
        {id:151,texto:"Porque todas quantas promessas há de Deus, são nele sim, e por ele o amém, para glória de Deus por nós.",referencia:"2 Coríntios, Capítulo 1, Versículo 20",referenciaOriginal:"2 Coríntios 1:20",mensagem:"Todas as promessas de Deus encontram seu 'sim' em Cristo Jesus.",tags:['promessas']},
        {id:152,texto:"Fiel é o que prometeu, o qual também o fará.",referencia:"1 Tessalonicenses, Capítulo 5, Versículo 24",referenciaOriginal:"1 Tessalonicenses 5:24",mensagem:"A fidelidade de Deus garante o cumprimento de suas promessas.",tags:['promessas']},
        {id:153,texto:"O Senhor não retarda a sua promessa, ainda que alguns a têm por tardia; porém é longânimo para conosco.",referencia:"2 Pedro, Capítulo 3, Versículo 9",referenciaOriginal:"2 Pedro 3:9",mensagem:"O tempo de Deus para cumprir promessas é perfeito, mesmo quando parece demorado.",tags:['promessas']},
        {id:154,texto:"Porque eu bem sei os pensamentos que penso de vós, diz o Senhor; pensamentos de paz, e não de mal, para vos dar o fim que esperais.",referencia:"Jeremias, Capítulo 29, Versículo 11",referenciaOriginal:"Jeremias 29:11",mensagem:"Deus tem planos específicos de bênção e futuro para seu povo.",tags:['promessas','consolo']},
        {id:155,texto:"Entrega o teu caminho ao Senhor; confia nele, e ele o fará.",referencia:"Salmos, Capítulo 37, Verso 5",referenciaOriginal:"Salmos 37:5",mensagem:"Quando confiamos nossos planos a Deus, Ele os realiza segundo sua vontade perfeita.",tags:['promessas']},
        {id:156,texto:"Mas os que esperam no Senhor renovarão as suas forças; subirão com asas como águias; correrão, e não se cansarão; andarão, e não se fatigarão.",referencia:"Isaías, Capítulo 40, Versículo 31",referenciaOriginal:"Isaías 40:31",mensagem:"A esperança em Deus renova nossas forças de maneira sobrenatural.",tags:['promessas']},
        {id:157,texto:"E a paz de Deus, que excede todo o entendimento, guardará os vossos corações e os vossos pensamentos em Cristo Jesus.",referencia:"Filipenses, Capítulo 4, Versículo 7",referenciaOriginal:"Filipenses 4:7",mensagem:"A paz divina protege nossa mente e coração de maneira incompreensível.",tags:['promessas','consolo']},
        {id:158,texto:"O meu Deus, segundo as suas riquezas, suprirá todas as vossas necessidades em glória, por Cristo Jesus.",referencia:"Filipenses, Capítulo 4, Versículo 19",referenciaOriginal:"Filipenses 4:19",mensagem:"Deus provê abundantemente, segundo suas riquezas infinitas.",tags:['promessas']},
        {id:159,texto:"Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, e te ajudo, e te sustento com a minha destra fiel.",referencia:"Isaías, Capítulo 41, Versículo 10",referenciaOriginal:"Isaías 41:10",mensagem:"A presença, força e apoio de Deus são promessas certas para seu povo.",tags:['promessas','consolo']},
        {id:160,texto:"Clama a mim, e responder-te-ei, e anunciar-te-ei coisas grandes e firmes que não sabes.",referencia:"Jeremias, Capítulo 33, Versículo 3",referenciaOriginal:"Jeremias 33:3",mensagem:"Deus promete responder orações e revelar coisas maravilhosas.",tags:['promessas']},
        {id:161,texto:"Porque todos quantos são guiados pelo Espírito de Deus, esses são filhos de Deus.",referencia:"Romanos, Capítulo 8, Versículo 14",referenciaOriginal:"Romanos 8:14",mensagem:"A filiação divina é prometida a todos que se deixam guiar pelo Espírito.",tags:['promessas','salvacao']},
        {id:162,texto:"E sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu propósito.",referencia:"Romanos, Capítulo 8, Versículo 28",referenciaOriginal:"Romanos 8:28",mensagem:"Deus trabalha em todas as circunstâncias para o bem dos que O amam.",tags:['promessas','consolo']},
        {id:163,texto:"Mas, como está escrito: Nem olhos viram, nem ouvidos ouviram, nem jamais penetrou em coração humano o que Deus tem preparado para aqueles que o amam.",referencia:"1 Coríntios, Capítulo 2, Versículo 9",referenciaOriginal:"1 Coríntios 2:9",mensagem:"As bênçãos futuras que Deus preparou superam nossa imaginação.",tags:['promessas']},
        {id:164,texto:"O Senhor é o meu pastor; nada me faltará.",referencia:"Salmos, Capítulo 23, Verso 1",referenciaOriginal:"Salmos 23:1",mensagem:"Sob o cuidado pastoral de Deus, nenhuma necessidade ficará desatendida.",tags:['promessas','consolo']},
        {id:165,texto:"Eis que estou à porta e bato; se alguém ouvir a minha voz e abrir a porta, entrarei em sua casa e cearei com ele, e ele comigo.",referencia:"Apocalipse, Capítulo 3, Versículo 20",referenciaOriginal:"Apocalipse 3:20",mensagem:"Jesus promete comunhão íntima com todos que O recebem.",tags:['promessas','salvacao']},
        {id:166,texto:"Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.",referencia:"Mateus, Capítulo 11, Versículo 28",referenciaOriginal:"Mateus 11:28",mensagem:"Cristo promete descanso verdadeiro para os sobrecarregados.",tags:['promessas','consolo']},
        {id:167,texto:"Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.",referencia:"João, Capítulo 3, Versículo 16",referenciaOriginal:"João 3:16",mensagem:"A promessa da vida eterna para todos que creem em Cristo.",tags:['promessas','salvacao','amor']},
        {id:168,texto:"Mas a todos quantos o receberam, deu-lhes o poder de serem feitos filhos de Deus, aos que creem no seu nome.",referencia:"João, Capítulo 1, Versículo 12",referenciaOriginal:"João 1:12",mensagem:"Receber a Cristo traz o privilégio de filiação divina.",tags:['promessas','salvacao']},
        {id:169,texto:"E eis que estou convosco todos os dias, até a consumação dos séculos.",referencia:"Mateus, Capítulo 28, Versículo 20",referenciaOriginal:"Mateus 28:20",mensagem:"A presença constante de Cristo é promessa permanente para sua igreja.",tags:['promessas']},
        {id:170,texto:"Não se turbe o vosso coração; credes em Deus, crede também em mim.",referencia:"João, Capítulo 14, Versículo 1",referenciaOriginal:"João 14:1",mensagem:"A fé em Deus e em Cristo acalma corações perturbados.",tags:['promessas','consolo']},
        {id:171,texto:"Na casa de meu Pai há muitas moradas; se não fosse assim, eu vo-lo teria dito.",referencia:"João, Capítulo 14, Versículo 2",referenciaOriginal:"João 14:2",mensagem:"Cristo preparou lugar específico para cada crente na eternidade.",tags:['promessas']},
        {id:172,texto:"Mas recebereis poder, ao descer sobre vós o Espírito Santo, e sereis minhas testemunhas.",referencia:"Atos, Capítulo 1, Versículo 8",referenciaOriginal:"Atos 1:8",mensagem:"O Espírito Santo capacita os crentes para testemunharem de Cristo.",tags:['promessas']},
        {id:173,texto:"Porque pela graça sois salvos, por meio da fé; e isto não vem de vós, é dom de Deus.",referencia:"Efésios, Capítulo 2, Versículo 8",referenciaOriginal:"Efésios 2:8",mensagem:"A salvação é dom gratuito, promessa cumprida pela graça divina.",tags:['promessas','salvacao']},
        {id:174,texto:"Mas, se alguém tem recursos materiais e, vendo seu irmão em necessidade, não se compadece dele, como pode permanecer nele o amor de Deus?",referencia:"1 João, Capítulo 3, Versículo 17",referenciaOriginal:"1 João 3:17",mensagem:"O amor de Deus em nós nos move a cuidar dos necessitados.",tags:['promessas','amor']},
        {id:175,texto:"E estas três coisas permanecem: a fé, a esperança e o amor. Mas a maior delas é o amor.",referencia:"1 Coríntios, Capítulo 13, Versículo 13",referenciaOriginal:"1 Coríntios 13:13",mensagem:"O amor é a realidade eterna que permanece quando tudo mais passa.",tags:['promessas','amor']},
        {id:176,texto:"Porque todos pecaram e destituídos estão da glória de Deus.",referencia:"Romanos, Capítulo 3, Versículo 23",referenciaOriginal:"Romanos 3:23",mensagem:"O diagnóstico universal do pecado humano.",tags:['promessas','arrependimento']},
        {id:177,texto:"Porque o salário do pecado é a morte, mas o dom gratuito de Deus é a vida eterna, por Cristo Jesus nosso Senhor.",referencia:"Romanos, Capítulo 6, Versículo 23",referenciaOriginal:"Romanos 6:23",mensagem:"O contraste entre o resultado do pecado e o presente de Deus.",tags:['promessas','salvacao']},
        {id:178,texto:"Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.",referencia:"João, Capítulo 3, Versículo 16",referenciaOriginal:"João 3:16",mensagem:"A essência do evangelho: amor divino que oferece vida eterna.",tags:['promessas','amor','salvacao']},
        {id:179,texto:"Mas, a todos quantos o receberam, aos que creem no seu nome, deu-lhes o poder de se tornarem filhos de Deus.",referencia:"João, Capítulo 1, Versículo 12",referenciaOriginal:"João 1:12",mensagem:"O privilégio da filiação divina para os que recebem a Cristo.",tags:['promessas','salvacao']},
        {id:180,texto:"E eis que estou convosco todos os dias, até a consumação dos séculos.",referencia:"Mateus, Capítulo 28, Versículo 20",referenciaOriginal:"Mateus 28:20",mensagem:"A presença permanente de Cristo com seu povo através dos tempos.",tags:['promessas']}
    ]
};

// Funções para acesso aos versículos
function getVersiculoDoDia() {
    const hoje = new Date();
    const seed = hoje.getFullYear() * 10000 + (hoje.getMonth() + 1) * 100 + hoje.getDate();
    const todosVersiculos = [];
    for (const tema in BANCO_DE_VERSICULOS) {
        todosVersiculos.push(...BANCO_DE_VERSICULOS[tema]);
    }
    const indice = seed % todosVersiculos.length;
    return todosVersiculos[indice];
}

function getVersiculosPorTema(tema) {
    return BANCO_DE_VERSICULOS[tema] || [];
}

function getVersiculoAleatorio() {
    const todosVersiculos = [];
    for (const tema in BANCO_DE_VERSICULOS) {
        todosVersiculos.push(...BANCO_DE_VERSICULOS[tema]);
    }
    const indice = Math.floor(Math.random() * todosVersiculos.length);
    return todosVersiculos[indice];
}

// Função para converter número para extenso (para melhor narração)
function numeroParaExtenso(numero) {
    const numeros = {
        '1':'um','2':'dois','3':'três','4':'quatro','5':'cinco','6':'seis','7':'sete','8':'oito','9':'nove','10':'dez',
        '11':'onze','12':'doze','13':'treze','14':'quatorze','15':'quinze','16':'dezesseis','17':'dezessete','18':'dezoito','19':'dezenove','20':'vinte',
        '21':'vinte e um','22':'vinte e dois','23':'vinte e três','24':'vinte e quatro','25':'vinte e cinco','26':'vinte e seis','27':'vinte e sete','28':'vinte e oito','29':'vinte e nove','30':'trinta',
        '31':'trinta e um','32':'trinta e dois','33':'trinta e três','34':'trinta e quatro','35':'trinta e cinco','36':'trinta e seis','37':'trinta e sete','38':'trinta e oito','39':'trinta e nove','40':'quarenta',
        '41':'quarenta e um','42':'quarenta e dois','43':'quarenta e três','44':'quarenta e quatro','45':'quarenta e cinco','46':'quarenta e seis','47':'quarenta e sete','48':'quarenta e oito','49':'quarenta e nove','50':'cinquenta',
        '51':'cinquenta e um','52':'cinquenta e dois','53':'cinquenta e três','54':'cinquenta e quatro','55':'cinquenta e cinco','56':'cinquenta e seis','57':'cinquenta e sete','58':'cinquenta e oito','59':'cinquenta e nove','60':'sessenta',
        '61':'sessenta e um','62':'sessenta e dois','63':'sessenta e três','64':'sessenta e quatro','65':'sessenta e cinco','66':'sessenta e seis','67':'sessenta e sete','68':'sessenta e oito','69':'sessenta e nove','70':'setenta',
        '71':'setenta e um','72':'setenta e dois','73':'setenta e três','74':'setenta e quatro','75':'setenta e cinco','76':'setenta e seis','77':'setenta e sete','78':'setenta e oito','79':'setenta e nove','80':'oitenta',
        '81':'oitenta e um','82':'oitenta e dois','83':'oitenta e três','84':'oitenta e quatro','85':'oitenta e cinco','86':'oitenta e seis','87':'oitenta e sete','88':'oitenta e oito','89':'oitenta e nove','90':'noventa',
        '91':'noventa e um','92':'noventa e dois','93':'noventa e três','94':'noventa e quatro','95':'noventa e cinco','96':'noventa e seis','97':'noventa e sete','98':'noventa e oito','99':'noventa e nove','100':'cem'
    };
    return numeros[numero] || numero;
}

// Função para formatar referência para narração perfeita
function formatarReferenciaParaNarracao(referenciaOriginal) {
    if (!referenciaOriginal) return "";
    
    // Se já está formatada, retorna como está
    if (referenciaOriginal.includes("Capítulo") && (referenciaOriginal.includes("Versículo") || referenciaOriginal.includes("Verso"))) {
        return referenciaOriginal;
    }
    
    try {
        // Formatar referência no padrão "Livro, Capítulo X, Versículo/Verso Y"
        const partes = referenciaOriginal.split(' ');
        if (partes.length < 2) return referenciaOriginal;
        
        let livro = partes[0];
        const resto = partes.slice(1).join(' ');
        
        // Tratar casos como "1 Coríntios" onde o número faz parte do nome do livro
        if (partes.length >= 3 && !isNaN(partes[0]) && isNaN(partes[1])) {
            livro = `${partes[0]} ${partes[1]}`;
        }
        
        // Encontrar capítulo e verso
        const match = resto.match(/(\d+):(\d+)/);
        if (!match) return referenciaOriginal;
        
        const capitulo = match[1];
        const verso = match[2];
        
        // Determinar se usa "Verso" ou "Versículo"
        const livrosComVerso = ['Salmos', 'Salmo', 'Provérbios', 'Provérbio', 'Jó'];
        const tipoVerso = livrosComVerso.some(l => livro.includes(l)) ? 'Verso' : 'Versículo';
        
        // Converter números para extenso para melhor narração
        const capituloExtenso = numeroParaExtenso(capitulo);
        const versoExtenso = numeroParaExtenso(verso);
        
        return `${livro}, Capítulo ${capituloExtenso}, ${tipoVerso} ${versoExtenso}`;
    } catch (error) {
        return referenciaOriginal;
    }
}

// Exportar funções para uso global
if (typeof window !== 'undefined') {
    window.MENSAGENS_FIXAS = MENSAGENS_FIXAS;
    window.getVersiculoDoDia = getVersiculoDoDia;
    window.getVersiculosPorTema = getVersiculosPorTema;
    window.getVersiculoAleatorio = getVersiculoAleatorio;
    window.formatarReferenciaParaNarracao = formatarReferenciaParaNarracao;
}