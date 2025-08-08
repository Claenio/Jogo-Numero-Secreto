let listaDeNumerosSorteados = []; //LISTA DOS NÚMEROS
let dificuldade = 100;
let tentativas = 1; //VARIAVEL NÚMERO DE TENTATIVAS
let numeroAleatorio = gerarNumeroAleatorio(); //VARIAVEL NÚMERO ALEATÓRIO (SENDO CHAMADA DA FUNÇÃO GERARNUMEROALEATORIO)

//FUNÇÃO COM MENSAGEM INICIAL
function mensagemInicial(){
	exibirTextoNaTela("h1", "Jogo do número secreto");//CHAMANDO FUNÇÃO EXIBIR TEXTO NA TELA, PRAMETROS TAG H1 E TEXTO PERS.
	exibirTextoNaTela("p", `Escolha um número de 1 à ${dificuldade}`);//CHAMANDO FUNÇÃO EXIBIR TEXTO NA TELA, PARAMETROS TAG P E TEXTO PERS.
}
mensagemInicial(); //CHAMANDO MENSAGEM INICIAL

//FUNÇÃO PARA EDITAR OS TEXTOS DO HTML
function exibirTextoNaTela(tag, texto){
	let campo = document.querySelector(tag);
	campo.innerHTML = texto;
	responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate:1.2});
}
//FUNÇÃO PARA GERAR UM NÚMERO ALEATÓRIO
function gerarNumeroAleatorio(){
	let numeroEscolhido = parseInt(Math.random() * dificuldade + 1);
	let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

	if (quantidadeDeElementosNaLista == dificuldade){
		listaDeNumerosSorteados = [];
	}

	if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
		return gerarNumeroAleatorio();
	} else {
		listaDeNumerosSorteados.push(numeroEscolhido);
		return numeroEscolhido;
	}
}
//FUNÇÃO PARA LIMPAR O CAMPO INPUT
function limparCampo(){
	chute = document.querySelector("input");
	chute.value = "";
}

function verificarChute(){
	let chute = document.querySelector("input").value;
	let palavraTentativa = tentativas <= 1 ? "tentativa" : "tentativas";
	if (chute > numeroAleatorio){
		exibirTextoNaTela("p", `Número incorreto! O número é menor que ${chute}`);
	} else if (chute < numeroAleatorio) {
		exibirTextoNaTela("p", `Número incorreto! O número é maior que ${chute}`);
	} else {
		exibirTextoNaTela("p", `Parabéns! Você acertou o número secreto ${numeroAleatorio} com ${tentativas} ${palavraTentativa}!`);
		document.getElementById("reiniciar").removeAttribute("disabled");
	}
	tentativas++;
}

function reiniciarJogo(){
	numeroAleatorio = gerarNumeroAleatorio();
	limparCampo();
	tentativas = 1;
	mensagemInicial();
	document.getElementById("reiniciar").setAttribute("disabled",true);
}