const apiKey = "f452c25452778735e7f5797b9c16fa4e"; // <-- Coloque a sua chave real aqui dentro das aspas

const botao = document.getElementById('botao-buscar');
const inputCidade = document.getElementById('campo-cidade');

botao.addEventListener('click', () => {
    const cidade = inputCidade.value;
    if (cidade !== "") {
        buscarClima(cidade);
    } else {
        alert("Por favor, digite uma cidade!");
    }
});

function buscarClima(nomeDaCidade) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${nomeDaCidade}&appid=${apiKey}&units=metric&lang=pt_br`;

    fetch(url)
        .then(resposta => resposta.json())
        .then(dados => {
            // Esse log vai nos mostrar o que o servidor está devolvendo
            console.log("O que a API respondeu:", dados);

            if (!dados.main) {
                document.getElementById('resultado').innerHTML = `<p style="color: red;">Cidade não encontrada. Tente novamente!</p>`;
            } else {
                atualizarTela(dados);
            }
        })
        .catch(erro => {
            console.error("Erro na requisição:", erro);
        });
}

function atualizarTela(dados) {
    const resultadoDiv = document.getElementById('resultado');

    const nomeCidade = dados.name;
    const temperatura = Math.round(dados.main.temp); 
    const descricao = dados.weather[0].description;
    const umidade = dados.main.humidity;

    // Aplicando as classes novas do CSS para ficar lindão
    resultadoDiv.innerHTML = `
        <h3>${nomeCidade}</h3>
        <p class="temp-numero">${temperatura}°C</p>
        <p class="clima-desc">${descricao}</p>
        <p class="umidade-txt">💧 Umidade: ${umidade}%</p>
    `;
}