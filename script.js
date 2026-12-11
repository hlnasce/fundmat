"use strict";

/* =====================================================
   DUELO MATEMÁTICO - script.js
   ===================================================== */

/* =====================================================
   1. CONFIGURAÇÕES DO JOGO
   Cada jogador responde TOTAL_PERGUNTAS / 2 perguntas
   (com 6 perguntas, cada um responde 3). Vence quem
   acertar mais; se empatar, vence quem somar mais pontos.
   Use sempre um número PAR em TOTAL_PERGUNTAS.
   ===================================================== */
const TOTAL_PERGUNTAS = 6;        // perguntas por partida (número par)
const TEMPO_POR_PERGUNTA = 90;    // segundos para responder cada questão
const META_ACERTOS = 3;           // máximo de acertos por jogador (mostrado no placar)
const PERGUNTAS_ESPERADAS = 100;  // tamanho esperado do banco
const CHAVE_HISTORICO = "duelo-matematico-historico";
const CHAVE_RANKING = "duelo-matematico-ranking";

/* =====================================================
   2. BANCO DE PERGUNTAS (100 perguntas)
   Campos: id, ano, enunciado, resposta, pontos.
   Campos opcionais:
   - opcoes: alternativas erradas (a resposta correta é incluída
     automaticamente, uma única vez) para usar botões.
   - aceitas: outras formas de escrever a resposta correta.
   ===================================================== */
