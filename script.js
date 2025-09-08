// --- Passo 1: Simular nosso banco de dados ---
// Cada objeto representa uma planta com suas propriedades e os caminhos de imagem.
let plants = [
    {
        id: 1,
        name: "Tomatinho",
        moisture: 75, // Começa bem regada
        image: {
            happy: "imagens/tomatinho-feliz.jpg",
            thirsty: "imagens/tomatinho-com-sede.jpg"
        }
    },
    {
        id: 2,
        name: "Manjericão",
        moisture: 40, // Começa com um pouco de sede
        image: {
            happy: "imagens/manjericao-feliz.jpg",
            thirsty: "imagens/manjericao-com-sede.jpg"
        }
    },
    {
        id: 3,
        name: "Coentro",
        moisture: 60,
        image: {
            happy: "imagens/coentro-feliz.jpg",
            thirsty: "imagens/coentro-com-sede.jpg"
        }
    }
];

// Limiar: se a umidade for menor que isso, a planta está com sede.
const MOISTURE_THRESHOLD = 50;

// --- Passo 2: Pegar o contêiner principal do HTML ---
const plantContainer = document.getElementById('plant-container');

// --- Passo 3: Função para renderizar (desenhar) as plantas na tela ---
function renderPlants() {
    plantContainer.innerHTML = '';

    plants.forEach(plant => {
        const plantCard = document.createElement('div');
        plantCard.classList.add('plant-card');

        let statusText = (plant.moisture >= MOISTURE_THRESHOLD) ? "Feliz" : "Com Sede!";
        let statusClass = (plant.moisture >= MOISTURE_THRESHOLD) ? "status-happy" : "status-thirsty";

        // **PARTE ALTERADA:** Seleciona o caminho de imagem correto
        let currentImage = (plant.moisture >= MOISTURE_THRESHOLD) ? plant.image.happy : plant.image.thirsty;

        plantCard.innerHTML = `
            <img src="${currentImage}" alt="Imagem da Planta">
            <h2>${plant.name}</h2>
            <p>Status: <span class="${statusClass}">${statusText}</span></p>
            <p>Umidade do Solo: <span>${plant.moisture}</span>%</p>
            <button onclick="waterPlant(${plant.id})">Regar Planta</button>
        `;

        plantContainer.appendChild(plantCard);
    });
}

// --- Passo 4: Função para regar a planta ---
function waterPlant(plantId) {
    const plantToWater = plants.find(p => p.id === plantId);

    if (plantToWater) {
        console.log(`Regando a planta: ${plantToWater.name}`);
        plantToWater.moisture = 100;
        renderPlants();
    }
}

// --- Passo 5: Simular o solo secando com o tempo ---
setInterval(() => {
    plants.forEach(plant => {
        if (plant.moisture > 0) {
            plant.moisture -= Math.floor(Math.random() * 3) + 1;
        }
    });
    renderPlants();
}, 3000);

// --- Passo 6: Chamar a função pela primeira vez para iniciar tudo! ---
renderPlants();