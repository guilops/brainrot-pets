"use strict";

const EGG_COST = 120;
const EGG_COST_GROWTH = 1.16;
const NEW_PET_CHANCE = 0.65;
const COMBO_WINDOW_MS = 1800;
const TIMED_RUN_DURATIONS = [60, 600, 1800, 3600];
const SAVE_KEY = "petverso-save-v1";

const pets = [
  { name: "Sapo Meme", emoji: "🐸", rarity: "Comum", cps: 0.5, weight: 12, unlockAt: 0, description: "O rei dos pulinhos e dos memes. Começou humilde, mas nunca para de render moedas." },
  { name: "Pombo Turbo", emoji: "🐦", rarity: "Comum", cps: 0.6, weight: 12, unlockAt: 0, description: "Entrega moedas na velocidade da luz. Se ouvir um pombo, já sabe: vem renda por aí." },
  { name: "Gatinho Pixel", emoji: "🐱", rarity: "Comum", cps: 0.8, weight: 11, unlockAt: 0, description: "Um gatinho saído de um fliperama secreto, com energia pixelada de sobra." },
  { name: "Pato DJ", emoji: "🦆", rarity: "Comum", cps: 0.9, weight: 11, unlockAt: 0, description: "Solta o beat, gira o bico e transforma qualquer pista em uma chuva de moedas." },
  { name: "Capivara Zen", emoji: "🦫", rarity: "Comum", cps: 1, weight: 10, unlockAt: 0, description: "Calminha por fora, máquina de moedas por dentro. A paz nunca foi tão lucrativa." },
  { name: "Hamster Turbo", emoji: "🐹", rarity: "Comum", cps: 0.7, weight: 10, unlockAt: 0, description: "Corre na rodinha, acelera a diversão e deixa moedas pelo caminho." },
  { name: "Panda Mochi", emoji: "🐼", rarity: "Comum", cps: 1.1, weight: 9, unlockAt: 0, description: "Fofo, sonolento e surpreendentemente bom em juntar braincoins." },
  { name: "Cachorro Sorriso", emoji: "🐶", rarity: "Comum", cps: 1.2, weight: 9, unlockAt: 0, description: "O melhor amigo do clique! A alegria dele rende moedas todo segundo." },
  { name: "Coelho Saltitante", emoji: "🐰", rarity: "Comum", cps: 1.4, weight: 8, unlockAt: 5, description: "Dá um pulinho de cada vez e enche sua carteira num piscar de olhos." },
  { name: "Pintinho Pop", emoji: "🐤", rarity: "Comum", cps: 1.5, weight: 8, unlockAt: 10, description: "Pequeno no tamanho, gigante no carisma e nas moedinhas." },
  { name: "Raposa Foguete", emoji: "🦊", rarity: "Raro", cps: 2.2, weight: 8, unlockAt: 15, description: "Esperta e veloz: essa raposa sempre encontra um novo jeito de farmar." },
  { name: "Pinguim Patinador", emoji: "🐧", rarity: "Raro", cps: 2.5, weight: 8, unlockAt: 20, description: "Desliza no gelo deixando um caminho de moedas brilhantes." },
  { name: "Guaxinim Lancheiro", emoji: "🦝", rarity: "Raro", cps: 2.8, weight: 7, unlockAt: 25, description: "Especialista em lanchinhos roubados e em achar moedas escondidas." },
  { name: "Macaco Banana", emoji: "🐵", rarity: "Raro", cps: 3, weight: 7, unlockAt: 30, description: "Faz bagunça, dança e transforma cada banana numa fortuna." },
  { name: "Tartaruga Ninja", emoji: "🐢", rarity: "Raro", cps: 3.2, weight: 7, unlockAt: 35, description: "No ritmo dela, mas sempre no caminho certo para a riqueza." },
  { name: "Coruja Estudiosa", emoji: "🦉", rarity: "Raro", cps: 3.5, weight: 6, unlockAt: 40, description: "Sabedoria de mestre e visão noturna para encontrar moedas perdidas." },
  { name: "Polvo DJ", emoji: "🐙", rarity: "Raro", cps: 4, weight: 6, unlockAt: 45, description: "Oito braços, oito pistas de dança e uma batida que vale ouro." },
  { name: "Abelhinha Mel", emoji: "🐝", rarity: "Raro", cps: 4.2, weight: 6, unlockAt: 50, description: "Trabalhadora incansável: produz mel, alegria e braincoins." },
  { name: "Sushi Ninja", emoji: "🍣", rarity: "Raro", cps: 4.5, weight: 5, unlockAt: 55, description: "Um rolinho ninja que aparece, faz o serviço e some com estilo." },
  { name: "Caranguejo DJ", emoji: "🦀", rarity: "Raro", cps: 5, weight: 5, unlockAt: 60, description: "Dança de lado, mas só anda para frente quando o assunto é moedas." },
  { name: "Flamingo Fashion", emoji: "🦩", rarity: "Épico", cps: 7, weight: 5, unlockAt: 70, description: "Chega todo estiloso e transforma qualquer coleção em passarela." },
  { name: "Lhama Dramática", emoji: "🦙", rarity: "Épico", cps: 8, weight: 5, unlockAt: 80, description: "Faz drama por tudo, menos pela renda passiva, que não para de crescer." },
  { name: "Tubarão de Boia", emoji: "🦈", rarity: "Épico", cps: 9, weight: 4, unlockAt: 90, description: "O terror da piscina infantil e o melhor amigo da sua carteira." },
  { name: "Abacaxi Ninja", emoji: "🍍", rarity: "Épico", cps: 10, weight: 4, unlockAt: 100, description: "Por fora é espinhoso; por dentro, uma máquina tropical de moedas." },
  { name: "Morcego Astral", emoji: "🦇", rarity: "Épico", cps: 11, weight: 4, unlockAt: 110, description: "Voa pela noite e pelo espaço recolhendo tesouros cósmicos." },
  { name: "Sereia Pixel", emoji: "🧜‍♀️", rarity: "Épico", cps: 12, weight: 4, unlockAt: 120, description: "Seu canto hipnotiza até as moedas, que vêm direto para a coleção." },
  { name: "Golem de Gelatina", emoji: "🟢", rarity: "Épico", cps: 13, weight: 3, unlockAt: 130, description: "Mole, verde e feito de gelatina — mas sua renda é bem sólida." },
  { name: "Cacto Dançarino", emoji: "🌵", rarity: "Épico", cps: 14, weight: 3, unlockAt: 140, description: "Dança sem espetar ninguém e floresce em braincoins." },
  { name: "Dragão Cósmico", emoji: "🐉", rarity: "Lendário", cps: 20, weight: 3, unlockAt: 150, description: "Uma lenda galáctica! Raríssimo, brilhante e com uma chuva de moedas no rastro." },
  { name: "Axolote Neon", emoji: "🦎", rarity: "Lendário", cps: 23, weight: 3, unlockAt: 165, description: "Brilha no escuro e deixa um rastro de neon. Um lendário de outro planeta!" },
  { name: "Unicórnio Glitch", emoji: "🦄", rarity: "Lendário", cps: 26, weight: 2, unlockAt: 180, description: "Um bug raríssimo do universo! Brilha em todas as cores e é absurdamente poderoso." },
  { name: "Fênix de Marshmallow", emoji: "🐦‍🔥", rarity: "Lendário", cps: 30, weight: 2, unlockAt: 195, description: "Renasce quentinha do forno e espalha uma chuva de moedas doces." },
  { name: "Robô Coração", emoji: "🤖", rarity: "Lendário", cps: 34, weight: 2, unlockAt: 210, description: "Foi programado para duas coisas: amizade e renda automática." },
  { name: "Baleia Galáctica", emoji: "🐳", rarity: "Lendário", cps: 38, weight: 2, unlockAt: 225, description: "Nada entre as estrelas cantando canções que atraem moedas." },
  { name: "Gato Arco-íris", emoji: "😺", rarity: "Lendário", cps: 42, weight: 2, unlockAt: 240, description: "Deixa um rastro colorido e uma fortuna por onde passa." },
  { name: "Fantasma Fofo", emoji: "👻", rarity: "Mítico", cps: 55, weight: 2, unlockAt: 260, description: "Dá sustinhos amigáveis e assombra sua carteira com moedas." },
  { name: "Rei dos Patos", emoji: "👑", rarity: "Mítico", cps: 68, weight: 1, unlockAt: 280, description: "O soberano da lagoa chegou! Todo mundo faz quá e paga tributo." },
  { name: "Dragão de Cristal", emoji: "💎", rarity: "Mítico", cps: 82, weight: 1, unlockAt: 300, description: "Feito de cristais raros, brilha mais que qualquer tesouro." },
  { name: "Disco Voador Pet", emoji: "🛸", rarity: "Mítico", cps: 100, weight: 1, unlockAt: 325, description: "Abduz vacas e devolve em forma de braincoins." },
  { name: "Golem de Ouro", emoji: "🪙", rarity: "Mítico", cps: 125, weight: 1, unlockAt: 350, description: "Um colosso dourado que converte cada passo em uma mina de moedas." },
  { name: "Solzinho Meme", emoji: "🌞", rarity: "Mítico", cps: 155, weight: 1, unlockAt: 375, description: "Ilumina sua coleção e aquece seus ganhos o dia inteiro." },
  { name: "Deus do Brainrot", emoji: "🧠", rarity: "Divino", cps: 220, weight: 0.7, unlockAt: 400, description: "A criatura suprema do caos. Quando aparece, a coleção vira lenda." },
  { name: "Gato Astronauta", emoji: "👨‍🚀", rarity: "Divino", cps: 300, weight: 0.5, unlockAt: 450, description: "Foi até a lua atrás de queijo e voltou com uma galáxia de moedas." },
  { name: "Refrigerante Cósmico", emoji: "🥤", rarity: "Divino", cps: 420, weight: 0.35, unlockAt: 500, description: "Uma bebida tão lendária que cada bolha vale uma chuva de braincoins." },
  { name: "Ovo Supremo", emoji: "🥚", rarity: "Divino", cps: 600, weight: 0.2, unlockAt: 600, description: "O mistério final! Um ovo que chocou a si mesmo e virou uma lenda viva." },
  { name: "Capivara Astral", emoji: "🪐", rarity: "Divino", cps: 680, weight: 0.8, description: "Medita entre planetas e atrai moedas com sua calma cósmica." },
  { name: "Galo de Neon", emoji: "🐓", rarity: "Divino", cps: 720, weight: 0.8, description: "Canta tão alto que até as estrelas acordam para pagar moedas." },
  { name: "Vaca Pixelada", emoji: "🐄", rarity: "Divino", cps: 760, weight: 0.8, description: "Muuuuito rara: cada pixel dela vale um punhado de braincoins." },
  { name: "Lhama DJ", emoji: "🎧", rarity: "Divino", cps: 800, weight: 0.8, description: "Seu remix de alpaca faz chover moedas na pista." },
  { name: "Jacaré de Patins", emoji: "🐊", rarity: "Divino", cps: 840, weight: 0.8, description: "Desliza pelo pântano sem perder uma moeda pelo caminho." },
  { name: "Polvo Espacial", emoji: "🐙", rarity: "Divino", cps: 880, weight: 0.8, description: "Usa oito tentáculos para coletar tesouros em oito galáxias." },
  { name: "Pão de Queijo Ninja", emoji: "🧀", rarity: "Divino", cps: 920, weight: 0.8, description: "Some num piscar de olhos e deixa um cheirinho de moedas." },
  { name: "Piranha de Glitter", emoji: "🐟", rarity: "Divino", cps: 960, weight: 0.8, description: "Brilha tanto que os tesouros nadam direto até ela." },
  { name: "Corgi Cometa", emoji: "🐕", rarity: "Divino", cps: 1000, weight: 0.8, description: "Cruza o céu deixando um rastro de patinhas brilhantes." },
  { name: "Salsicha Mágica", emoji: "🌭", rarity: "Divino", cps: 1040, weight: 0.8, description: "Um lanche encantado que nunca acaba e sempre rende." },
  { name: "Abelha Robótica", emoji: "🐝", rarity: "Divino", cps: 1080, weight: 0.8, description: "Poliniza planetas inteiros e fabrica moedas sem descanso." },
  { name: "Foca Influencer", emoji: "🦭", rarity: "Divino", cps: 1120, weight: 0.8, description: "Seu joinha viraliza e cada curtida vira braincoin." },
  { name: "Bode do Caos", emoji: "🐐", rarity: "Divino", cps: 1160, weight: 0.8, description: "Dá cabeçadas na sorte e abre caminho para uma fortuna." },
  { name: "Coruja das Galáxias", emoji: "🦉", rarity: "Divino", cps: 1200, weight: 0.8, description: "Enxerga moedas escondidas até do outro lado do universo." },
  { name: "Melancia Samurai", emoji: "🍉", rarity: "Divino", cps: 1240, weight: 0.8, description: "Corta o calor e acumula moedas com golpes refrescantes." },
  { name: "Tatu Lunar", emoji: "🌙", rarity: "Celestial", cps: 1300, weight: 0.65, description: "Cavou um túnel até a lua e voltou cheio de tesouros." },
  { name: "Macarrão Voador", emoji: "🍝", rarity: "Celestial", cps: 1360, weight: 0.65, description: "Uma massa levitando que enrola moedas no garfo." },
  { name: "Cavalo-marinho Punk", emoji: "🐴", rarity: "Celestial", cps: 1420, weight: 0.65, description: "Nada contra a corrente ao som de guitarras submarinas." },
  { name: "Donut Furacão", emoji: "🍩", rarity: "Celestial", cps: 1480, weight: 0.65, description: "Gira tão rápido que puxa moedas para o centro." },
  { name: "Panda Samurai", emoji: "🐼", rarity: "Celestial", cps: 1540, weight: 0.65, description: "Domina a arte do bambu e da coleta silenciosa." },
  { name: "Esquilo Vulcânico", emoji: "🐿️", rarity: "Celestial", cps: 1600, weight: 0.65, description: "Guarda castanhas quentes e moedas ainda mais quentes." },
  { name: "Lobo de Gelatina", emoji: "🐺", rarity: "Celestial", cps: 1660, weight: 0.65, description: "Uiva e treme de alegria sempre que encontra uma moeda." },
  { name: "Ganso Supremo", emoji: "🪿", rarity: "Celestial", cps: 1720, weight: 0.65, description: "Protege seu tesouro com bicadas lendárias." },
  { name: "Caracol Relâmpago", emoji: "🐌", rarity: "Celestial", cps: 1780, weight: 0.65, description: "É o mais rápido entre os lentos e deixa brilho no caminho." },
  { name: "Banana Cósmica", emoji: "🍌", rarity: "Celestial", cps: 1840, weight: 0.65, description: "Descascada por astronautas, recheada de energia estelar." },
  { name: "Porquinho Astral", emoji: "🐷", rarity: "Celestial", cps: 1900, weight: 0.65, description: "Seu cofrinho tem um portal direto para as estrelas." },
  { name: "Rato Mago", emoji: "🐭", rarity: "Celestial", cps: 1960, weight: 0.65, description: "Transforma migalhas em moedas com um toque de varinha." },
  { name: "Sapo de Cristal", emoji: "🐸", rarity: "Celestial", cps: 2020, weight: 0.65, description: "Seu coaxar cristalino faz tesouros brotarem do chão." },
  { name: "Dragão de Pijama", emoji: "🐉", rarity: "Celestial", cps: 2080, weight: 0.65, description: "Dorme sobre moedas e sonha com montanhas ainda maiores." },
  { name: "Monstro do Wi-Fi", emoji: "👾", rarity: "Celestial", cps: 2140, weight: 0.65, description: "Conecta sua coleção a uma rede secreta de braincoins." },
  { name: "Girafa Galáctica", emoji: "🦒", rarity: "Cósmico", cps: 2220, weight: 0.5, description: "Alcança constelações distantes com seu pescoço estrelado." },
  { name: "Cupcake Vampiro", emoji: "🧁", rarity: "Cósmico", cps: 2300, weight: 0.5, description: "Morde docinhos à noite e guarda o recheio em moedas." },
  { name: "Camaleão Holográfico", emoji: "🦎", rarity: "Cósmico", cps: 2380, weight: 0.5, description: "Muda de cor para combinar com qualquer pilha de moedas." },
  { name: "Cachorro-quente Cósmico", emoji: "🌭", rarity: "Cósmico", cps: 2460, weight: 0.5, description: "Um lanche interplanetário que nunca perde o molho." },
  { name: "T-Rex de Pantufa", emoji: "🦖", rarity: "Cósmico", cps: 2540, weight: 0.5, description: "Seus passos fofos fazem tremer os cofres da galáxia." },
  { name: "Robô Abacate", emoji: "🥑", rarity: "Cósmico", cps: 2620, weight: 0.5, description: "Metade máquina, metade fruta, cem por cento lucrativo." },
  { name: "Unicórnio de Lava", emoji: "🦄", rarity: "Cósmico", cps: 2700, weight: 0.5, description: "Galopa por rios de lava deixando moedas derretidas." },
  { name: "Estrela-do-mar DJ", emoji: "⭐", rarity: "Cósmico", cps: 2780, weight: 0.5, description: "Seu set aquático faz até os recifes dançarem." },
  { name: "Biscoito Ninja", emoji: "🍪", rarity: "Cósmico", cps: 2860, weight: 0.5, description: "Crocante, veloz e especialista em golpes açucarados." },
  { name: "Múmia de Algodão", emoji: "🍬", rarity: "Cósmico", cps: 2940, weight: 0.5, description: "Enrolada em fios doces que se transformam em moedas." },
  { name: "Pato Interdimensional", emoji: "🦆", rarity: "Cósmico", cps: 3020, weight: 0.5, description: "Faz quá em várias dimensões ao mesmo tempo." },
  { name: "Café Maluco", emoji: "☕", rarity: "Cósmico", cps: 3100, weight: 0.5, description: "Tão forte que desperta até moedas adormecidas." },
  { name: "Tigre Arco-íris", emoji: "🐯", rarity: "Cósmico", cps: 3180, weight: 0.5, description: "Corre por pontes coloridas recolhendo brilho e fortuna." },
  { name: "Pinguim Vulcão", emoji: "🐧", rarity: "Cósmico", cps: 3260, weight: 0.5, description: "Adora o frio, mas sua mochila guarda lava e moedas." },
  { name: "Nuvem de Pipoca", emoji: "🍿", rarity: "Cósmico", cps: 3340, weight: 0.5, description: "Chove pipoca doce e braincoins por onde passa." },
  { name: "Capivara Multiversal", emoji: "🦫", rarity: "Cósmico", cps: 3420, weight: 0.5, description: "A mesma capivara tranquila em todos os universos." },
  { name: "Rei do Wi-Fi", emoji: "📡", rarity: "Supremo", cps: 3520, weight: 0.35, description: "Seu sinal alcança tesouros escondidos em qualquer lugar." },
  { name: "Dragão dos Memes", emoji: "🐲", rarity: "Supremo", cps: 3620, weight: 0.35, description: "Solta memes tão raros que viram moedas na hora." },
  { name: "Buraco Negro Fofinho", emoji: "🕳️", rarity: "Supremo", cps: 3720, weight: 0.35, description: "Engole moedas com carinho e nunca fica satisfeito." },
  { name: "Gelatina Infinita", emoji: "🟣", rarity: "Supremo", cps: 3820, weight: 0.35, description: "Se divide sem parar e cada pedacinho vale uma fortuna." },
  { name: "Lorde do Caos", emoji: "😈", rarity: "Supremo", cps: 3920, weight: 0.35, description: "Bagunça o universo inteiro, mas organiza muito bem as moedas." },
  { name: "Ovo de Outra Dimensão", emoji: "🥚", rarity: "Supremo", cps: 4020, weight: 0.35, description: "Veio de tão longe que até o mistério rende braincoins." },
  { name: "Hamster Cósmico Infinito", emoji: "🐹", rarity: "Supremo", cps: 4120, weight: 0.35, description: "Corre numa rodinha que gira todas as galáxias." },
  { name: "Brainrot Supremo", emoji: "🧠", rarity: "Supremo", cps: 4220, weight: 0.35, description: "A essência definitiva do caos fofo e da renda passiva." },
  { name: "Lenda do Clique", emoji: "👆", rarity: "Supremo", cps: 4320, weight: 0.35, description: "A centésima lenda: cada toque seu virou uma história." },
  ...[
    ["Gato de Óculos", "🐱", "Um felino estudioso que acompanha cada clique."], ["Cachorro Skateiro", "🐶", "Manobra radical, coleção lendária."], ["Panda Astronauta", "🐼", "Explora planetas em busca de ovos raros."], ["Pato Detetive", "🦆", "Resolve mistérios e encontra tesouros."], ["Coelho Ninja", "🐰", "Rápido no salto e mais rápido no tap."],
    ["Capivara de Boné", "🦫", "A mais tranquila de todas as dimensões."], ["Dragão de Chocolate", "🐉", "Cospe calda doce e muita fofura."], ["Polvo Mágico", "🐙", "Seus tentáculos fazem truques incríveis."], ["Raposa Lunar", "🦊", "Passeia pela lua em noites estreladas."], ["Pinguim DJ", "🐧", "Seu remix faz até o gelo dançar."],
    ["Hamster Pirata", "🐹", "Navega atrás do maior tesouro do mar."], ["Tartaruga Cósmica", "🐢", "Carrega uma galáxia inteira no casco."], ["Abelha de Cristal", "🐝", "Brilha enquanto visita flores espaciais."], ["Sapo Mago", "🐸", "Transforma cada clique em uma surpresa."], ["Ganso de Ouro", "🪿", "Protege seu ninho com muita atitude."],
    ["Unicórnio Gelado", "🦄", "Deixa um arco-íris congelado no caminho."], ["Tigre de Lava", "🐯", "Corre por vulcões sem derreter as patas."], ["Coruja Cyber", "🦉", "Enxerga segredos através das telas."], ["Lhama Espacial", "🦙", "Cospe estrelas e viaja sem parar."], ["Jacaré Surfista", "🐊", "Pega ondas gigantes no espaço."],
    ["Corgi de Armadura", "🐕", "Pequeno guardião de grandes tesouros."], ["Baleia de Néon", "🐳", "Canta iluminando oceanos profundos."], ["Morcego Vampiro Doce", "🦇", "Prefere suco de frutas a sustos."], ["Macaco Robótico", "🐵", "Combina bananas com tecnologia avançada."], ["Piranha Dançarina", "🐟", "Nada no ritmo e nunca perde a festa."],
    ["Porquinho Cofre", "🐷", "Guarda os maiores segredos da coleção."], ["Gato Chef", "😺", "Prepara lanches especiais para a turma."], ["Cavalo-marinho Rei", "🐴", "Comanda um reino cheio de corais."], ["Esquilo Relâmpago", "🐿️", "Guarda castanhas na velocidade da luz."], ["Dinossauro Fofo", "🦖", "Um T-Rex pequenino e muito amigável."],
    ["Foca Mágica", "🦭", "Faz malabarismos com pérolas brilhantes."], ["Caracol Ninja", "🐌", "Vai devagar, mas sempre chega ao prêmio."], ["Lobo Arco-íris", "🐺", "Uiva para estrelas de todas as cores."], ["Panda de Ouro", "🐼", "Um tesouro raro que adora bambu."], ["Robô Pipoca", "🤖", "Estoura uma surpresa a cada aventura."],
    ["Dragão de Pijama", "🐲", "Dorme sobre ovos e sonha com aventuras."], ["Girafa Estelar", "🦒", "Alcança constelações com seu longo pescoço."], ["Cacto Musical", "🌵", "Toca melodias sem espetar ninguém."], ["Leão de Diamante", "🦁", "O majestoso guardião da coleção."], ["Fênix de Neon", "🔥", "Renasce brilhando em cores incríveis."]
  ].map(([name, emoji, description], index) => ({ name, emoji, rarity: "Lendário", cps: 0, weight: 0.45, description, unlockAt: 25000 + index * 700 })),
  ...[
    { name: "Arara Aurora", emoji: "🦜", rarity: "Aurora", weight: 0.24, description: "Abre asas de luz e pinta o céu do Petverso." },
    { name: "Gato Prisma", emoji: "🐈‍⬛", rarity: "Prisma", weight: 0.18, description: "Cada passo revela uma cor secreta e uma chuva de moedas." },
    { name: "Dragão Abissal", emoji: "🐲", rarity: "Relíquia", weight: 0.13, description: "Veio de um oceano escondido entre as estrelas." },
    { name: "Raposa das Estrelas", emoji: "🌟", rarity: "Aurora", weight: 0.22, description: "Desenha constelações sempre que salta pelo espaço." },
    { name: "Tartaruga Nebular", emoji: "🐢", rarity: "Prisma", weight: 0.17, description: "Carrega uma nebulosa inteira em seu casco brilhante." },
    { name: "Kraken Dourado", emoji: "🐙", rarity: "Relíquia", weight: 0.12, description: "Seus tentáculos puxam tesouros de galáxias distantes." },
    { name: "Unicórnio de Cristal", emoji: "🦄", rarity: "Aurora", weight: 0.2, description: "Seu trote transforma poeira cósmica em cristais." },
    { name: "Corgi Portal", emoji: "🐕‍🦺", rarity: "Prisma", weight: 0.15, description: "Abre portais para buscar petiscos em outros universos." },
    { name: "Leão Guardião", emoji: "🦁", rarity: "Relíquia", weight: 0.11, description: "Protege os ovos mais raros com uma juba solar." },
    { name: "Fênix Arco-íris", emoji: "🌈", rarity: "Aurora", weight: 0.18, description: "Renasce em sete cores e deixa brilho a cada clique." },
    { name: "Coelho Lunar", emoji: "🐇", rarity: "Prisma", weight: 0.16, description: "Salta de cratera em cratera recolhendo estrelas." },
    { name: "Guardião do Petverso", emoji: "🛡️", rarity: "Relíquia", weight: 0.08, description: "Uma relíquia viva que mantém todos os mundos conectados." }
  ].map((pet) => ({ cps: 0, unlockAt: 0, ...pet })),
  { name: "Cometa L.F.", emoji: "☄️", rarity: "Secreto", cps: 0, clickBonus: 0, weight: 0.01, unlockAt: 100000, description: "Um cometa raríssimo com as iniciais de uma pequena lenda. Dizem que só aparece para quem nunca desiste de clicar." }
];

