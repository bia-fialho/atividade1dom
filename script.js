const titulo = document.querySelector('#titulo');
const botao = document.querySelector('#btn-mudar');
const caixa = document.querySelector('#caixa-magica');

let tamanhoAtual = 300;

botao.addEventListener('click', () => { 
    titulo.innerText = "DOM Manipulado com sucesso";
    titulo.style.color = "purple";
    document.body.style.backgroundColor = "#f0f0f0";
});

window.addEventListener('keydown', (event) => { 

    console.log("Você apertou a tecla " + event.key);

    caixa.innerText = event.key.toLowerCase();

    const tecla = event.key.toLowerCase();


    if (tecla === "r") {

        titulo.style.color = "red";
        titulo.innerText = "Você apertou a tecla R";
        caixa.style.backgroundColor = "#e02b2b";
        caixa.style.display = "flex";
        caixa.style.justifyContent = "center";
        caixa.style.alingItems = "center"

    } else if (tecla === "b") {
        titulo.style.color = "blue";
        titulo.innerText = "Você apertou a tecla B";
        caixa.style.backgroundColor = "#2e3ae2";
        caixa.style.display = "flex";
        caixa.style.justifyContent = "center";
        caixa.style.alingItems = "center"

    } else if (tecla === "g") {
        titulo.style.color = "green";
        titulo.innerText = "Você apertou a tecla G";
        caixa.style.backgroundColor = "#2ee249";
        caixa.style.display = "flex";
        caixa.style.justifyContent = "center";
        caixa.style.alingItems = "center"

    } else if (event.key === "Enter") {

        tamanhoAtual += 50;

    } else if (event.key === "Shift") {

        tamanhoAtual -= 50;

    } else if (event.key === "Backspace") {
        event.preventDefault();
        caixa.innerText = "";
    }
    caixa.style.width = tamanhoAtual + "px";
    caixa.style.height = tamanhoAtual + "px";
});