const BANCO_DE_PERGUNTAS = [
  // ---------- 6º ano (IDs 1 a 34) ----------
  { id: 1, ano: 6, enunciado: "Quanto é 36+27?", resposta: "63", pontos: 10 },
  { id: 2, ano: 6, enunciado: "Quanto é 100−48?", resposta: "52", pontos: 12 },
  { id: 3, ano: 6, enunciado: "Quanto é 7×8?", resposta: "56", pontos: 14 },
  { id: 4, ano: 6, enunciado: "Quanto é 72÷9?", resposta: "8", pontos: 16 },
  { id: 5, ano: 6, enunciado: "Qual é o dobro de 35?", resposta: "70", pontos: 18 },
  { id: 6, ano: 6, enunciado: "Qual é a metade de 86?", resposta: "43", pontos: 20 },
  { id: 7, ano: 6, enunciado: "Qual é o valor de 3²?", resposta: "9", pontos: 22 },
  { id: 8, ano: 6, enunciado: "Qual é o valor de 2⁵?", resposta: "32", pontos: 24 },
  { id: 9, ano: 6, enunciado: "Quanto é 12+14?", resposta: "26", pontos: 26 },
  { id: 10, ano: 6, enunciado: "Quanto é 3/5 de 20?", resposta: "12", pontos: 28 },
  { id: 11, ano: 6, enunciado: "Qual fração é equivalente a 1/2: 2/4 ou 2/3?", resposta: "2/4", pontos: 30, opcoes: ["2/4", "2/3"] },
  { id: 12, ano: 6, enunciado: "Quanto é 0,7+0,5?", resposta: "1,2", pontos: 32 },
  { id: 13, ano: 6, enunciado: "Quanto é 4,8−1,3?", resposta: "3,5", pontos: 34 },
  { id: 14, ano: 6, enunciado: "Quanto é 2,5×4?", resposta: "10", pontos: 36 },
  { id: 15, ano: 6, enunciado: "Quanto é 9,6÷3?", resposta: "3,2", pontos: 38 },
  { id: 16, ano: 6, enunciado: "Um retângulo tem lados de 8 cm e 5 cm. Qual é seu perímetro?", resposta: "26 cm", pontos: 40 },
  { id: 17, ano: 6, enunciado: "Um quadrado tem lado de 6 cm. Qual é sua área?", resposta: "36 cm²", pontos: 42 },
  { id: 18, ano: 6, enunciado: "Quantos minutos há em 2 horas e meia?", resposta: "150", pontos: 44 },
  { id: 19, ano: 6, enunciado: "Quantos centímetros há em 3 metros?", resposta: "300", pontos: 46 },
  { id: 20, ano: 6, enunciado: "Qual é o menor múltiplo comum de 4 e 6?", resposta: "12", pontos: 48 },
  { id: 21, ano: 6, enunciado: "Qual é o maior divisor comum de 18 e 24?", resposta: "6", pontos: 50 },
  { id: 22, ano: 6, enunciado: "45 é divisível por 5?", resposta: "Sim", pontos: 52, opcoes: ["Sim", "Não"] },
  { id: 23, ano: 6, enunciado: "Qual é o próximo número da sequência 5, 10, 15, 20, …?", resposta: "25", pontos: 54 },
  { id: 24, ano: 6, enunciado: "Um pacote tem 6 lápis. Quantos lápis há em 4 pacotes?", resposta: "24", pontos: 56 },
  { id: 25, ano: 6, enunciado: "Ana tinha 50 figurinhas e deu 18. Quantas sobraram?", resposta: "32", pontos: 58 },
  { id: 26, ano: 6, enunciado: "Quanto é |−7|, o valor absoluto de −7?", resposta: "7", pontos: 60 },
  { id: 27, ano: 6, enunciado: "Quanto é −3+8?", resposta: "5", pontos: 62 },
  { id: 28, ano: 6, enunciado: "Quanto é 12−17?", resposta: "−5", pontos: 64 },
  { id: 29, ano: 6, enunciado: "Um ângulo reto mede quantos graus?", resposta: "90°", pontos: 66 },
  { id: 30, ano: 6, enunciado: "Quantos lados tem um hexágono?", resposta: "6", pontos: 68 },
  { id: 31, ano: 6, enunciado: "Quantos vértices tem um cubo?", resposta: "8", pontos: 70 },
  { id: 32, ano: 6, enunciado: "Qual é o número romano que representa 10?", resposta: "X", pontos: 72 },
  { id: 33, ano: 6, enunciado: "Qual é o sucessor de 999?", resposta: "1000", pontos: 74 },
  { id: 34, ano: 6, enunciado: "Qual é o valor do algarismo 7 no número 3.742?", resposta: "700", pontos: 76 },

  // ---------- 7º ano (IDs 35 a 67) ----------
  { id: 35, ano: 7, enunciado: "Quanto é −8+13?", resposta: "5", pontos: 11 },
  { id: 36, ano: 7, enunciado: "Quanto é −6−7?", resposta: "−13", pontos: 13 },
  { id: 37, ano: 7, enunciado: "Quanto é (−4)×6?", resposta: "−24", pontos: 15 },
  { id: 38, ano: 7, enunciado: "Quanto é (−35)÷5?", resposta: "−7", pontos: 17 },
  { id: 39, ano: 7, enunciado: "Resolva: x+9=15.", resposta: "6", pontos: 19 },
  { id: 40, ano: 7, enunciado: "Resolva: 3x=21.", resposta: "7", pontos: 21 },
  { id: 41, ano: 7, enunciado: "Resolva: 2x+4=14.", resposta: "5", pontos: 23 },
  { id: 42, ano: 7, enunciado: "Um produto de R$ 80 teve desconto de 25%. Qual foi o valor do desconto?", resposta: "R$ 20", pontos: 25 },
  { id: 43, ano: 7, enunciado: "Quanto é 10% de 250?", resposta: "25", pontos: 27 },
  { id: 44, ano: 7, enunciado: "Uma camiseta de R$ 60 teve aumento de 10%. Qual é o novo preço?", resposta: "R$ 66", pontos: 29 },
  { id: 45, ano: 7, enunciado: "Simplifique a razão 12:18.", resposta: "2:3", pontos: 31, aceitas: ["2/3"] },
  { id: 46, ano: 7, enunciado: "Se 3 cadernos custam R$ 15, quanto custam 5 cadernos pelo mesmo preço unitário?", resposta: "R$ 25", pontos: 33 },
  { id: 47, ano: 7, enunciado: "Quanto é 23+16?", resposta: "39", pontos: 35 },
  { id: 48, ano: 7, enunciado: "Quanto é 58−14?", resposta: "44", pontos: 37 },
  { id: 49, ano: 7, enunciado: "Quanto é 34×8?", resposta: "272", pontos: 39 },
  { id: 50, ano: 7, enunciado: "Quanto é 25÷2?", resposta: "12,5", pontos: 41 },
  { id: 51, ano: 7, enunciado: "Quanto é 1,2×0,5?", resposta: "0,6", pontos: 43 },
  { id: 52, ano: 7, enunciado: "Quanto é 3,6÷0,9?", resposta: "4", pontos: 45 },
  { id: 53, ano: 7, enunciado: "Um triângulo tem ângulos de 50° e 60°. Quanto mede o terceiro ângulo?", resposta: "70°", pontos: 47 },
  { id: 54, ano: 7, enunciado: "Quanto mede cada ângulo interno de um triângulo equilátero?", resposta: "60°", pontos: 49 },
  { id: 55, ano: 7, enunciado: "Um retângulo mede 9 cm por 4 cm. Qual é sua área?", resposta: "36 cm²", pontos: 51 },
  { id: 56, ano: 7, enunciado: "Um triângulo tem base de 10 cm e altura de 6 cm. Qual é sua área?", resposta: "30 cm²", pontos: 53 },
  { id: 57, ano: 7, enunciado: "Qual é o perímetro de um quadrado de lado 7 cm?", resposta: "28 cm", pontos: 55 },
  { id: 58, ano: 7, enunciado: "Qual é a média de 6, 8 e 10?", resposta: "8", pontos: 57 },
  { id: 59, ano: 7, enunciado: "Qual é a mediana dos números 2, 4, 7, 9 e 12?", resposta: "7", pontos: 59 },
  { id: 60, ano: 7, enunciado: "Qual é a moda dos números 3, 5, 5, 7 e 8?", resposta: "5", pontos: 61 },
  { id: 61, ano: 7, enunciado: "Ao lançar um dado comum, qual é a probabilidade de sair 6?", resposta: "1/6", pontos: 63, opcoes: ["1/6", "1/3", "1/2", "5/6"] },
  { id: 62, ano: 7, enunciado: "Qual é a probabilidade de tirar uma bola vermelha de uma caixa com 3 vermelhas e 2 azuis?", resposta: "3/5", pontos: 65, opcoes: ["3/5", "2/5", "3/2", "1/5"] },
  { id: 63, ano: 7, enunciado: "Quanto é 2⁴?", resposta: "16", pontos: 67 },
  { id: 64, ano: 7, enunciado: "Qual é a raiz quadrada de 81?", resposta: "9", pontos: 69 },
  { id: 65, ano: 7, enunciado: "Qual é a distância entre −3 e 5 na reta numérica?", resposta: "8", pontos: 71 },
  { id: 66, ano: 7, enunciado: "Qual é o valor de 5a quando a=4?", resposta: "20", pontos: 73 },
  { id: 67, ano: 7, enunciado: "Qual é o suplemento de um ângulo de 125°?", resposta: "55°", pontos: 75 },

  // ---------- 8º ano (IDs 68 a 100) ----------
  { id: 68, ano: 8, enunciado: "Resolva: 4x−7=13.", resposta: "5", pontos: 12 },
  { id: 69, ano: 8, enunciado: "Resolva: 5(x−2)=20.", resposta: "6", pontos: 14 },
  { id: 70, ano: 8, enunciado: "Resolva: 3x+8=2x+15.", resposta: "7", pontos: 16 },
  { id: 71, ano: 8, enunciado: "Se y=2x+1, quanto vale y quando x=4?", resposta: "9", pontos: 18 },
  { id: 72, ano: 8, enunciado: "Desenvolva: 3(a+4).", resposta: "3a+12", pontos: 20, aceitas: ["12+3a"] },
  { id: 73, ano: 8, enunciado: "Simplifique: 5x+2x−3.", resposta: "7x−3", pontos: 22, aceitas: ["−3+7x"] },
  { id: 74, ano: 8, enunciado: "Fatore: 6x+12.", resposta: "6(x+2)", pontos: 24, aceitas: ["(x+2)6"] },
  { id: 75, ano: 8, enunciado: "Quanto é (−2)³?", resposta: "−8", pontos: 26 },
  { id: 76, ano: 8, enunciado: "Quanto é 2³×2²?", resposta: "32", pontos: 28 },
  { id: 77, ano: 8, enunciado: "Quanto é 10³?", resposta: "1000", pontos: 30 },
  { id: 78, ano: 8, enunciado: "Qual é a raiz quadrada de 144?", resposta: "12", pontos: 32 },
  { id: 79, ano: 8, enunciado: "Qual é a raiz cúbica de 27?", resposta: "3", pontos: 34 },
  { id: 80, ano: 8, enunciado: "Quanto é 15% de 200?", resposta: "30", pontos: 36 },
  { id: 81, ano: 8, enunciado: "Um valor de R$ 120 aumentou 20%. Qual é o novo valor?", resposta: "R$ 144", pontos: 38 },
  { id: 82, ano: 8, enunciado: "Um produto de R$ 250 recebeu desconto de 12%. Qual é o preço final?", resposta: "R$ 220", pontos: 40 },
  { id: 83, ano: 8, enunciado: "Um carro percorre 180 km em 3 horas. Qual é sua velocidade média?", resposta: "60 km/h", pontos: 42 },
  { id: 84, ano: 8, enunciado: "Se 4 torneiras enchem um tanque em 6 horas, quantas horas levariam 8 torneiras iguais, trabalhando no mesmo ritmo?", resposta: "3 horas", pontos: 44 },
  { id: 85, ano: 8, enunciado: "Dois ângulos de um triângulo medem 35° e 65°. Quanto mede o terceiro?", resposta: "80°", pontos: 46 },
  { id: 86, ano: 8, enunciado: "Qual é a soma dos ângulos internos de um quadrilátero?", resposta: "360°", pontos: 48 },
  { id: 87, ano: 8, enunciado: "Um círculo tem raio de 5 cm. Qual é o diâmetro?", resposta: "10 cm", pontos: 50 },
  { id: 88, ano: 8, enunciado: "Use π≈3,14: qual é o comprimento aproximado de um círculo de diâmetro 10 cm?", resposta: "31,4 cm", pontos: 52 },
  { id: 89, ano: 8, enunciado: "Qual é a área de um círculo de raio 2 cm? Use π≈3,14.", resposta: "12,56 cm²", pontos: 54 },
  { id: 90, ano: 8, enunciado: "Qual é o volume de um cubo de aresta 3 cm?", resposta: "27 cm³", pontos: 56 },
  { id: 91, ano: 8, enunciado: "Qual é o volume de um paralelepípedo de 2 cm × 3 cm × 5 cm?", resposta: "30 cm³", pontos: 58 },
  { id: 92, ano: 8, enunciado: "Qual é a distância entre os pontos 2 e 9 na reta numérica?", resposta: "7", pontos: 60 },
  { id: 93, ano: 8, enunciado: "Qual é o par ordenado do ponto que está 3 unidades à direita e 2 acima da origem?", resposta: "(3, 2)", pontos: 62, aceitas: ["3,2", "(3;2)", "3;2"] },
  { id: 94, ano: 8, enunciado: "Qual é a média de 12, 15, 18 e 19?", resposta: "16", pontos: 64 },
  { id: 95, ano: 8, enunciado: "Qual é a probabilidade de sair cara ao lançar uma moeda equilibrada?", resposta: "1/2", pontos: 66, opcoes: ["1/2", "1/4", "1/3", "2/3"] },
  { id: 96, ano: 8, enunciado: "Uma sacola tem 4 bolas verdes e 6 amarelas. Qual é a probabilidade de tirar uma verde?", resposta: "2/5", pontos: 68, opcoes: ["2/5", "3/5", "4/6", "1/4"] },
  { id: 97, ano: 8, enunciado: "Resolva o sistema: x+y=10 e x−y=2. Qual é o valor de x?", resposta: "6", pontos: 70 },
  { id: 98, ano: 8, enunciado: "Qual é o próximo número da sequência 2, 6, 18, 54, …?", resposta: "162", pontos: 72 },
  { id: 99, ano: 8, enunciado: "Um mapa usa a escala 1:100.000. A que distância real correspondem 3 cm no mapa?", resposta: "3 km", pontos: 74 },
  { id: 100, ano: 8, enunciado: "Um número aumentado em 7 resulta em 19. Qual é o número?", resposta: "12", pontos: 76 }
];

