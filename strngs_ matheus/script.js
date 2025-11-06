const botaoMostraPalavras = document.querySelector('#botao-palavrachave');

botaoMostraPalavras.addEventListener('click', mostraPalavrasChave);

function mostraPalavrasChave() {
    const texto = document.querySelector('#entrada-de-texto').value;
    const campoResultado = document.querySelector('#resultado-palavrachave');
    const palavraschave = processaTexto (texto);


    campoResultado.textContent = palavraschave.join(', ');
}

function processa Texto (texto) {
    let palavras = texto.split(/\P{L}+/u);


    const frequencia = contaFrequencias(palavras);
    let ordenadas = Object.keys(frequencia).sort(ordenaPalavra);
    for(let i in palavras){  
        palavras[i] = palavras[i].toLowerCase();
    }

    palavras = tiraPalavrasRuins(palavras);

    function  ordenaPalavra(p1, p2){
        return frequencia[p2] - frequencia[p1];
    }


    console.log(ordenadas);
    return ordenadas.slice(0,10);
    }

function conta Frequencias (palavras) {

    }

    function contaFrequencias(palavras){
        let frequencias = {};
    for(let i of palavras) {
        frequencias[i] = 0;
        for (let j of palavras) {
            if (i == j) {
                frequencias [i]++;
            }

        }        

     }       

    return frequencias;

    }


function tiraPalavrasRuins(palavras) {
    const PALAVRAS_RUINS = ["para", "uma", "nós"];
    const palavrasBoas = [];
    for (let palavra of palavras){
        if (!PALAVRAS_RUINS.has(palavra) && palavra.length > 2) {
    palavrasBoas.push(palavra);
        }
    }
return palavrasBoas;
}