const clickEffects = [
  { animation: "bounce", particles: ["✨", "⭐", "🪙", "💫"] },
  { animation: "twist", particles: ["🌪️", "💨", "⭐", "🪙"] },
  { animation: "squash", particles: ["💥", "🟡", "✨", "🪙"] },
  { animation: "hop", particles: ["🐾", "🌟", "💫", "🪙"] },
  { animation: "wiggle", particles: ["💖", "✨", "🎵", "🪙"] },
  { animation: "spin", particles: ["🌈", "💎", "⭐", "🪙"] }
];

for (const [index, pet] of pets.entries()) {
  pet.unlockAt = index === 0 ? 0 : Math.round(10 * index ** 1.8);
  pet.clickBonus = Math.max(0, Math.floor(index / 10));
  pet.clickEffect = clickEffects[index % clickEffects.length];
}
pets[pets.length - 1].unlockAt = 100000;

const upgrades = [
  { id: "glove", name: "Luva Turbo", emoji: "🧤", description: "+1 moeda por clique", baseCost: 50, clickBonus: 1, cpsBonus: 0 },
  { id: "auto", name: "Auto-Clicker", emoji: "🤖", description: "Clique manual vale +2 moedas", baseCost: 500, clickBonus: 2, cpsBonus: 0 },
  { id: "coffee", name: "Super Café", emoji: "☕", description: "+2 moedas por clique", baseCost: 180, clickBonus: 2, cpsBonus: 0 },
  { id: "pet-snack", name: "Lanchinho Pet", emoji: "🦴", description: "+1 moeda por clique", baseCost: 650, clickBonus: 1 },
  { id: "gold-glove", name: "Luva Dourada", emoji: "🥊", description: "+5 moedas por clique", baseCost: 700, clickBonus: 5, cpsBonus: 0 },
  { id: "egg-coupon", name: "Cupom de Ovo", emoji: "🎟️", description: "Ovos 8% mais baratos", baseCost: 75, eggDiscount: 0.08 },
  { id: "drum", name: "Bateria Automática", emoji: "🥁", description: "+3 moedas por clique", baseCost: 1200, clickBonus: 3, cpsBonus: 0 },
  { id: "clicker-mouse", name: "Mouse Gamer", emoji: "🖱️", description: "+4 moedas por clique", baseCost: 1000, clickBonus: 4, cpsBonus: 0 },
  { id: "pet-hotel", name: "Hotel dos Pets", emoji: "🏨", description: "+5 moedas por clique", baseCost: 2400, clickBonus: 5 },
  { id: "discount-machine", name: "Máquina de Descontos", emoji: "🏷️", description: "Ovos 12% mais baratos", baseCost: 220, eggDiscount: 0.12 },
  { id: "energy-drink", name: "Energético Galáctico", emoji: "🥤", description: "Multiplica sua força de clique por 1,5", baseCost: 280, clickMultiplier: 1.5 },
  { id: "coin-drone", name: "Drone de Moedas", emoji: "🚁", description: "+10 moedas por clique", baseCost: 5000, clickBonus: 10, cpsBonus: 0 },
  { id: "golden-carrot", name: "Cenoura Dourada", emoji: "🥕", description: "+15 moedas por clique", baseCost: 8000, clickBonus: 15 },
  { id: "mega-click", name: "Mega Tap", emoji: "💥", description: "+15 moedas por clique", baseCost: 600, clickBonus: 15, cpsBonus: 0 },
  { id: "time-machine", name: "Máquina do Tempo", emoji: "⏰", description: "+30 moedas por clique", baseCost: 15000, clickBonus: 30, cpsBonus: 0 },
  { id: "diamond-glove", name: "Luva de Diamante", emoji: "💎", description: "Multiplica sua força de clique por 2", baseCost: 1200, clickMultiplier: 2, cpsBonus: 0 },
  { id: "double-boost", name: "Turbo x2", emoji: "⚡", description: "Cada clique vale x2 por 15 segundos", baseCost: 90, temporaryMultiplier: 2, durationSeconds: 15 },
  { id: "triple-boost", name: "Caos x3", emoji: "💥", description: "Cada clique vale x3 por 10 segundos", baseCost: 225, temporaryMultiplier: 3, durationSeconds: 10 },
  { id: "nova-gauntlet", name: "Manopla Nova", emoji: "🌌", description: "Multiplica a força dos cliques por 2,5", baseCost: 18000, clickMultiplier: 2.5, special: true },
  { id: "petverso-crown", name: "Coroa do Petverso", emoji: "👑", description: "+75 moedas em cada clique", baseCost: 28000, clickBonus: 75, special: true },
  { id: "star-magnet", name: "Ímã de Estrelas", emoji: "🧲", description: "+180 moedas em cada clique", baseCost: 65000, clickBonus: 180, special: true },
  { id: "comet-surge", name: "Rajada de Cometa", emoji: "☄️", description: "Cada clique vale x5 por 12 segundos", baseCost: 4500, temporaryMultiplier: 5, durationSeconds: 12, special: true },
  { id: "galaxy-surge", name: "Explosão Galáctica", emoji: "💫", description: "Cada clique vale x8 por 8 segundos", baseCost: 14000, temporaryMultiplier: 8, durationSeconds: 8, special: true }
];

