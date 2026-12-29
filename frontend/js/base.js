// Valores aproximados por 100 g: [kcal, proteína, carboidrato, gordura, fibra]. Conferir na TACO.
const BASE = {
 "Frutas": {"Banana prata":[98,1.3,26,0.1,2],"Maçã":[56,0.3,15,0,1.3],"Laranja":[37,1,9,0.1,0.8],"Mamão":[40,0.5,10,0.1,1],"Morango":[30,0.9,7,0.3,1.7]},
 "Cereais": {"Arroz integral cozido":[124,2.6,26,1,2.7],"Aveia em flocos":[394,14,67,8.5,9],"Pão integral":[253,9.4,50,3.7,6.9],"Milho verde":[98,3.2,17,2.4,4]},
 "Verduras e legumes": {"Alface":[11,1.3,1.7,0.2,1.8],"Tomate":[15,1.1,3,0.2,1.2],"Cenoura":[34,1.3,8,0.2,3.2],"Brócolis cozido":[25,2.1,4,0.5,3.4],"Batata-doce cozida":[77,0.6,18,0.1,2.2]},
 "Leguminosas": {"Feijão preto cozido":[77,4.5,14,0.5,8.4],"Feijão carioca cozido":[76,4.8,14,0.5,8.5],"Lentilha cozida":[93,6.3,16,0.5,7.9]},
 "Carnes e ovos": {"Peito de frango grelhado":[159,32,0,2.5,0],"Patinho grelhado":[219,36,0,7.3,0],"Tilápia grelhada":[128,26,0,2.7,0],"Ovo cozido":[146,13,0.6,9.5,0]},
 "Leite e derivados": {"Leite integral":[61,3.2,4.7,3.3,0],"Iogurte natural":[51,4.1,1.9,3,0],"Queijo minas":[264,17,3.2,20,0]},
 "Oleaginosas": {"Castanha-do-pará":[643,15,15,63,8],"Amendoim":[544,27,20,44,8],"Castanha de caju":[570,18.5,29,46,3.7]},
 "Óleos e gorduras": {"Azeite de oliva":[884,0,0,100,0],"Manteiga":[726,0.4,0.1,82,0]},
 "Açúcares e doces": {"Mel":[309,0,84,0,0],"Açúcar refinado":[387,0.3,99.5,0,0]},
 "Bebidas": {"Café sem açúcar":[9,0.7,1.5,0.1,0],"Suco de laranja":[33,0.7,7.6,0.1,0]}
};
