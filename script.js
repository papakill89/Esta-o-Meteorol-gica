// ===============================
// ESTAÇÃO METEOROLÓGICA ESCOLAR
// API: Open-Meteo (Gratuita)
// https://open-meteo.com/
// ===============================

const botao = document.getElementById("buscar");

botao.addEventListener("click", buscarCidade);

async function buscarCidade() {

    const cidade = document.getElementById("cidade").value.trim();

    if (cidade === "") {
        alert("Digite o nome de uma cidade.");
        return;
    }

    try {

        // Procura a cidade
        const geo = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt&format=json`
        );

        const geoDados = await geo.json();

        if (!geoDados.results) {
            alert("Cidade não encontrada.");
            return;
        }

        const local = geoDados.results[0];

        const latitude = local.latitude;
        const longitude = local.longitude;

        // Busca os dados meteorológicos
        const clima = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=auto`
        );

        const dados = await clima.json();

        mostrarDados(local, dados.current);

    } catch (erro) {

        console.error(erro);
        alert("Erro ao acessar a API.");

    }

}

function mostrarDados(local, clima) {

    document.getElementById("nomeCidade").innerHTML =
        `${local.name}, ${local.country}`;

    document.getElementById("temperatura").innerHTML =
        `${Math.round(clima.temperature_2m)}°C`;

    document.getElementById("sensacao").innerHTML =
        `${Math.round(clima.apparent_temperature)}°C`;

    document.getElementById("umidade").innerHTML =
        `${clima.relative_humidity_2m}%`;

    document.getElementById("vento").innerHTML =
        `${Math.round(clima.wind_speed_10m)} km/h`;

    document.getElementById("descricao").innerHTML =
        traduzirCodigo(clima.weather_code);

    document.getElementById("icone").src =
        obterIcone(clima.weather_code);

}

// ===============================
// Traduz os códigos da Open-Meteo
// ===============================

function traduzirCodigo(codigo) {

    const descricao = {

        0: "Céu limpo",
        1: "Predominantemente limpo",
        2: "Parcialmente nublado",
        3: "Nublado",

        45: "Neblina",
        48: "Neblina com gelo",

        51: "Garoa fraca",
        53: "Garoa",
        55: "Garoa intensa",

        56: "Garoa congelante",
        57: "Garoa congelante forte",

        61: "Chuva fraca",
        63: "Chuva",
        65: "Chuva forte",

        66: "Chuva congelante",
        67: "Chuva congelante intensa",

        71: "Neve fraca",
        73: "Neve",
        75: "Neve forte",

        77: "Granizo",

        80: "Pancadas fracas",
        81: "Pancadas moderadas",
        82: "Pancadas fortes",

        85: "Nevasca fraca",
        86: "Nevasca intensa",

        95: "Tempestade",

        96: "Tempestade com granizo",

        99: "Tempestade forte com granizo"

    };

    return descricao[codigo] || "Condição desconhecida";

}

// ===============================
// Ícones
// ===============================

function obterIcone(codigo) {

    if (codigo === 0)
        return "https://cdn-icons-png.flaticon.com/512/869/869869.png";

    if ([1,2].includes(codigo))
        return "https://cdn-icons-png.flaticon.com/512/1163/1163661.png";

    if (codigo === 3)
        return "https://cdn-icons-png.flaticon.com/512/414/414825.png";

    if ([45,48].includes(codigo))
        return "https://cdn-icons-png.flaticon.com/512/4005/4005901.png";

    if ([51,53,55,61,63,65,80,81,82].includes(codigo))
        return "https://cdn-icons-png.flaticon.com/512/3351/3351979.png";

    if ([71,73,75,77,85,86].includes(codigo))
        return "https://cdn-icons-png.flaticon.com/512/642/642102.png";

    if ([95,96,99].includes(codigo))
        return "https://cdn-icons-png.flaticon.com/512/1146/1146869.png";

    return "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";

}