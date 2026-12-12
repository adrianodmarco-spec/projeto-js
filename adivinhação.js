const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

class Participante {
    constructor(nome) {
        this.nome = nome;
    }
}

class Jogador extends Participante {
    constructor(nome, apelido) {
        super(nome);
        this.apelido = apelido;
        this.tentativas = 0;
    }
}

const player = new Jogador("josuel preira", "junior");
const numeroSecreto = Math.floor(Math.random() * 11);

console.log("=== JOGO DE ADIVINHAÇÃO (0 A 10) ===");
console.log(`Jogador: ${player.apelido}\n`);

const jogar = () => {
    readline.question("Digite seu palpite: ", (resposta) => {
        const palpite = parseInt(resposta);
        player.tentativas++;

        if (palpite === numeroSecreto) {
            console.log(`\n🎉 ACERTOU! O número era ${numeroSecreto}.`);
            console.log(`Tentativas: ${player.tentativas}`);

            console.log("\n=== FIM DE JOGO ===");
            for (let i = 1; i <= 3; i++) {
                console.log(`Fechando sistema... ${i}`);
            }
            readline.close();
        } else {
            if (palpite < numeroSecreto) {
                console.log("Dica: É MAIOR.\n");
            } else {
                console.log("Dica: É MENOR.\n");
            }
            jogar();
        }
    });
};

jogar();