const achievements = [
  { id: "first-click", name: "Primeiro tap!", description: "Faça seu primeiro clique", emoji: "👆", requirement: (s) => s.totalClicks >= 1 },
  { id: "click-100", name: "Dedinhos turbo", description: "Chegue a 100 cliques", emoji: "⚡", requirement: (s) => s.totalClicks >= 100 },
  { id: "coins-500", name: "Chuva de moedas", description: "Junte 500 braincoins", emoji: "🤑", requirement: (s) => s.coins >= 500 },
  { id: "first-pet", name: "Amigo novo", description: "Choque seu primeiro ovo", emoji: "🐣", requirement: (s) => s.eggsHatched >= 1 },
  { id: "pet-collector", name: "Turma completa", description: "Colecione 5 pets", emoji: "🏆", requirement: (s) => Object.values(s.pets).reduce((sum, count) => sum + count, 0) >= 5 }
];

const defaultState = () => ({
  coins: 0,
  totalClicks: 0,
  clickPower: 1,
  upgrades: Object.fromEntries(upgrades.map((upgrade) => [upgrade.id, 0])),
  boostPurchases: Object.fromEntries(upgrades.filter((upgrade) => upgrade.temporaryMultiplier).map((upgrade) => [upgrade.id, 0])),
  activeBoosts: Object.fromEntries(upgrades.filter((upgrade) => upgrade.temporaryMultiplier).map((upgrade) => [upgrade.id, 0])),
  pets: { "Sapo Meme": 1 },
  selectedPet: "Sapo Meme",
  eggsHatched: 0,
  totalCoinsEarned: 0,
  unlockedAchievements: [],
  savedAt: Date.now()
});