/* Uma dica pedagógica para cada questão do banco. */
const DICAS_POR_ID = {
  1: 'Some as dezenas e as unidades separadamente: 36 + 20 + 7.',
  2: 'Subtraia primeiro 40 de 100 e depois ajuste os 8 que faltam.',
  3: 'Multiplicar por 8 é dobrar três vezes: 7 → 14 → 28 → ...',
  4: 'Pergunte qual número multiplicado por 9 resulta em 72.',
  5: 'Dobrar é multiplicar por 2.',
  6: 'Metade é dividir por 2.',
  7: 'O expoente 2 indica multiplicar 3 por ele mesmo.',
  8: 'Multiplique cinco fatores iguais a 2.',
  9: 'Junte primeiro as dezenas e depois as unidades.',
  10: 'Calcule um quinto de 20 e multiplique esse resultado por 3.',
  11: 'Uma fração equivalente é obtida multiplicando numerador e denominador pelo mesmo número.',
  12: 'Alinhe as casas decimais e some décimos com décimos.',
  13: 'Subtraia décimos de décimos e unidades de unidades.',
  14: 'Multiplicar por 4 equivale a dobrar duas vezes.',
  15: 'Pense em quantos grupos de 3 cabem em 9,6.',
  16: 'O perímetro é a soma dos quatro lados; cada par de lados opostos é igual.',
  17: 'A área do quadrado é lado × lado.',
  18: 'Converta as horas em minutos e some os 30 minutos adicionais.',
  19: 'Cada metro tem 100 centímetros.',
  20: 'Liste os múltiplos de 4 e de 6 até encontrar o primeiro em comum.',
  21: 'Procure o maior número que divide 18 e 24 sem deixar resto.',
  22: 'Um número terminado em 0 ou 5 é divisível por 5.',
  23: 'Observe de quanto em quanto os números aumentam.',
  24: 'Multiplique a quantidade de lápis por pacote pelo número de pacotes.',
  25: 'Subtraia as figurinhas que Ana deu do total inicial.',
  26: 'Valor absoluto é a distância até zero e nunca é negativo.',
  27: 'Partindo de −3, avance 8 unidades para a direita na reta numérica.',
  28: 'Partindo de 12, avance 17 unidades para a esquerda.',
  29: 'Lembre-se da medida padrão de um ângulo que forma um canto quadrado.',
  30: 'Um hexágono é um polígono com seis lados.',
  31: 'Conte os cantos do cubo: são os pontos onde três arestas se encontram.',
  32: 'O símbolo romano X representa duas vezes V.',
  33: 'O sucessor é o número inteiro que vem imediatamente depois.',
  34: 'No número 3.742, o 7 está na casa das centenas.',
  35: 'Partindo de −8, avance 13 unidades para a direita.',
  36: 'Subtrair 7 de −6 leva você ainda mais para a esquerda na reta numérica.',
  37: 'Na multiplicação, sinais diferentes produzem resultado negativo.',
  38: 'Divida 35 por 5 e mantenha o sinal negativo.',
  39: 'Isole x desfazendo a soma de 9.',
  40: 'Divida os dois lados da igualdade por 3.',
  41: 'Subtraia 4 dos dois lados e depois divida por 2.',
  42: 'Calcule um quarto de 80.',
  43: 'Dez por cento corresponde a um décimo do valor.',
  44: 'Calcule 10% de 60 e some o aumento ao preço inicial.',
  45: 'Divida os dois termos da razão pelo maior divisor comum.',
  46: 'Descubra o preço de um caderno e multiplique por cinco.',
  47: 'Some primeiro as dezenas e depois as unidades.',
  48: 'Subtraia as unidades e as dezenas em separado, fazendo empréstimo se necessário.',
  49: 'Separe 34 em 30 + 4 e multiplique cada parte por 8.',
  50: 'Dividir por 2 é encontrar a metade.',
  51: 'Multiplicar por 0,5 é tomar a metade de 1,2.',
  52: 'Multiplicar o divisor 0,9 por 10 ajuda: faça o mesmo com o dividendo.',
  53: 'A soma dos ângulos internos de qualquer triângulo é 180°.',
  54: 'No triângulo equilátero, os três ângulos são iguais e somam 180°.',
  55: 'A área de um retângulo é comprimento × largura.',
  56: 'A área do triângulo é base × altura ÷ 2.',
  57: 'Um quadrado tem quatro lados iguais.',
  58: 'Some os três valores e divida por 3.',
  59: 'Ordene os cinco números; a mediana fica exatamente no meio.',
  60: 'A moda é o valor que mais se repete.',
  61: 'Um dado tem seis resultados igualmente prováveis e apenas um deles é o 6.',
  62: 'A probabilidade é bolas vermelhas divididas pelo total de bolas.',
  63: 'Multiplique quatro fatores iguais a 2.',
  64: 'Qual número multiplicado por ele mesmo dá 81?',
  65: 'A distância entre números na reta é o valor absoluto da diferença.',
  66: 'Substitua a por 4 na expressão e multiplique por 5.',
  67: 'Ângulos suplementares somam 180°.',
  68: 'Some 7 aos dois lados e depois divida por 4.',
  69: 'Divida os dois lados por 5 e some 2 ao resultado.',
  70: 'Subtraia 2x dos dois lados; depois isole x.',
  71: 'Substitua x por 4 e siga a ordem das operações.',
  72: 'Use a propriedade distributiva: multiplique 3 por cada termo dentro dos parênteses.',
  73: 'Some os termos que têm x; o −3 permanece separado.',
  74: 'Coloque 6 em evidência, dividindo cada termo por 6.',
  75: 'Potência com expoente ímpar mantém o sinal negativo da base.',
  76: 'Ao multiplicar potências de mesma base, some os expoentes.',
  77: 'O expoente 3 significa multiplicar 10 por si mesmo três vezes.',
  78: 'Procure o número que multiplicado por si mesmo resulta em 144.',
  79: 'Procure o número que multiplicado por si mesmo três vezes resulta em 27.',
  80: 'Calcule 10% de 200 e depois metade desse valor.',
  81: 'Calcule 20% de 120 e acrescente ao valor original.',
  82: 'Encontre 12% de 250 e subtraia do preço inicial.',
  83: 'Velocidade média é distância dividida pelo tempo.',
  84: 'O dobro de torneiras trabalhando no mesmo ritmo reduz o tempo à metade.',
  85: 'Subtraia 35° e 65° da soma de 180° do triângulo.',
  86: 'Divida a forma em dois triângulos; cada um soma 180°.',
  87: 'O diâmetro atravessa o centro e equivale a dois raios.',
  88: 'Comprimento da circunferência = π × diâmetro.',
  89: 'Área do círculo = π × raio²; primeiro eleve 2 ao quadrado.',
  90: 'O volume do cubo é aresta × aresta × aresta.',
  91: 'Multiplique as três dimensões: comprimento, largura e altura.',
  92: 'A distância entre 2 e 9 é a diferença entre o maior e o menor.',
  93: 'No plano cartesiano, primeiro indique o deslocamento horizontal e depois o vertical.',
  94: 'Some os quatro valores e divida por 4.',
  95: 'Uma moeda equilibrada tem dois resultados igualmente prováveis.',
  96: 'Simplifique a fração formada por 4 bolas verdes sobre o total de bolas.',
  97: 'Some as duas equações para eliminar y e encontrar x.',
  98: 'Cada termo é obtido multiplicando o anterior por 3.',
  99: 'Na escala 1:100.000, 1 cm no mapa representa 100.000 cm reais; converta para quilômetros.',
  100: 'Desfaça o acréscimo de 7 subtraindo 7 do resultado.'
};

