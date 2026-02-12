const sorular = [
    {
        soru: "JavaScript'te değişken tanımlamak için hangisi kullanılır?",
        secenekler: ["let", "variable", "define", "v"],
        cevap: "let"
    },
    {
        soru: "Hangisi bir dizi (array) metodudur?",
        secenekler: ["push()", "pull()", "add()", "insert()"],
        cevap: "push()"
    },
    {
        soru: "Hangisi HTML etiketidir?",
        secenekler: ["<div>", "<style>", "<script>", "Hepsi"],
        cevap: "Hepsi"
    },
    {
        soru: "DOM'un açılımı nedir?",
        secenekler: ["Data Object Model", "Document Object Model", "Digital Object Mode", "Document Operation Model"],
        cevap: "Document Object Model"
    }
];

let mevcutSoruIndex = 0;
let toplamPuan = 0; // camelCase

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const finalScore = document.getElementById("final-score");

startBtn.addEventListener("click", () => {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    soruGoster();
});

function soruGoster() {
    const soruData = sorular[mevcutSoruIndex];
    questionText.innerText = soruData.soru;
    optionsContainer.innerHTML = ""; 

    document.getElementById("question-number").innerText = `Soru ${mevcutSoruIndex + 1}/${sorular.length}`;

    soruData.secenekler.forEach(secenek => {
        const button = document.createElement("button");
        button.innerText = secenek;
        button.classList.add("option-btn");
        button.addEventListener("click", () => cevapKontrol(secenek));
        optionsContainer.appendChild(button);
    });
}

function cevapKontrol(secilen) {
    // Puanı Hesapla
    if (secilen === sorular[mevcutSoruIndex].cevap) {
        toplamPuan += 25; // Her doğru cevap 25 puan
        
        const scoreBoard = document.getElementById("score-board");
        scoreBoard.innerText = `Puan: ${toplamPuan}`;
        
        scoreBoard.style.color = "#ff0008"; 
    } 
    
    // Sıradaki Soruya Geç
    mevcutSoruIndex++;

    if (mevcutSoruIndex < sorular.length) {
        soruGoster(); 
    } else {
        sonucuGoster(); 
    }
}

function sonucuGoster() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    finalScore.innerText = toplamPuan;
}