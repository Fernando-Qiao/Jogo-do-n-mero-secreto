let listaNumeros = [];
let limiteTentativas = 10
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

// Função texto
function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

// Exibição do texto
function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do numero secreto');
    exibirTextoNaTela('p', `Escolha um número entre 1 e ${limiteTentativas}`);
}

exibirMensagemInicial();

// Função chutes
function verificarChute() {
    let chute = document.querySelector('input').value;
    let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';

// Função chutes
    if (chute == numeroSecreto) {
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela('h1','Acertou');
        exibirTextoNaTela('p',mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p','O número secreto é menor');
        } else {
            exibirTextoNaTela('p','O número secreto é maior');
        }
        tentativas++;
        limparCampo()
    } 
    
}

// Gerador do número secreto
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * limiteTentativas + 1);
    let quantElementos = listaNumeros.length;
    // Limpar quand ochegar no limite
    if (quantElementos == limiteTentativas) {
        listaNumeros = [];
    }
    // Montar lista de números
    if (listaNumeros.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaNumeros.push(numeroEscolhido)
        return numeroEscolhido;
    }
}

//Limpar campo
function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

// Função reiniciar jogo
function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true)
}