/* =====================================================
   3. ATALHOS E ESTADO DO JOGO
   ===================================================== */
const $ = (id) => document.getElementById(id);

const TELAS = ["telaInicial", "telaPartida", "telaFinal", "telaRanking"];

const estado = {
  banco: [],            // perguntas válidas
  jogadores: [],        // [{ nome, chave, acertos, pontos }]
  perguntas: [],        // perguntas sorteadas desta partida
  indice: 0,            // pergunta atual (começa em 0)
  jogadorAtual: 0,      // 0 = Jogador 1, 1 = Jogador 2
  respondida: false,    // a pergunta atual já foi respondida?
  partidaEncerrada: false, // a partida acaba depois desta pergunta?
  emAndamento: false,   // há uma partida em curso?
  momentoFeedback: 0,   // evita clique duplo em "Próxima"
  dicaUsada: false,      // a dica desconta 20% uma única vez por questão
  telaOrigemRanking: "telaInicial"
};

let telaAtual = "telaInicial";
let intervaloTemporizador = null;
let prazoResposta = 0;

/* =====================================================
   4. SALVAMENTO NO NAVEGADOR (localStorage)
   Se o navegador bloquear o localStorage, os dados ficam
   apenas na memória enquanto a página estiver aberta.
   ===================================================== */
const memoria = {};
let salvamentoDisponivel = true;

function lerJSON(chave, padrao) {
  try {
    const bruto = window.localStorage.getItem(chave);
    if (bruto === null) {
      return chave in memoria ? memoria[chave] : padrao;
    }
    return JSON.parse(bruto);
  } catch (erro) {
    return chave in memoria ? memoria[chave] : padrao;
  }
}

function salvarJSON(chave, valor) {
  memoria[chave] = valor;
  try {
    window.localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch (erro) {
    salvamentoDisponivel = false;
    atualizarAvisoArmazenamento();
    return false;
  }
}

function removerJSON(chave) {
  delete memoria[chave];
  try {
    window.localStorage.removeItem(chave);
  } catch (erro) {
    /* sem problemas: já removemos da memória */
  }
}

function atualizarAvisoArmazenamento() {
  const aviso = $("avisoArmazenamento");
  if (!salvamentoDisponivel) {
    aviso.textContent =
      "Seu navegador não permite salvar dados (talvez a navegação esteja no modo privado). " +
      "O ranking e o histórico só valerão enquanto esta página estiver aberta.";
    aviso.hidden = false;
  } else {
    aviso.hidden = true;
  }
}

function testarArmazenamento() {
  const chaveTeste = "duelo-matematico-teste";
  try {
    window.localStorage.setItem(chaveTeste, "1");
    window.localStorage.removeItem(chaveTeste);
    salvamentoDisponivel = true;
  } catch (erro) {
    salvamentoDisponivel = false;
  }
  atualizarAvisoArmazenamento();
}

/* =====================================================
   5. VALIDAÇÃO DO BANCO DE PERGUNTAS
   ===================================================== */
function validarBanco(bruto) {
  const validas = [];
  const idsVistos = new Set();
  let ignoradas = 0;

  if (!Array.isArray(bruto)) {
    return { validas: validas, ignoradas: 0 };
  }

  bruto.forEach((q) => {
    const completa =
      q &&
      Number.isFinite(q.id) &&
      Number.isFinite(q.ano) &&
      typeof q.enunciado === "string" && q.enunciado.trim() !== "" &&
      typeof q.resposta === "string" && q.resposta.trim() !== "" &&
      Number.isFinite(q.pontos) && q.pontos > 0 &&
      !idsVistos.has(q.id);

    if (completa) {
      idsVistos.add(q.id);
      validas.push(q);
    } else {
      ignoradas += 1;
      console.warn("Pergunta ignorada por estar incompleta ou repetida:", q);
    }
  });

  return { validas: validas, ignoradas: ignoradas };
}

/* =====================================================
   6. COMPARAÇÃO DE RESPOSTAS
   ===================================================== */

// Para comparar textos: minúsculas, sem acentos, sem espaços.
function normalizarTexto(texto) {
  return String(texto)
    .toLowerCase()
    .replace(/[−–—]/g, "-")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\s*·×]/g, "");
}

