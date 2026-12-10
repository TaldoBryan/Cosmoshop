import "../styles/Curiosidade.css";

const curiosidades = [
    "Um dia em Vênus (uma volta em torno de si mesmo) dura mais que o ano de Vênus.",
    "A luz do Sol leva cerca de 8 minutos e 20 segundos para chegar à Terra.",
    "A Lua se afasta da Terra cerca de 3,8 cm por ano.",
    "Júpiter tem mais que o dobro da massa de todos os outros planetas juntos.",
    "Saturno é, em média, menos denso que a água.",
    "O Monte Olimpo, em Marte, tem mais que o dobro da altura do Everest.",
    "Uma colher de chá de uma estrela de nêutrons pesaria bilhões de toneladas.",
    "O Sol concentra mais de 99% da massa do Sistema Solar.",
    "Vênus é o planeta mais quente do Sistema Solar, mesmo não sendo o mais próximo do Sol.",
    "Urano gira praticamente deitado em relação à sua órbita.",
    "Netuno leva cerca de 165 anos terrestres para dar uma volta no Sol.",
    "O pôr do sol em Marte tem tons azulados.",
    "A Lua mostra sempre a mesma face para a Terra.",
    "A galáxia de Andrômeda está a cerca de 2,5 milhões de anos-luz de nós.",
];

export default function Curiosidade() {
    const hoje = new Date();
    const dia = Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) / 86400000;

    return (
        <section className="curiosidade">
            <h2>Curiosidade do dia</h2>
            <p>{curiosidades[dia % curiosidades.length]}</p>
        </section>
    );
}