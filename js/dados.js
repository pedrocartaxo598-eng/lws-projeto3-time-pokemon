const ITENS_INICIAIS = [
    { id: 1, nome: "Pikachu", tipo: "Elétrico", nivel: 25, apelido: "Pika", favorito: false, dex: 25 },
    { id: 2, nome: "Bulbasaur", tipo: "Planta", nivel: 5, apelido: "Bulba", favorito: false, dex: 1 },
    { id: 3, nome: "Charmander", tipo: "Fogo", nivel: 16, apelido: "Char", favorito: false, dex: 4 },
    { id: 4, nome: "Squirtle", tipo: "Água", nivel: 12, apelido: "Squirt", favorito: false, dex: 7 },
    { id: 5, nome: "Pidgey", tipo: "Normal/Voador", nivel: 3, apelido: "Pidge", favorito: false, dex: 16 }
];

const TIPOS = [
    "Aço", "Água", "Dragão", "Elétrico", "Fada", "Fantasma", "Fogo",
    "Gelo", "Inseto", "Lutador", "Normal", "Normal/Voador", "Pedra",
    "Planta", "Psíquico", "Sombrio", "Terrestre", "Venenoso", "Voador"
];

let itens = lerItens();