// Converte "12,5", "12.5", "1.000", "3/5" em número. Retorna null se não for número.
function lerDecimal(texto) {
  let t = texto;
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) {
    t = t.replace(/\./g, ""); // pontos de milhar
  }
  t = t.replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(t)) {
    return null;
  }
  return parseFloat(t);
}

function paraNumero(texto) {
  let t = String(texto).toLowerCase().replace(/[−–—]/g, "-");
  // remove unidades comuns (R$, cm, km/h, graus, horas...)
  t = t.replace(/km\/h|cm\s*[²³23]?|km|graus?|horas?|reais|°|º|r\$/g, "");
  t = t.replace(/(\d)\s*h\b/g, "$1");
  t = t.replace(/\s+/g, "");
  if (t === "") {
    return null;
  }

  const fracao = t.match(/^(-?[\d.,]+)\/([\d.,]+)$/);
  if (fracao) {
    const numerador = lerDecimal(fracao[1]);
    const denominador = lerDecimal(fracao[2]);
    if (numerador === null || denominador === null || denominador === 0) {
      return null;
    }
    return numerador / denominador;
  }
  return lerDecimal(t);
}

function estaCorreta(pergunta, entrada) {
  const digitada = String(entrada).trim();
  if (digitada === "") {
    return false;
  }

  const esperadoNumero = paraNumero(pergunta.resposta);
  if (esperadoNumero !== null) {
    const numero = paraNumero(digitada);
    return numero !== null && Math.abs(numero - esperadoNumero) < 1e-9;
  }

  const aceitas = [pergunta.resposta].concat(pergunta.aceitas || []).map(normalizarTexto);
  return aceitas.includes(normalizarTexto(digitada));
}

/* =====================================================
   7. SORTEIO DAS PERGUNTAS
   ===================================================== */
function embaralhar(lista) {
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temporario = copia[i];
    copia[i] = copia[j];
    copia[j] = temporario;
  }
  return copia;
}

function sortearPerguntas() {
  const banco = estado.banco;
  if (banco.length < TOTAL_PERGUNTAS) {
    return null;
  }

  const idsDoBanco = new Set(banco.map((q) => q.id));
  let usados = lerJSON(CHAVE_HISTORICO, []);
  if (!Array.isArray(usados)) {
    usados = [];
  }
  usados = usados.filter((id) => idsDoBanco.has(id));

  const disponiveis = banco.filter((q) => !usados.includes(q.id));
  let escolhidas;
  let novoHistorico;

  if (disponiveis.length >= TOTAL_PERGUNTAS) {
    escolhidas = embaralhar(disponiveis).slice(0, TOTAL_PERGUNTAS);
    novoHistorico = usados.concat(escolhidas.map((q) => q.id));
  } else {
    // Quase todas já foram usadas: usa as que sobraram e recomeça o ciclo.
    const restantes = embaralhar(disponiveis);
    const idsRestantes = new Set(restantes.map((q) => q.id));
    const complemento = embaralhar(banco.filter((q) => !idsRestantes.has(q.id)))
      .slice(0, TOTAL_PERGUNTAS - restantes.length);
    escolhidas = restantes.concat(complemento);
    novoHistorico = escolhidas.map((q) => q.id);
  }

  salvarJSON(CHAVE_HISTORICO, novoHistorico);
  return embaralhar(escolhidas);
}

// Monta as alternativas (sem repetir a correta). Retorna null se a pergunta for de texto livre.
function montarOpcoes(pergunta) {
  if (!Array.isArray(pergunta.opcoes)) {
    return null;
  }
  const vistas = new Set([normalizarTexto(pergunta.resposta)]);
  const lista = [pergunta.resposta];

  pergunta.opcoes.forEach((opcao) => {
    const texto = String(opcao).trim();
    const chave = normalizarTexto(texto);
    if (texto === "" || vistas.has(chave) || estaCorreta(pergunta, texto)) {
      return;
    }
    vistas.add(chave);
    lista.push(texto);
  });

  return lista.length >= 2 ? embaralhar(lista) : null;
}

/* =====================================================
   8. TELAS E JANELA DE CONFIRMAÇÃO
   ===================================================== */
function mostrarTela(id) {
  TELAS.forEach((tela) => {
    $(tela).hidden = tela !== id;
  });
  telaAtual = id;
  window.scrollTo(0, 0);
  const titulo = $(id).querySelector("[tabindex='-1']");
  if (titulo) {
    titulo.focus({ preventScroll: true });
  }
}

function confirmar(titulo, texto, rotuloOk) {
  return new Promise((resolve) => {
    const dialogo = $("dialogoConfirmar");

    if (typeof dialogo.showModal !== "function") {
      resolve(window.confirm(texto));
      return;
    }

    const botaoOk = $("dialogoOk");
    const botaoCancelar = $("dialogoCancelar");
    $("dialogoTitulo").textContent = titulo;
    $("dialogoTexto").textContent = texto;
    botaoOk.textContent = rotuloOk;

    function finalizar(resultado) {
      botaoOk.removeEventListener("click", aoConfirmar);
      botaoCancelar.removeEventListener("click", aoCancelar);
      dialogo.removeEventListener("cancel", aoCancelar);
      if (dialogo.open) {
        dialogo.close();
      }
      resolve(resultado);
    }
    function aoConfirmar() {
      finalizar(true);
    }
    function aoCancelar(evento) {
      if (evento && evento.preventDefault) {
        evento.preventDefault();
      }
      finalizar(false);
    }

    botaoOk.addEventListener("click", aoConfirmar);
    botaoCancelar.addEventListener("click", aoCancelar);
    dialogo.addEventListener("cancel", aoCancelar);

    dialogo.showModal();
    botaoCancelar.focus();
  });
}

async function confirmarSaidaSeNecessario() {
  if (!estado.emAndamento) {
    return true;
  }
  const saiu = await confirmar(
    "Sair da partida?",
    "Se você sair agora, esta partida será perdida e os pontos não irão para o ranking.",
    "Sim, sair"
  );
  if (saiu) {
    estado.emAndamento = false;
  }
  return saiu;
}

/* =====================================================
   9. TELA INICIAL
   ===================================================== */
function limparNome(nome) {
  return String(nome).replace(/\s+/g, " ").trim();
}