let state = loadState();
let audioContext;
let hatchInProgress = false;
let comboCount = 0;
let lastClickAt = 0;
let petClickAnimationTimer;
let currentMode = "menu";
let timedRun = null;
let pendingFriendChallengeDuration = null;
let timedRunTimer = null;
let timeExpiredPending = false;

const ui = {
  coins: document.getElementById("coin-count"),
  cps: document.getElementById("cps-count"),
  clicks: document.getElementById("click-count"),
  totalClicks: document.getElementById("total-clicks"),
  petCount: document.getElementById("pet-count"),
  level: document.getElementById("player-level"),
  progress: document.getElementById("level-progress"),
  progressLabel: document.getElementById("progress-label"),
  upgradeList: document.getElementById("upgrade-list"),
  collection: document.getElementById("collection-grid"),
  collectionCount: document.getElementById("collection-count"),
  achievements: document.getElementById("achievement-list"),
  eggCost: document.getElementById("egg-cost"),
  hatchButton: document.getElementById("hatch-button"),
  overlay: document.getElementById("hatch-overlay"),
  hatchEgg: document.getElementById("hatch-egg"),
  hatchResult: document.getElementById("hatch-result"),
  hatchModal: document.querySelector(".hatch-modal"),
  toastStack: document.getElementById("toast-stack"),
  mainPet: document.getElementById("main-pet"),
  activePetLabel: document.getElementById("active-pet-label"),
  petDialog: document.getElementById("pet-dialog"),
  petDialogClose: document.getElementById("pet-dialog-close"),
  petDetailArt: document.getElementById("pet-detail-art"),
  petDetailName: document.getElementById("pet-dialog-name"),
  petDetailRarity: document.getElementById("pet-detail-rarity"),
  petDetailDescription: document.getElementById("pet-detail-description"),
  petDetailCps: document.getElementById("pet-detail-cps"),
  petDetailCount: document.getElementById("pet-detail-count"),
  petDetailChance: document.getElementById("pet-detail-chance"),
  petSelectButton: document.getElementById("pet-select-button"),
  timerPanel: document.getElementById("timer-panel"),
  timerLabel: document.getElementById("timer-label"),
  timerProgress: document.getElementById("timer-progress"),
  timerModeName: document.getElementById("timer-mode-name"),
  modeDialog: document.getElementById("mode-dialog"),
  runDialog: document.getElementById("run-dialog"),
  runSummary: document.getElementById("run-summary"),
  modeLabel: document.getElementById("mode-label"),
  openModeButton: document.getElementById("open-mode-button"),
  clickButton: document.getElementById("click-button")
};
ui.comboIndicator = document.getElementById("combo-indicator");

function loadState() {
  const freshState = defaultState();
  try {
    const savedState = JSON.parse(window.localStorage.getItem(SAVE_KEY) || "null");
    if (!savedState || typeof savedState !== "object" || Array.isArray(savedState)) return freshState;

    const savedPets = { ...freshState.pets };
    if (savedState.pets && typeof savedState.pets === "object") {
      for (const pet of pets) {
        const count = Math.floor(finiteNonNegative(savedState.pets[pet.name]));
        if (count > 0) savedPets[pet.name] = Math.max(savedPets[pet.name] || 0, count);
      }
    }

    const savedUpgrades = Object.fromEntries(upgrades.map((upgrade) => [
      upgrade.id,
      Math.floor(finiteNonNegative(savedState.upgrades?.[upgrade.id]))
    ]));
    const savedBoostPurchases = Object.fromEntries(upgrades.filter((upgrade) => upgrade.temporaryMultiplier).map((upgrade) => [
      upgrade.id,
      Math.floor(finiteNonNegative(savedState.boostPurchases?.[upgrade.id]))
    ]));
    const savedBoosts = Object.fromEntries(upgrades.filter((upgrade) => upgrade.temporaryMultiplier).map((upgrade) => [
      upgrade.id,
      finiteNonNegative(savedState.activeBoosts?.[upgrade.id])
    ]));
    const selectedPet = pets.some((pet) => pet.name === savedState.selectedPet && savedPets[pet.name] > 0)
      ? savedState.selectedPet
      : "Sapo Meme";

    return {
      ...freshState,
      coins: finiteNonNegative(savedState.coins),
      totalClicks: Math.floor(finiteNonNegative(savedState.totalClicks)),
      clickPower: Math.max(1, finiteNonNegative(savedState.clickPower)),
      upgrades: savedUpgrades,
      boostPurchases: savedBoostPurchases,
      activeBoosts: savedBoosts,
      pets: savedPets,
      selectedPet,
      eggsHatched: Math.floor(finiteNonNegative(savedState.eggsHatched)),
      totalCoinsEarned: finiteNonNegative(savedState.totalCoinsEarned),
      unlockedAchievements: Array.isArray(savedState.unlockedAchievements)
        ? savedState.unlockedAchievements.filter((id) => achievements.some((achievement) => achievement.id === id))
        : [],
      savedAt: Date.now()
    };
  } catch (error) {
    console.warn("Não foi possível carregar o progresso salvo.", error);
    return freshState;
  }
}

function finiteNonNegative(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

function saveState() {
  if (currentMode !== "normal") return;
  try {
    state.savedAt = Date.now();
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Não foi possível salvar o progresso neste navegador.", error);
  }
}

function getCps() {
  return 0;
}

function getClickPower() {
  const upgradePower = upgrades.reduce(
    (power, upgrade) => power * Math.pow(upgrade.clickMultiplier || 1, state.upgrades[upgrade.id]),
    state.clickPower
  );
  const activePet = pets.find((pet) => pet.name === state.selectedPet);
  return upgradePower + (activePet ? activePet.clickBonus || 0 : 0);
}

function getActiveBoostMultiplier(now = Date.now()) {
  return upgrades.reduce((multiplier, upgrade) => {
    return upgrade.temporaryMultiplier && state.activeBoosts[upgrade.id] > now
      ? multiplier * upgrade.temporaryMultiplier
      : multiplier;
  }, 1);
}

function getComboMultiplier() {
  return comboCount >= 12 ? 3 : comboCount >= 5 ? 2 : 1;
}

function getPetCount() {
  return Object.values(state.pets).reduce((sum, count) => sum + count, 0);
}

function getEggCost() {
  const discount = Math.min(0.65, upgrades.reduce(
    (total, upgrade) => total + state.upgrades[upgrade.id] * (upgrade.eggDiscount || 0),
    0
  ));
  const growingCost = EGG_COST * Math.pow(EGG_COST_GROWTH, state.eggsHatched);
  return Math.max(10, Math.ceil(growingCost * (1 - discount)));
}

function getAvailablePets(clickCount = state.totalClicks) {
  return pets.filter((pet) => pet.unlockAt <= clickCount);
}

function getPetDropChance(pet) {
  const availablePets = getAvailablePets();
  const availableWeight = availablePets.reduce((sum, item) => sum + item.weight, 0);
  const unownedPets = availablePets.filter((item) => !state.pets[item.name]);
  const unownedWeight = unownedPets.reduce((sum, item) => sum + item.weight, 0);
  const petWeight = pet.weight;
  if (!unownedWeight) return petWeight / availableWeight;
  if (state.pets[pet.name]) return (1 - NEW_PET_CHANCE) * petWeight / availableWeight;
  return NEW_PET_CHANCE * petWeight / unownedWeight + (1 - NEW_PET_CHANCE) * petWeight / availableWeight;
}

function formatNumber(number) {
  if (number < 1000) return new Intl.NumberFormat("pt-BR", { maximumFractionDigits: number % 1 ? 1 : 0 }).format(number);
  return new Intl.NumberFormat("pt-BR", { notation: "compact", maximumFractionDigits: 1 }).format(number);
}

function getUpgradeCost(upgrade) {
  const purchaseCount = upgrade.temporaryMultiplier
    ? state.boostPurchases[upgrade.id]
    : state.upgrades[upgrade.id];
  return Math.ceil(upgrade.baseCost * 2 * Math.pow(1.55, purchaseCount));
}

function getLevelInfo() {
  const level = Math.floor(state.totalClicks / 100) + 1;
  return { level, progress: state.totalClicks % 100 };
}

function formatDuration(seconds) {
  if (seconds < 60) return `${seconds} s`;
  if (seconds === 3600) return "1 hora";
  const minutes = seconds / 60;
  return `${minutes} min`;
}

function formatClock(seconds) {
  const remaining = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(remaining / 60);
  const secs = remaining % 60;
  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

function renderTimer() {
  if (currentMode !== "timed" || !timedRun) return;
  const remaining = Math.max(0, (timedRun.deadline - Date.now()) / 1000);
  ui.timerLabel.textContent = formatClock(remaining);
  ui.timerProgress.style.width = `${Math.min(100, (remaining / timedRun.durationSeconds) * 100)}%`;
}

function canPlay() {
  if (currentMode === "normal") return true;
  if (currentMode !== "timed" || !timedRun) return false;
  if (Date.now() < timedRun.deadline) return true;
  const firstExpiredAction = !timeExpiredPending;
  timeExpiredPending = true;
  if (!hatchInProgress) finishTimedRun();
  else if (firstExpiredAction) render();
  return false;
}

function render() {
  const cps = getCps();
  const petCount = getPetCount();
  const levelInfo = getLevelInfo();
  ui.coins.textContent = formatNumber(state.coins);
  ui.cps.textContent = formatNumber(cps);
  ui.clicks.textContent = formatNumber(state.totalClicks);
  ui.totalClicks.textContent = formatNumber(state.totalClicks);
  ui.petCount.textContent = formatNumber(petCount);
  ui.level.textContent = levelInfo.level;
  ui.progress.style.width = `${levelInfo.progress}%`;
  ui.progressLabel.textContent = `${levelInfo.progress} / 100 XP`;
  ui.modeLabel.hidden = currentMode === "menu" || currentMode === "timed" || currentMode === "finished";
  document.getElementById("timer-panel").hidden = currentMode !== "timed";
  ui.openModeButton.hidden = currentMode === "timed" || currentMode === "finished";
  ui.timerModeName.textContent = timedRun
    ? `${timedRun.friendChallenge ? "DESAFIO COM AMIGOS" : "CORRIDA"} · ${formatDuration(timedRun.durationSeconds)}`
    : "CORRIDA CONTRA O TEMPO";
  document.getElementById("timer-panel").classList.toggle("urgent", currentMode === "timed" && timedRun && timedRun.deadline - Date.now() <= 10_000);
  const timerExpired = currentMode === "timed" && timedRun && Date.now() >= timedRun.deadline;
  ui.clickButton.disabled = currentMode === "finished" || currentMode === "menu" || timerExpired;
  ui.hatchButton.disabled = currentMode === "finished" || currentMode === "menu" || timerExpired || hatchInProgress || state.coins < getEggCost();
  ui.eggCost.textContent = formatNumber(getEggCost());
  renderTimer();
  renderCombo();
  renderActivePet();
  renderUpgrades();
  renderCollection();
  renderNextUnlock();
  renderAchievements();
}

function renderUpgrades() {
  ui.upgradeList.replaceChildren();
  for (const upgrade of upgrades) {
    const cost = getUpgradeCost(upgrade);
    const item = document.createElement("div");
    item.className = `upgrade-item${upgrade.special ? " special" : ""}`;
    const icon = document.createElement("span");
    icon.className = "upgrade-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = upgrade.emoji;
    const copy = document.createElement("div");
    copy.className = "upgrade-copy";
    const name = document.createElement("div");
    name.className = "upgrade-name";
    name.textContent = upgrade.name;
    const description = document.createElement("div");
    description.className = "upgrade-description";
    description.textContent = upgrade.description;
    const level = document.createElement("div");
    level.className = "upgrade-level";
    level.id = `upgrade-level-${upgrade.id}`;
    level.textContent = upgrade.temporaryMultiplier
      ? `Compras: ${state.boostPurchases[upgrade.id]}`
      : `Nível ${state.upgrades[upgrade.id]}`;
    const button = document.createElement("button");
    button.className = "upgrade-buy";
    button.type = "button";
    button.disabled = currentMode === "finished" || currentMode === "menu" ||
      (currentMode === "timed" && timedRun && Date.now() >= timedRun.deadline) || state.coins < cost;
    button.setAttribute("aria-label", `${upgrade.temporaryMultiplier ? "Ativar" : "Comprar"} ${upgrade.name} por ${formatNumber(cost)} moedas`);
    button.innerHTML = `${upgrade.temporaryMultiplier ? "ATIVAR" : "COMPRAR"}<span>🪙 ${formatNumber(cost)}</span>`;
    button.addEventListener("click", () => buyUpgrade(upgrade.id));
    copy.append(name, description, level);
    item.append(icon, copy, button);
    ui.upgradeList.append(item);
  }
  renderBoostTimers();
}

function renderBoostTimers() {
  const now = Date.now();
  for (const upgrade of upgrades.filter((item) => item.temporaryMultiplier)) {
    const label = document.getElementById(`upgrade-level-${upgrade.id}`);
    if (!label) continue;
    const remainingSeconds = Math.ceil((state.activeBoosts[upgrade.id] - now) / 1000);
    const text = remainingSeconds > 0
      ? `Ativo: ${remainingSeconds}s · compras: ${state.boostPurchases[upgrade.id]}`
      : `Compras: ${state.boostPurchases[upgrade.id]}`;
    if (label.textContent !== text) label.textContent = text;
  }
}

function renderCombo() {
  const multiplier = getActiveBoostMultiplier() * getComboMultiplier();
  ui.comboIndicator.textContent = `⚡ x${formatNumber(multiplier)}${comboCount >= 5 ? ` · COMBO ${comboCount}` : ` · ${comboCount}/5 taps`}`;
  ui.comboIndicator.classList.toggle("combo-boosted", multiplier > 1);
}

function renderCollection() {
  ui.collection.replaceChildren();
  const count = getPetCount();
  const ownedPets = pets.filter((pet) => state.pets[pet.name] > 0);
  const uniqueCount = ownedPets.length;
  ui.collectionCount.textContent = `${count} ${count === 1 ? "pet" : "pets"} · ${uniqueCount}/${pets.length} espécies`;
  if (ownedPets.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-collection";
    empty.innerHTML = "<span aria-hidden=\"true\">🫣</span><p>Seus pets vão aparecer aqui!</p><small>Choque um ovo para começar</small>";
    ui.collection.append(empty);
  }
  for (const pet of ownedPets) {
    const active = state.selectedPet === pet.name;
    const card = document.createElement("button");
    card.className = `pet-card${active ? " active" : ""}`;
    card.type = "button";
    card.dataset.petName = pet.name;
    card.disabled = currentMode === "finished" || currentMode === "menu" ||
      (currentMode === "timed" && timedRun && Date.now() >= timedRun.deadline);
    card.setAttribute("aria-label", `${pet.name}, ${pet.rarity}, mais ${formatNumber(pet.clickBonus || 0)} moedas por clique${active ? ", pet ativo" : ""}. Ver detalhes`);
    const emoji = document.createElement("span");
    emoji.className = "pet-card-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = pet.emoji;
    const copy = document.createElement("div");
    copy.className = "pet-card-copy";
    const name = document.createElement("div");
    name.className = "pet-card-name";
    name.textContent = pet.name;
    const rarity = document.createElement("div");
    rarity.className = `pet-card-rarity ${getRarityClass(pet)}`;
    rarity.textContent = `${pet.rarity} · +${formatNumber(pet.clickBonus || 0)} por clique`;
    const countBadge = document.createElement("span");
    countBadge.className = "pet-card-count";
    countBadge.textContent = `×${state.pets[pet.name]}`;
    const activeBadge = document.createElement("span");
    activeBadge.className = "pet-card-active";
    activeBadge.textContent = active ? "ATIVO" : "VER";
    copy.append(name, rarity);
    card.append(emoji, copy, countBadge, activeBadge);
    card.addEventListener("click", () => openPetDetails(pet.name));
    ui.collection.append(card);
  }
  const availablePets = getAvailablePets().filter((pet) => !state.pets[pet.name]);
  for (const pet of availablePets) {
    const card = document.createElement("div");
    card.className = `pet-card available ${getRarityClass(pet)}`;
    card.setAttribute("aria-label", `${pet.name}, ${pet.rarity}, disponível nos ovos`);
    const icon = document.createElement("span");
    icon.className = "pet-card-emoji";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = pet.emoji;
    const copy = document.createElement("div");
    copy.className = "pet-card-copy";
    const name = document.createElement("div");
    name.className = "pet-card-name";
    name.textContent = pet.name;
    const rarity = document.createElement("div");
    rarity.className = `pet-card-rarity ${getRarityClass(pet)}`;
    rarity.textContent = `${pet.rarity} · Disponível nos ovos`;
    copy.append(name, rarity);
    card.append(icon, copy);
    ui.collection.append(card);
  }
  for (const pet of pets.filter((item) => item.unlockAt > state.totalClicks)) {
    const card = document.createElement("div");
    card.className = `pet-card locked ${getRarityClass(pet)}`;
    card.setAttribute("aria-label", `${pet.rarity} bloqueado, desbloqueia em ${formatNumber(pet.unlockAt)} cliques`);
    const icon = document.createElement("span");
    icon.className = "pet-card-emoji";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "🔒";
    const copy = document.createElement("div");
    copy.className = "pet-card-copy";
    const name = document.createElement("div");
    name.className = "pet-card-name";
    name.textContent = "Pet misterioso";
    const rarity = document.createElement("div");
    rarity.className = `pet-card-rarity ${getRarityClass(pet)}`;
    rarity.textContent = `${pet.rarity} · ${formatNumber(pet.unlockAt - state.totalClicks)} cliques`;
    copy.append(name, rarity);
    card.append(icon, copy);
    ui.collection.append(card);
  }
}

function renderNextUnlock() {
  const nextPet = pets.find((pet) => pet.unlockAt > state.totalClicks);
  const panel = document.getElementById("next-unlock");
  const label = document.getElementById("next-unlock-label");
  const name = document.getElementById("next-unlock-name");
  const rarity = document.getElementById("next-unlock-rarity");
  const progress = document.getElementById("next-unlock-progress");
  if (!nextPet) {
    panel.hidden = true;
    return;
  }
  const previousMilestone = pets.reduce((latest, pet) => pet.unlockAt <= state.totalClicks ? Math.max(latest, pet.unlockAt) : latest, 0);
  const range = nextPet.unlockAt - previousMilestone;
  const earned = state.totalClicks - previousMilestone;
  panel.hidden = false;
  label.textContent = `${formatNumber(nextPet.unlockAt - state.totalClicks)} cliques para desbloquear`;
  name.textContent = nextPet.name;
  rarity.textContent = nextPet.rarity;
  progress.style.width = `${Math.min(100, (earned / range) * 100)}%`;
}

function renderActivePet() {
  const pet = pets.find((item) => item.name === state.selectedPet);
  const petButton = ui.mainPet.parentElement;
  ui.mainPet.textContent = pet ? pet.emoji : "🐸";
  ui.activePetLabel.textContent = pet ? `${pet.name} · ${pet.rarity}` : "Pet inicial";
  petButton.dataset.clickAnimation = pet?.clickEffect.animation || "bounce";
  petButton.setAttribute(
    "aria-label",
    `Clique para ganhar braincoins com ${pet ? pet.name : "seu pet inicial"}`
  );
}

let petDialogReturnPetName;

function openPetDetails(petName) {
  const pet = pets.find((item) => item.name === petName && state.pets[item.name] > 0);
  if (!pet) return;
  petDialogReturnPetName = pet.name;
  ui.petDetailArt.textContent = pet.emoji;
  ui.petDetailName.textContent = pet.name;
  ui.petDetailRarity.textContent = pet.rarity;
  ui.petDetailRarity.className = `pet-detail-rarity ${getRarityClass(pet)}`;
  ui.petDetailDescription.textContent = pet.description;
  ui.petDetailCps.textContent = `+${formatNumber(pet.clickBonus || 0)} por clique`;
  ui.petDetailCount.textContent = `×${state.pets[pet.name]}`;
  ui.petDetailChance.textContent = `${formatNumber(getPetDropChance(pet) * 100)}%`;
  const active = state.selectedPet === pet.name;
  ui.petSelectButton.textContent = active ? "✓ Já está selecionado" : "Escolher para clicar";
  ui.petSelectButton.disabled = active;
  ui.petSelectButton.dataset.petName = pet.name;
  ui.petDialog.showModal();
}

function getRarityClass(pet) {
  return pet.rarity.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function selectPet(petName) {
  if (!canPlay()) return;
  const pet = pets.find((item) => item.name === petName && state.pets[item.name] > 0);
  if (!pet) return;
  state.selectedPet = pet.name;
  saveState();
  render();
  playTone(620, 0.1, "sine");
  showToast(`${pet.emoji} ${pet.name} agora é seu pet de clique!`);
  ui.petDialog.close();
  document.getElementById("click-button").focus();
}

function renderAchievements() {
  ui.achievements.replaceChildren();
  for (const achievement of achievements) {
    const unlocked = state.unlockedAchievements.includes(achievement.id);
    const item = document.createElement("div");
    item.className = `achievement-item${unlocked ? " unlocked" : ""}`;
    const icon = document.createElement("span");
    icon.className = "achievement-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = achievement.emoji;
    const copy = document.createElement("div");
    copy.className = "achievement-copy";
    const name = document.createElement("div");
    name.className = "achievement-name";
    name.textContent = achievement.name;
    const description = document.createElement("div");
    description.className = "achievement-description";
    description.textContent = achievement.description;
    const status = document.createElement("span");
    status.className = "achievement-status";
    status.textContent = unlocked ? "FEITA!" : "BLOQ.";
    copy.append(name, description);
    item.append(icon, copy, status);
    ui.achievements.append(item);
  }
}

function buyUpgrade(id) {
  if (!canPlay()) return;
  const upgrade = upgrades.find((item) => item.id === id);
  if (!upgrade) return;
  const cost = getUpgradeCost(upgrade);
  if (state.coins < cost) return;
  state.coins -= cost;
  if (upgrade.temporaryMultiplier) {
    state.boostPurchases[id] += 1;
    state.activeBoosts[id] = Math.max(Date.now(), state.activeBoosts[id]) + upgrade.durationSeconds * 1000;
    showToast(`${upgrade.emoji} ${upgrade.name} ativado por ${upgrade.durationSeconds}s!`);
  } else {
    state.upgrades[id] += 1;
    state.clickPower += upgrade.clickBonus || 0;
    showToast(`${upgrade.emoji} ${upgrade.name} comprado!`);
  }
  playTone(540, 0.08, "sine");
  renderCombo();
  checkAchievements();
  saveState();
  render();
}

function handleClick(event) {
  if (!canPlay()) return;
  const now = Date.now();
  comboCount = now - lastClickAt <= COMBO_WINDOW_MS ? comboCount + 1 : 1;
  lastClickAt = now;
  const previousClicks = state.totalClicks;
  const clickMultiplier = getActiveBoostMultiplier(now) * getComboMultiplier();
  const clickReward = getClickPower() * clickMultiplier;
  const activePet = pets.find((pet) => pet.name === state.selectedPet);
  state.coins += clickReward;
  state.totalCoinsEarned += clickReward;
  state.totalClicks += 1;
  announcePetUnlock(previousClicks, state.totalClicks);
  const button = event.currentTarget;
  button.dataset.clickAnimation = activePet?.clickEffect.animation || "bounce";
  button.classList.remove("is-clicked");
  void button.offsetWidth;
  button.classList.add("is-clicked");
  button.classList.toggle("boosted", clickMultiplier > 1);
  window.clearTimeout(petClickAnimationTimer);
  petClickAnimationTimer = window.setTimeout(() => button.classList.remove("is-clicked"), 520);
  createFloatingCoin(event, `+${formatNumber(clickReward)}${clickMultiplier > 1 ? ` · x${formatNumber(clickMultiplier)}` : ""}`);
  createClickParticles(event, activePet?.clickEffect || clickEffects[0]);
  window.setTimeout(() => {
    if (lastClickAt !== now) return;
    comboCount = 0;
    button.classList.remove("boosted");
    renderCombo();
  }, COMBO_WINDOW_MS + 25);
  playTone(380 + Math.random() * 160, 0.045, "triangle", 0.035);
  if (navigator.vibrate) navigator.vibrate(8);
  checkAchievements();
  saveState();
  render();
}

function createClickParticles(event, clickEffect) {
  const zone = document.querySelector(".click-zone");
  const zoneRect = zone.getBoundingClientRect();
  const x = event.clientX || zoneRect.left + zoneRect.width / 2;
  const y = event.clientY || zoneRect.top + zoneRect.height / 2;
  for (const [index, emoji] of clickEffect.particles.entries()) {
    const particle = document.createElement("span");
    particle.className = "click-particle";
    particle.setAttribute("aria-hidden", "true");
    particle.textContent = emoji;
    particle.style.left = `${Math.min(Math.max(x - zoneRect.left, 24), zoneRect.width - 24)}px`;
    particle.style.top = `${Math.max(y - zoneRect.top - 12, 48)}px`;
    particle.style.setProperty("--particle-x", `${Math.cos(index * Math.PI / 2) * 48}px`);
    particle.style.setProperty("--particle-y", `${Math.sin(index * Math.PI / 2) * 48 - 18}px`);
    zone.append(particle);
    window.setTimeout(() => particle.remove(), 700);
  }
}

function createFloatingCoin(event, text) {
  const zone = document.querySelector(".click-zone");
  const zoneRect = zone.getBoundingClientRect();
  const x = event.clientX || zoneRect.left + zoneRect.width / 2;
  const y = event.clientY || zoneRect.top + zoneRect.height / 2;
  const float = document.createElement("span");
  float.className = "float-coin";
  float.setAttribute("aria-hidden", "true");
  float.textContent = text;
  float.style.left = `${Math.min(Math.max(x - zoneRect.left, 24), zoneRect.width - 24)}px`;
  float.style.top = `${Math.max(y - zoneRect.top - 12, 48)}px`;
  zone.append(float);
  window.setTimeout(() => float.remove(), 850);
}

function hatchPet() {
  const cost = getEggCost();
  if (!canPlay() || hatchInProgress || state.coins < cost) return;
  state.coins -= cost;
  hatchInProgress = true;
  ui.overlay.classList.add("visible");
  ui.overlay.setAttribute("aria-hidden", "false");
  ui.hatchEgg.classList.remove("revealed");
  ui.hatchEgg.textContent = "🥚";
  ui.hatchResult.textContent = "O que será que vem aí?";
  ui.hatchModal.classList.remove("show-result");
  playTone(280, 0.11, "sine");
  render();

  window.setTimeout(() => {
    const pet = pickPet();
    state.eggsHatched += 1;
    state.pets[pet.name] = (state.pets[pet.name] || 0) + 1;
    if (!state.selectedPet) state.selectedPet = pet.name;
    ui.hatchEgg.textContent = pet.emoji;
    ui.hatchEgg.classList.add("revealed");
    ui.hatchResult.textContent = `${pet.name}! (${pet.rarity}) +${formatNumber(pet.clickBonus || 0)} moedas por clique`;
    ui.hatchModal.classList.add("show-result");
    playTone(["Lendário", "Mítico", "Divino"].includes(pet.rarity) ? 880 : 660, 0.2, "sine");
    if (pet.name === "Cometa L.F.") {
      ui.hatchResult.textContent = "☄️ COMETA L.F.! Você encontrou o segredo mais raro da coleção!";
      showToast("☄️ Incrível! Você encontrou o Cometa L.F., o pet secreto mais raro!", true);
    } else {
      showToast(`${pet.emoji} Você chocou ${pet.name}!`);
    }
    checkAchievements();
    saveState();
    render();
    window.setTimeout(() => {
      ui.overlay.classList.remove("visible");
      ui.overlay.setAttribute("aria-hidden", "true");
      hatchInProgress = false;
      render();
      if (timeExpiredPending || (currentMode === "timed" && Date.now() >= timedRun.deadline)) {
        finishTimedRun();
      }
    }, 1500);
  }, 1150);
}

function pickPet() {
  const availablePets = getAvailablePets();
  const unownedPets = availablePets.filter((pet) => !state.pets[pet.name]);
  const pool = unownedPets.length && Math.random() < NEW_PET_CHANCE ? unownedPets : availablePets;
  const totalWeight = pool.reduce((sum, pet) => sum + pet.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const pet of pool) {
    roll -= pet.weight;
    if (roll < 0) return pet;
  }
  return pets[0];
}

function announcePetUnlock(previousClicks, currentClicks) {
  const newlyUnlocked = pets.find((pet) => pet.unlockAt > previousClicks && pet.unlockAt <= currentClicks);
  if (!newlyUnlocked) return false;
  showToast(`🔓 Novo pet disponível nos ovos: ${newlyUnlocked.name} (${newlyUnlocked.rarity})!`);
  playTone(740, 0.16, "sine");
  return true;
}

function checkAchievements() {
  let changed = false;
  for (const achievement of achievements) {
    if (!state.unlockedAchievements.includes(achievement.id) && achievement.requirement(state)) {
      state.unlockedAchievements.push(achievement.id);
      showToast(`🏆 Conquista desbloqueada: ${achievement.name}!`, true);
      playTone(760, 0.2, "sine");
      changed = true;
    }
  }
  if (changed) renderAchievements();
}

function showToast(message, achievement = false) {
  const toast = document.createElement("div");
  toast.className = `toast${achievement ? " achievement-toast" : ""}`;
  toast.textContent = message;
  ui.toastStack.append(toast);
  window.setTimeout(() => toast.remove(), 3200);
}

function startNormalMode() {
  currentMode = "normal";
  timedRun = null;
  timeExpiredPending = false;
  state = loadState();
  applyOfflineEarnings();
  render();
  ui.modeDialog.close();
}

function startTimedRun(durationSeconds, { friendChallenge = false, challengeUrl = null } = {}) {
  if (!TIMED_RUN_DURATIONS.includes(durationSeconds)) return;
  if (ui.runDialog.open) ui.runDialog.close();
  state = defaultState();
  currentMode = "timed";
  hatchInProgress = false;
  timeExpiredPending = false;
  timedRun = {
    durationSeconds,
    friendChallenge,
    challengeUrl,
    startedAt: Date.now(),
    deadline: Date.now() + durationSeconds * 1000
  };
  render();
  ui.modeDialog.close();
  renderTimer();
}

async function createFriendChallenge(durationSeconds) {
  if (!TIMED_RUN_DURATIONS.includes(durationSeconds)) return;
  const challengeUrl = new URL(window.location.href);
  challengeUrl.searchParams.set("desafio", String(durationSeconds));
  challengeUrl.hash = "";
  const invite = `🏆 DESAFIO PETVERSO! Temos ${formatDuration(durationSeconds)} para juntar o máximo de moedas. Quem fizer mais vence! Aceite o desafio:`;
  await shareMessage(invite, "Desafio com amigos no Petverso", "📋 Convite copiado! Envie para seus amigos.", challengeUrl.href);
  startTimedRun(durationSeconds, { friendChallenge: true, challengeUrl: challengeUrl.href });
}

function setupIncomingFriendChallenge() {
  const requestedDuration = Number(new URLSearchParams(window.location.search).get("desafio"));
  if (!TIMED_RUN_DURATIONS.includes(requestedDuration)) return;
  pendingFriendChallengeDuration = requestedDuration;
  document.getElementById("friend-challenge-invite-text").textContent =
    `Seu amigo chamou você para uma corrida de ${formatDuration(requestedDuration)}. Junte mais moedas para vencer!`;
  document.getElementById("friend-challenge-invite").hidden = false;
}

function openModeMenu() {
  if (currentMode === "timed") return;
  if (currentMode === "normal") saveState();
  if (ui.runDialog.open) ui.runDialog.close();
  if (ui.petDialog.open) ui.petDialog.close();
  currentMode = "menu";
  timedRun = null;
  timeExpiredPending = false;
  state = loadState();
  render();
  if (!ui.modeDialog.open) ui.modeDialog.showModal();
}

function finishTimedRun() {
  if (currentMode !== "timed" || !timedRun || hatchInProgress) {
    timeExpiredPending = true;
    return;
  }
  currentMode = "finished";
  timeExpiredPending = false;
  ui.timerLabel.textContent = "0:00";
  ui.timerProgress.style.width = "0%";
  if (ui.petDialog.open) ui.petDialog.close();
  render();

  const uniquePets = pets.filter((pet) => state.pets[pet.name] > 0).length;
  const upgradesBought = Object.values(state.upgrades).reduce((total, level) => total + level, 0);
  const results = [
    { emoji: "🪙", label: "Moedas coletadas", value: formatNumber(state.totalCoinsEarned) },
    { emoji: "👆", label: "Cliques", value: formatNumber(state.totalClicks) },
    { emoji: "🥚", label: "Ovos chocados", value: formatNumber(state.eggsHatched) },
    { emoji: "🐾", label: "Pets únicos", value: `${uniquePets}/${pets.length}` },
    { emoji: "🛍️", label: "Upgrades comprados", value: formatNumber(upgradesBought) },
    { emoji: "⚡", label: "Bônus por clique", value: `+${formatNumber(getClickPower())}` }
  ];
  ui.runSummary.replaceChildren();
  for (const result of results) {
    const item = document.createElement("div");
    item.className = "run-summary-item";
    const icon = document.createElement("span");
    icon.className = "run-summary-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = result.emoji;
    const copy = document.createElement("span");
    copy.className = "run-summary-copy";
    const label = document.createElement("small");
    label.textContent = result.label;
    const value = document.createElement("strong");
    value.textContent = result.value;
    copy.append(label, value);
    item.append(icon, copy);
    ui.runSummary.append(item);
  }
  document.getElementById("run-result-subtitle").textContent =
    timedRun.friendChallenge
      ? `Desafio de ${formatDuration(timedRun.durationSeconds)} concluído! Compartilhe o resultado no grupo e compare as moedas.`
      : `Corrida de ${formatDuration(timedRun.durationSeconds)} concluída. Quer tentar bater esse recorde?`;
  document.getElementById("retry-run-button").textContent =
    `${timedRun.friendChallenge ? "🏆 Tentar de novo" : "🏁 Correr de novo"} · ${formatDuration(timedRun.durationSeconds)}`;
  ui.runDialog.showModal();
}

function updateTimedRun() {
  if (currentMode !== "timed" || !timedRun) return;
  renderTimer();
  if (Date.now() >= timedRun.deadline) {
    if (!timeExpiredPending) {
      timeExpiredPending = true;
      if (hatchInProgress) render();
    }
    if (!hatchInProgress) finishTimedRun();
  }
}

function getTimedShareMessage() {
  const secretFound = state.pets["Cometa L.F."] > 0;
  if (timedRun.friendChallenge) {
    return `🏆 Resultado do desafio Petverso (${formatDuration(timedRun.durationSeconds)}): fiz ${formatNumber(state.totalClicks)} cliques e juntei ${formatNumber(state.totalCoinsEarned)} moedas${secretFound ? ", além de encontrar o raríssimo Cometa L.F. ☄️" : ""}! Quem juntar mais moedas vence. Sua vez:`;
  }
  return `🏁 Minha corrida no Petverso (${formatDuration(timedRun.durationSeconds)})! Fiz ${formatNumber(state.totalClicks)} cliques, juntei ${formatNumber(state.totalCoinsEarned)} moedas e coletei ${pets.filter((pet) => state.pets[pet.name] > 0).length} pets únicos${secretFound ? ", incluindo o raríssimo Cometa L.F. ☄️" : ". Ainda estou caçando o Cometa L.F. ☄️"} Você consegue superar? ${window.location.href}`;
}

function playTone(frequency, duration, waveform, volume = 0.07) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioContext = audioContext || new AudioContextClass();
    if (audioContext.state === "suspended") audioContext.resume();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = waveform;
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    gain.gain.setValueAtTime(volume, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
  } catch (error) {
    console.error("Não foi possível reproduzir o efeito sonoro.", error);
  }
}

async function shareRecord() {
  const best = formatNumber(Math.floor(state.coins));
  const secretFound = state.pets["Cometa L.F."] > 0;
  const message = `Joguei Petverso! 🪐 Tenho ${best} braincoins, ${getPetCount()} pets e ${secretFound ? "encontrei o raríssimo Cometa L.F.! ☄️" : "ainda estou caçando o Cometa L.F. secreto ☄️"} Consegue superar meu recorde? ${window.location.href}`;
  await shareMessage(message, "Meu recorde no Petverso");
}

async function shareTimedRecord() {
  if (!timedRun || currentMode !== "finished") return;
  await shareMessage(
    getTimedShareMessage(),
    timedRun.friendChallenge ? "Resultado do desafio Petverso" : "Minha corrida no Petverso",
    undefined,
    timedRun.friendChallenge ? timedRun.challengeUrl || window.location.href : null
  );
}

async function shareMessage(message, title, copiedNotice = "📋 Recorde copiado! Manda no grupo!", shareUrl = null) {
  const copiedText = shareUrl ? `${message} ${shareUrl}` : message;
  try {
    if (navigator.share) {
      const shareData = { title, text: message };
      if (shareUrl) shareData.url = shareUrl;
      await navigator.share(shareData);
      return;
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      console.error("Não foi possível compartilhar o recorde.", error);
    } else if (!shareUrl) {
      return;
    }
  }
  await copyShareText(copiedText, title, copiedNotice);
}

async function copyShareText(text, title, copiedNotice) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      showToast(copiedNotice);
      return;
    }
  } catch (error) {
    console.info("A cópia automática não está disponível; exibindo o texto para cópia manual.", error);
  }

  const temporaryField = document.createElement("textarea");
  temporaryField.value = text;
  temporaryField.style.position = "fixed";
  temporaryField.style.opacity = "0";
  document.body.append(temporaryField);
  temporaryField.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  temporaryField.remove();
  if (copied) {
    showToast(copiedNotice);
    return;
  }
  await openShareCopyDialog(text, title);
}