function chaveNome(nome) {
  return limparNome(nome).toLocaleLowerCase("pt-BR");
}

function mostrarErroInicio(mensagem) {
  $("erroInicio").textContent = mensagem;
}

function aoEnviarFormularioInicio(evento) {
  evento.preventDefault();
  mostrarErroInicio("");

  const nome1 = limparNome($("nome1").value);
  const nome2 = limparNome($("nome2").value);

  if (nome1 === "" || nome2 === "") {
    mostrarErroInicio("Preencha o nome dos dois jogadores para começar.");
    $(nome1 === "" ? "nome1" : "nome2").focus();
    return;
  }
  if (chaveNome(nome1) === chaveNome(nome2)) {
    mostrarErroInicio("Os nomes precisam ser diferentes. Mude um deles para começar.");
    $("nome2").focus();
    return;
  }

  try {
    iniciarPartida(nome1, nome2);
  } catch (erro) {
    console.error(erro);
    mostrarErroInicio("Ops! Algo deu errado ao preparar o duelo. Recarregue a página e tente de novo.");
    mostrarTela("telaInicial");
  }
}

/* =====================================================
   10. PARTIDA
   ===================================================== */
function iniciarPartida(nome1, nome2) {
  const perguntas = sortearPerguntas();
  if (!perguntas) {
    mostrarErroInicio("Não há perguntas suficientes para montar um duelo. Confira o banco de perguntas.");
    return;
  }

  estado.jogadores = [
    { nome: nome1, chave: chaveNome(nome1), acertos: 0, pontos: 0 },
    { nome: nome2, chave: chaveNome(nome2), acertos: 0, pontos: 0 }
  ];
  estado.perguntas = perguntas;
  estado.indice = 0;
  estado.emAndamento = true;
  estado.partidaEncerrada = false;
  estado.respondida = false;

  $("barra").setAttribute("aria-valuemax", String(perguntas.length));
  mostrarTela("telaPartida");
  renderizarPergunta();
}

function atualizarPlacar() {
  estado.jogadores.forEach((jogador, i) => {
    const numero = i + 1;
    $("nomeJ" + numero).textContent = jogador.nome;
    $("acertosJ" + numero).textContent = jogador.acertos + " de " + META_ACERTOS;
    $("pontosJ" + numero).textContent = formatarPontos(jogador.pontos);

    const ativo = i === estado.jogadorAtual;
    $("cardJ" + numero).classList.toggle("ativo", ativo);
    $("vezJ" + numero).hidden = !ativo;
  });
}

function limparFeedback() {
  $("feedbackMensagem").className = "feedback";
  $("feedbackIcone").textContent = "";
  $("feedbackTitulo").textContent = "";
  $("feedbackTexto").textContent = "";
}

function formatarPontos(valor) {
  return new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 }).format(valor);
}

function pararTemporizador() {
  if (intervaloTemporizador !== null) {
    window.clearInterval(intervaloTemporizador);
    intervaloTemporizador = null;
  }
}

function atualizarTemporizador() {
  const restanteMs = Math.max(0, prazoResposta - Date.now());
  const segundos = Math.ceil(restanteMs / 1000);
  $("tempoRestante").textContent = String(segundos);
  $("temporizador").setAttribute("aria-label", "Tempo restante: " + segundos + " segundos");
  $("temporizador").classList.toggle("urgente", segundos <= 15);
  $("temporizadorPreenchido").style.width = (restanteMs / (TEMPO_POR_PERGUNTA * 1000) * 100) + "%";
  $("temporizadorTrilho");
  $("temporizadorPreenchido").parentElement.setAttribute("aria-valuenow", String(segundos));
  if (restanteMs <= 0 && !estado.respondida) {
    pararTemporizador();
    responder("", true);
  }
}

function iniciarTemporizador() {
  pararTemporizador();
  prazoResposta = Date.now() + TEMPO_POR_PERGUNTA * 1000;
  atualizarTemporizador();
  intervaloTemporizador = window.setInterval(atualizarTemporizador, 200);
}

function mostrarDica() {
  if (estado.respondida || estado.dicaUsada) return;
  const pergunta = estado.perguntas[estado.indice];
  estado.dicaUsada = true;
  $("dicaQuestao").textContent = DICAS_POR_ID[pergunta.id] || "Revise os dados do enunciado e pense na operação matemática que os relaciona.";
  $("dicaQuestao").hidden = false;
  $("btnDica").disabled = true;
  $("btnDica").textContent = "💡 Dica usada — pontuação reduzida em 20%";
  $("etiquetaPontos").textContent = "Vale " + formatarPontos(pergunta.pontos * 0.8) + " pontos com dica";
}

function renderizarPergunta() {
  const pergunta = estado.perguntas[estado.indice];
  const total = estado.perguntas.length;

  estado.jogadorAtual = estado.indice % 2; // alterna: J1, J2, J1, J2...
  estado.respondida = false;
  estado.partidaEncerrada = false;
  estado.dicaUsada = false;

  const jogador = estado.jogadores[estado.jogadorAtual];

  // Progresso
  $("textoProgresso").textContent = "Pergunta " + (estado.indice + 1) + " de " + total;
  $("barra").setAttribute("aria-valuenow", String(estado.indice + 1));
  $("barraPreenchida").style.width = ((estado.indice + 1) / total) * 100 + "%";

  // De quem é a vez
  const aviso = $("avisoVez");
  aviso.textContent = "Vez de " + jogador.nome + "!";
  aviso.className = "aviso-vez " + (estado.jogadorAtual === 0 ? "vez-j1" : "vez-j2");

  // Pergunta
  $("enunciado").textContent = pergunta.enunciado;
  $("etiquetaAno").textContent = pergunta.ano + "º ano";
  $("etiquetaPontos").textContent =
    "Vale " + formatarPontos(pergunta.pontos) + (pergunta.pontos === 1 ? " ponto" : " pontos");
  $("btnDica").disabled = false;
  $("btnDica").textContent = "💡 Ver dica (−20% dos pontos)";
  $("dicaQuestao").textContent = "";
  $("dicaQuestao").hidden = true;

  limparFeedback();
  $("erroResposta").textContent = "";
  $("btnProxima").hidden = true;

  const opcoes = montarOpcoes(pergunta);
  const areaOpcoes = $("areaOpcoes");
  areaOpcoes.textContent = "";

  if (opcoes) {
    $("areaTexto").hidden = true;
    $("btnResponder").hidden = true;
    areaOpcoes.hidden = false;
    $("dicaOpcoes").hidden = false;

    opcoes.forEach((texto) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "opcao";
      botao.textContent = texto;
      botao.addEventListener("click", () => responder(texto));
      areaOpcoes.appendChild(botao);
    });

    atualizarPlacar();
    areaOpcoes.firstChild.focus({ preventScroll: true });
  } else {
    areaOpcoes.hidden = true;
    $("dicaOpcoes").hidden = true;
    $("areaTexto").hidden = false;
    $("btnResponder").hidden = false;
    $("btnResponder").disabled = false;

    const campo = $("campoResposta");
    campo.value = "";
    campo.disabled = false;

    atualizarPlacar();
    campo.focus({ preventScroll: true });
  }
  iniciarTemporizador();
}