function openShareCopyDialog(text, title) {
  const dialog = document.getElementById("copy-dialog");
  const field = document.getElementById("copy-dialog-text");
  document.getElementById("copy-dialog-title").textContent = title || "Envie para seus amigos";
  document.getElementById("copy-dialog-hint").textContent =
    "O texto está selecionado. Copie e cole na conversa dos seus amigos.";
  field.value = text;
  dialog.showModal();
  window.requestAnimationFrame(() => {
    field.focus();
    field.select();
  });
  return new Promise((resolve) => dialog.addEventListener("close", resolve, { once: true }));
}

async function copyShareDialogText() {
  const dialog = document.getElementById("copy-dialog");
  const field = document.getElementById("copy-dialog-text");
  const hint = document.getElementById("copy-dialog-hint");
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(field.value);
      showToast("📋 Texto copiado! Agora é só enviar.");
      dialog.close();
      return;
    }
  } catch (error) {
    console.info("A cópia automática ainda não está disponível.", error);
  }

  field.focus();
  field.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  if (copied) {
    showToast("📋 Texto copiado! Agora é só enviar.");
    dialog.close();
    return;
  }
  hint.textContent = "Selecione o texto acima e use Copiar no menu do aparelho ou Ctrl+C.";
}

function unregisterOldMonetagServiceWorker() {
  if (!("serviceWorker" in navigator)) return;

  const oldWorkerUrl = new URL("./sw.js", window.location.href).href;
  navigator.serviceWorker.getRegistrations()
    .then((registrations) => registrations
      .filter((registration) => [registration.active, registration.waiting, registration.installing]
        .some((worker) => worker && worker.scriptURL === oldWorkerUrl))
      .forEach((registration) => registration.unregister()))
    .catch((error) => console.error("Não foi possível remover o service worker antigo.", error));
}