function marcarOpcoes(pergunta, escolhida) {
  const botoes = $("areaOpcoes").querySelectorAll("button");
  botoes.forEach((botao) => {
    botao.disabled = true;
    if (estaCorreta(pergunta, botao.textContent)) {
      botao.classList.add("opcao-certa");
    } else if (botao.textContent === escolhida) {
      botao.classList.add("opcao-errada");
    }
  });
}

function mostrarFeedback(acertou, pergunta, jogador, pontosGanhos, tempoEsgotado) {
  const caixa = $("feedbackMensagem");
  caixa.className = "feedback " + (acertou ? "feedback-certo" : "feedback-errado");
  $("feedbackIcone").textContent = acertou ? "🎉" : (tempoEsgotado ? "⏰" : "💡");
  $("feedbackTitulo").textContent = acertou ? "Resposta correta!" : (tempoEsgotado ? "Tempo esgotado!" : "Resposta incorreta!");

  let texto;
  if (acertou) {
    texto = "Mandou bem, " + jogador.nome + "! Você ganhou " + formatarPontos(pontosGanhos) +
      (pontosGanhos === 1 ? " ponto." : " pontos.");
    if (estado.dicaUsada) texto += " (pontuação com desconto de 20% pela dica).";
  } else if (tempoEsgotado) {
    texto = "O tempo de 90 segundos acabou, " + jogador.nome + ". A resposta correta é " + pergunta.resposta + ".";
  } else {
    texto = "Tudo bem, " + jogador.nome + ": errar faz parte de aprender. A resposta correta é " +
      pergunta.resposta + ".";
  }
  $("feedbackTexto").textContent = texto;
}

function responder(entrada, tempoEsgotado = false) {
  if (estado.respondida || !estado.emAndamento) {
    return; // impede responder a mesma pergunta mais de uma vez
  }

  const texto = String(entrada).trim();
  if (texto === "" && !tempoEsgotado) {
    $("erroResposta").textContent = "Digite uma resposta antes de enviar.";
    $("campoResposta").focus();
    return;
  }
  $("erroResposta").textContent = "";

  const pergunta = estado.perguntas[estado.indice];
  const jogador = estado.jogadores[estado.jogadorAtual];

  estado.respondida = true;
  pararTemporizador();

  // Trava as entradas
  $("campoResposta").disabled = true;
  $("btnResponder").disabled = true;
  if (!$("areaOpcoes").hidden) {
    marcarOpcoes(pergunta, texto);
  }

  const acertou = !tempoEsgotado && estaCorreta(pergunta, texto);
  let pontosGanhos = 0;
  if (acertou) {
    pontosGanhos = Math.round(pergunta.pontos * (estado.dicaUsada ? 0.8 : 1) * 100) / 100;
    jogador.acertos += 1;
    jogador.pontos = Math.round((jogador.pontos + pontosGanhos) * 100) / 100; // erros não tiram pontos
  }
  $("btnDica").disabled = true;

  // A partida só termina depois da última pergunta,
  // para que os dois jogadores respondam o mesmo número de vezes.
  const ultimaPergunta = estado.indice + 1 >= estado.perguntas.length;
  estado.partidaEncerrada = ultimaPergunta;

  mostrarFeedback(acertou, pergunta, jogador, pontosGanhos, tempoEsgotado);
  atualizarPlacar();

  const botaoProxima = $("btnProxima");
  botaoProxima.textContent = estado.partidaEncerrada ? "Ver resultado" : "Próxima pergunta";
  botaoProxima.hidden = false;
  estado.momentoFeedback = Date.now();
  botaoProxima.focus({ preventScroll: false });
}

function aoClicarProxima() {
  if (!estado.respondida) {
    return;
  }
  if (Date.now() - estado.momentoFeedback < 400) {
    return; // evita pular o feedback sem querer
  }
  if (estado.partidaEncerrada) {
    finalizarPartida();
  } else {
    estado.indice += 1;
    renderizarPergunta();
  }
}

/* =====================================================
   11. FINAL DA PARTIDA
   ===================================================== */
function finalizarPartida() {
  estado.emAndamento = false;

  const j1 = estado.jogadores[0];
  const j2 = estado.jogadores[1];

  // Vence quem acertou mais. Se empatar nos acertos, vence quem somou mais pontos.
  let indiceVencedor = -1;
  let motivo = "Fez mais acertos nas " + estado.perguntas.length + " perguntas!";

  if (j1.acertos !== j2.acertos) {
    indiceVencedor = j1.acertos > j2.acertos ? 0 : 1;
  } else if (j1.pontos !== j2.pontos) {
    indiceVencedor = j1.pontos > j2.pontos ? 0 : 1;
    motivo = "Empatou nos acertos e venceu no desempate por pontos!";
  }

  // Soma ao ranking (uma única vez por partida)
  atualizarRanking(estado.jogadores);

  // Textos da tela final
  if (indiceVencedor === -1) {
    $("emojiFinal").textContent = "🤝";
    $("tituloFinal").textContent = "Empate!";
    $("subtituloFinal").textContent = "Os dois acertaram o mesmo número de perguntas e somaram os mesmos pontos. Que tal uma revanche?";
  } else {
    $("emojiFinal").textContent = "🏆";
    $("tituloFinal").textContent = estado.jogadores[indiceVencedor].nome + " venceu!";
    $("subtituloFinal").textContent = motivo;
  }

  estado.jogadores.forEach((jogador, i) => {
    const numero = i + 1;
    $("resNome" + numero).textContent = jogador.nome;
    $("resAcertos" + numero).textContent = String(jogador.acertos);
    $("resPontos" + numero).textContent = formatarPontos(jogador.pontos);
    const venceu = i === indiceVencedor;
    $("resumoJ" + numero).classList.toggle("vencedor", venceu);
    $("tagVencedorJ" + numero).hidden = !venceu;
  });

  mostrarTela("telaFinal");
  if (indiceVencedor !== -1) {
    lancarConfete();
  }
}

function lancarConfete() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  const camada = $("confete");
  const cores = ["#ffd23f", "#ec4899", "#3b82f6", "#22c55e", "#f97316", "#8b5cf6"];
  camada.textContent = "";

  for (let i = 0; i < 60; i++) {
    const peca = document.createElement("span");
    peca.className = "confete-peca";
    peca.style.left = Math.random() * 100 + "vw";
    peca.style.backgroundColor = cores[i % cores.length];
    peca.style.animationDelay = Math.random() * 1.5 + "s";
    peca.style.animationDuration = 2.5 + Math.random() * 2 + "s";
    camada.appendChild(peca);
  }

  window.setTimeout(() => {
    camada.textContent = "";
  }, 7000);
}

/* =====================================================
   12. RANKING GERAL
   ===================================================== */
function lerRanking() {
  const bruto = lerJSON(CHAVE_RANKING, []);
  if (!Array.isArray(bruto)) {
    return [];
  }
  return bruto.filter(
    (r) =>
      r &&
      typeof r.chave === "string" &&
      typeof r.nome === "string" &&
      Number.isFinite(r.pontos) &&
      Number.isFinite(r.acertos)
  );
}

function atualizarRanking(jogadores) {
  const ranking = lerRanking();

  jogadores.forEach((jogador) => {
    let registro = ranking.find((r) => r.chave === jogador.chave);
    if (!registro) {
      registro = { chave: jogador.chave, nome: jogador.nome, pontos: 0, acertos: 0 };
      ranking.push(registro);
    }
    registro.pontos += jogador.pontos;
    registro.acertos += jogador.acertos;
  });

  salvarJSON(CHAVE_RANKING, ranking);
}

function ordenarRanking(ranking) {
  return ranking.slice().sort((a, b) => {
    if (b.pontos !== a.pontos) {
      return b.pontos - a.pontos;
    }
    if (b.acertos !== a.acertos) {
      return b.acertos - a.acertos;
    }
    return a.nome.localeCompare(b.nome, "pt-BR");
  });
}

function criarCelula(texto, rotulo) {
  const celula = document.createElement("td");
  celula.textContent = texto;
  if (rotulo) {
    celula.setAttribute("data-rotulo", rotulo);
  }
  return celula;
}

function renderizarRanking() {
  const ranking = ordenarRanking(lerRanking());
  const corpo = $("corpoRanking");
  corpo.textContent = "";

  const vazio = ranking.length === 0;
  $("rankingVazio").hidden = !vazio;
  $("blocoTabela").hidden = vazio;
  $("btnLimparRanking").disabled = vazio;

  const medalhas = { 1: "🥇", 2: "🥈", 3: "🥉" };
  let posicao = 0;

  ranking.forEach((registro, i) => {
    const anterior = ranking[i - 1];
    const empatado = anterior && anterior.pontos === registro.pontos && anterior.acertos === registro.acertos;
    if (!empatado) {
      posicao = i + 1; // empatados dividem a mesma posição
    }

    const linha = document.createElement("tr");

    const celulaPosicao = document.createElement("td");
    celulaPosicao.className = "posicao";
    if (medalhas[posicao]) {
      const medalha = document.createElement("span");
      medalha.setAttribute("aria-hidden", "true");
      medalha.textContent = medalhas[posicao] + " ";
      celulaPosicao.appendChild(medalha);
    }
    celulaPosicao.appendChild(document.createTextNode(posicao + "º"));

    linha.appendChild(celulaPosicao);
    linha.appendChild(criarCelula(registro.nome));
    linha.appendChild(criarCelula(formatarPontos(registro.pontos)));
    linha.appendChild(criarCelula(String(registro.acertos)));
    corpo.appendChild(linha);
  });
}

async function abrirRanking() {
  if (telaAtual === "telaRanking") {
    return;
  }
  const podeSair = await confirmarSaidaSeNecessario();
  if (!podeSair) {
    return;
  }
  estado.telaOrigemRanking = telaAtual === "telaFinal" ? "telaFinal" : "telaInicial";
  renderizarRanking();
  mostrarTela("telaRanking");
}

async function limparRanking() {
  const confirmado = await confirmar(
    "Limpar o ranking?",
    "Isso apaga todos os nomes, pontos e acertos do ranking deste navegador. Não dá para desfazer.",
    "Sim, apagar"
  );
  if (confirmado) {
    removerJSON(CHAVE_RANKING);
    renderizarRanking();
    $("tituloRanking").focus({ preventScroll: true });
  }
}

/* =====================================================
   13. NAVEGAÇÃO
   ===================================================== */
async function irParaInicio() {
  if (telaAtual === "telaInicial") {
    return;
  }
  const podeSair = await confirmarSaidaSeNecessario();
  if (podeSair) {
    mostrarTela("telaInicial");
  }
}

function jogarNovamente() {
  if (estado.jogadores.length < 2) {
    mostrarTela("telaInicial");
    return;
  }
  try {
    iniciarPartida(estado.jogadores[0].nome, estado.jogadores[1].nome);
  } catch (erro) {
    console.error(erro);
    mostrarTela("telaInicial");
    mostrarErroInicio("Ops! Algo deu errado ao preparar o duelo. Tente novamente.");
  }
}

/* =====================================================
   14. INICIALIZAÇÃO
   ===================================================== */
function iniciar() {
  const resultado = validarBanco(BANCO_DE_PERGUNTAS);
  estado.banco = resultado.validas;

  document.querySelectorAll("[data-meta]").forEach((el) => {
    el.textContent = String(META_ACERTOS);
  });

  testarArmazenamento();

  // Mensagens amigáveis sobre o banco de perguntas
  const avisoBanco = $("avisoBanco");
  if (estado.banco.length < TOTAL_PERGUNTAS) {
    avisoBanco.textContent =
      estado.banco.length === 0
        ? "O banco de perguntas está vazio. Peça ajuda a quem montou o site para conferir o arquivo script.js."
        : "O banco de perguntas está incompleto (só " + estado.banco.length +
          " perguntas válidas). São necessárias pelo menos " + TOTAL_PERGUNTAS + " para jogar.";
    avisoBanco.hidden = false;
    $("btnComecar").disabled = true;
  } else if (estado.banco.length < PERGUNTAS_ESPERADAS || resultado.ignoradas > 0) {
    avisoBanco.textContent =
      "Atenção: o banco tem " + estado.banco.length + " perguntas válidas (o esperado são " +
      PERGUNTAS_ESPERADAS + "). O jogo continua funcionando normalmente.";
    avisoBanco.hidden = false;
  }

  // Eventos
  $("formInicio").addEventListener("submit", aoEnviarFormularioInicio);
  $("formResposta").addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!$("areaOpcoes").hidden) {
      return; // perguntas com alternativas são respondidas pelos botões
    }
    responder($("campoResposta").value);
  });
  $("btnProxima").addEventListener("click", aoClicarProxima);
  $("btnDica").addEventListener("click", mostrarDica);

  $("btnLogo").addEventListener("click", irParaInicio);
  $("btnVerRanking").addEventListener("click", abrirRanking);

  $("btnJogarNovamente").addEventListener("click", jogarNovamente);
  $("btnFinalRanking").addEventListener("click", abrirRanking);
  $("btnTrocarJogadores").addEventListener("click", () => mostrarTela("telaInicial"));

  $("btnVoltarRanking").addEventListener("click", () => mostrarTela(estado.telaOrigemRanking));
  $("btnLimparRanking").addEventListener("click", limparRanking);
}

document.addEventListener("DOMContentLoaded", iniciar);