function applyOfflineEarnings() {
  // Nenhuma moeda é concedida pelo tempo fora do jogo.
}

document.getElementById("normal-mode-button").addEventListener("click", startNormalMode);
document.querySelectorAll(".duration-options [data-duration]").forEach((button) => {
  button.addEventListener("click", () => startTimedRun(Number(button.dataset.duration)));
});
document.querySelectorAll("[data-challenge-duration]").forEach((button) => {
  button.addEventListener("click", () => createFriendChallenge(Number(button.dataset.challengeDuration)));
});
document.getElementById("accept-friend-challenge").addEventListener("click", () => {
  if (pendingFriendChallengeDuration) {
    startTimedRun(pendingFriendChallengeDuration, {
      friendChallenge: true,
      challengeUrl: window.location.href
    });
  }
});
ui.openModeButton.addEventListener("click", openModeMenu);
document.getElementById("share-run-button").addEventListener("click", shareTimedRecord);
document.getElementById("copy-dialog-copy").addEventListener("click", copyShareDialogText);
document.getElementById("copy-dialog-close").addEventListener("click", () => {
  document.getElementById("copy-dialog").close();
});
document.getElementById("retry-run-button").addEventListener("click", () => {
  if (timedRun) {
    startTimedRun(timedRun.durationSeconds, {
      friendChallenge: timedRun.friendChallenge,
      challengeUrl: timedRun.challengeUrl
    });
  }
});
document.getElementById("run-menu-button").addEventListener("click", openModeMenu);
ui.runDialog.addEventListener("cancel", (event) => event.preventDefault());
ui.modeDialog.addEventListener("cancel", (event) => event.preventDefault());

document.getElementById("click-button").addEventListener("click", handleClick);
ui.hatchButton.addEventListener("click", hatchPet);
document.getElementById("share-button").addEventListener("click", shareRecord);
ui.petDialogClose.addEventListener("click", () => ui.petDialog.close());
ui.petSelectButton.addEventListener("click", () => selectPet(ui.petSelectButton.dataset.petName));
ui.petDialog.addEventListener("click", (event) => {
  if (event.target === ui.petDialog) ui.petDialog.close();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && ui.petDialog.open) ui.petDialog.close();
});
ui.petDialog.addEventListener("close", () => {
  const selectedCard = [...ui.collection.querySelectorAll(".pet-card[data-pet-name]")]
    .find((card) => card.dataset.petName === petDialogReturnPetName);
  if (selectedCard) selectedCard.focus();
  petDialogReturnPetName = null;
});

render();
unregisterOldMonetagServiceWorker();
setupIncomingFriendChallenge();
ui.modeDialog.showModal();
window.addEventListener("pagehide", saveState);

window.setInterval(updateTimedRun, 200);
window.setInterval(() => {
  renderBoostTimers();
  renderCombo();
}, 1000);

