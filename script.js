// ----------------------------------------------------------------
// 1. 📍 ประกาศตัวแปรและ DOM Elements ทั้งหมดไว้ข้างบน
// ----------------------------------------------------------------

let score = 0;
let currentQuestion = 0;
let username = "";
let timerInterval;
let timeLeft;
let selectedChapter = 1;

const chapterQuestions = {
    // บทที่ 1: คำถาม 4 ข้อ (ตัวอย่าง)
    1: [
        {
            question: "1. 10 ฐาน 2 มีค่าเท่ากับเท่าใดในระบบเลขฐานสิบ",
            options: ["1", "2", "3", "10"],
            answer: "2"
        },
        {
            question: "2. 101 ฐาน 2 มีค่าเท่ากับเท่าใดในระบบเลขฐานสิบ",
            options: ["3", "4", "5", "6"],
            answer: "5"
        },
        {
            question: "3. จงแปลง 110.11 ฐานสองให้เป็นเลขฐานสิบ",
            options: ["6.25", "6.50", "6.75", "7.25"],
            answer: "6.75"
        },
        {
            question: "4. จงแปลง 1101.01 ฐานสองเป็นเลขฐานสิบ",
            options: ["11.25", "13.50", "13.25", "15.25"],
            answer: "13.25"
        },
        {
            question: "5. จงแปลง 10101.011 เลชฐานสองให้เป็นเลขฐานสิบ",
            options: ["21.125", "21.250", "21.375", "23.375"],
            answer: "21.375"
        },
        {
            question: "6. เลขฐานสิบ '9' เมื่อแปลงเป็นเลขฐานสอง จะได้ค่าเท่ากับข้อใด?",
            options: ["1010", "1001", "1000", "1100"],
            answer: "1001"
        },
        {
            question: "7. เลขฐานสิง '1100' มีค่าเท่ากับเลขฐานสินในข้อใด?",
            options: ["100", "12", "14", "10"],
            answer: "12"
        },
        {
            question: "8. ผลลัพธ์ของ 101 + 001 ในระบบเลขฐานสองคือเท่าไหร่?",
            options: ["1010", "110", "100", "111"],
            answer: "110"
        },
        {
            question: "9. ข้อใด ไม่ใช่ สัญลักษณ์ที่ใช้ในระบบเลขฐานสอง?",
            options: ["2", "1", "0", "ถูกทุกข้อ"],
            answer: "2"
        },
        {
            question: "10. เลขฐานสิบ '15' เขียนเป็นเลขฐานสองได้อย่างไร?",
            options: ["10101", "1110", "10000", "1111"],
            answer: "1111"
        },
    ],

    // บทที่ 2: (ตอนนี้ว่างเปล่า คุณสามารถเพิ่มคำถามได้ที่นี่)
    2: [
        // เพิ่มคำถามสำหรับบทที่ 2
    ],
    
    // ... ไปจนถึงบทที่ 10
    10: [
        // ...
    ]
};

const chapterButtons = document.querySelectorAll('.chapter-buttons-container button');
const gameContainer = document.getElementById('game-container');
const questionElement = document.getElementById('question');
const answerButtons = document.querySelectorAll('.answer-btn');
const scoreDisplay = document.getElementById('score');
const timerBar = document.getElementById('timer-bar');
const timerCountdown = document.getElementById('timer-countdown');
const chapterSelectScreen = document.getElementById('chapter-select-screen');

const TIME_LIMIT = 45;

// --- DOM Elements (รวมไว้ที่นี่ทั้งหมด) ---
const bgMusic = document.getElementById("bg-music");
const muteBtn = document.getElementById("mute-btn");

// Modal (Error)
const modalContainer = document.getElementById("modal-container");
const modalOkBtn = document.getElementById("modal-ok-btn");
const modalCloseBtn = document.querySelector(".close-btn"); // (ปุ่มปิดของ Error Modal)
const modalMessage = document.getElementById("modal-message");

// Modal (Tutorial)
const tutorialModal = document.getElementById("tutorial-modal");
const tutorialCloseBtn = document.querySelector(".tutorial-close-btn"); 
const tutorialOkBtn = document.getElementById("tutorial-ok-btn");

// Game Elements
const timerCountdownEl = document.getElementById("timer-countdown");

// ----------------------------------------------------------------
// 2. 🌟 ส่วนของ Tutorial Modal
// ----------------------------------------------------------------

// Event Listener สำหรับปุ่ม '❔' (ที่สร้างด้วย CSS)
document.getElementById("name-screen").addEventListener("click", (event) => {
    const rect = event.currentTarget.getBoundingClientRect(); 
  
    // ตรวจสอบว่าคลิกที่มุมขวาบน (ตำแหน่งของ '❔')
    if (event.clientX > (rect.right - 60) && event.clientY < (rect.top + 60)){
        showTutorialModal();
    }
});

function showTutorialModal(){
    if (tutorialModal) tutorialModal.classList.add("active");
}

function closeTutorialModal(){
    if (tutorialModal) tutorialModal.classList.remove("active");
}

if (tutorialCloseBtn) {
    tutorialCloseBtn.addEventListener("click", closeTutorialModal);
}

if (tutorialOkBtn) {
    tutorialOkBtn.addEventListener("click", () => {
        localStorage.setItem("hasSeenTutorial", "true");
        closeTutorialModal();
    });
}

// เมื่อโหลดหน้าเว็บ
window.onload = () => {
    // 1. แสดง Tutorial ถ้ายังไม่เคยเห็น
    if (localStorage.getItem("hasSeenTutorial") !== "true"){
        showTutorialModal();
    }
    // 2. พยายามเล่นเพลง
    if (bgMusic && bgMusic.paused && muteBtn && muteBtn.textContent === "🔊"){
        bgMusic.play().catch(error => console.error("Autoplay failed on load:", error));
    }
};


// ----------------------------------------------------------------
// 3. 🚨 ส่วนของ Error Modal
// ----------------------------------------------------------------

if (!modalMessage){
    console.error("ERROR: ไม่พบ id='modal-message' ในHTML!");  
}

function showModal(message) {
    if(modalMessage) modalMessage.textContent = message;
    if(modalContainer) modalContainer.classList.add("active");
}

function closeModal() {
    if(modalContainer) modalContainer.classList.remove("active");
}

if(modalOkBtn) modalOkBtn.addEventListener("click", closeModal);
if(modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);


// ----------------------------------------------------------------
// 4. 🚀 ส่วนของ Game Logic
// ----------------------------------------------------------------

function showSection(id) {
    document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
    const element = document.getElementById(id);
    if (element) element.classList.add("active");
}

// 4.1 🆕 ฟังก์ชัน Shuffle Array (เพื่อให้ loadQuestion ทำงาน)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// --- Timer ---
function updateTimer(){
    timeLeft--; 
    if(timerCountdownEl) timerCountdownEl.textContent = timeLeft;

    const timerBar = document.getElementById("timer-bar");
    if (timerBar) {
        const widthPercentage = (timeLeft / TIME_LIMIT) * 100;
        timerBar.style.width = widthPercentage + "%";
        
        if (timeLeft <= 3) {
            timerBar.classList.add("low-time");
        } else {
            timerBar.classList.remove("low-time");
        }
    }

    if (timeLeft <= 0){
        clearInterval(timerInterval);
        if(timerCountdownEl) timerCountdownEl.textContent = "0";

        const currentQ = chapterQuestions[selectedChapter][currentQuestion];
        checkAnswer(null, String(currentQ.answer));
    }
}

// --- Game Flow ---

// 4.2 เริ่มเกม
document.getElementById("start-game-img-btn").addEventListener("click", () => {
    const inputEl = document.getElementById("username");
    const input = inputEl ? inputEl.value.trim() : "";

    if (!input) {
        return showModal("กรุณากรอกชื่อของคุณเพื่อเริ่มเกม!");
    }
    username = input;

    updateUserTotalScore();
    checkAndUnlockChapters();

    showSection("chapter-select-screen");

        // พยายามเล่นเพลง (ถ้ายังไม่เล่น)
    if (bgMusic && bgMusic.paused) {
        bgMusic.play().then(() => {
            if(muteBtn) muteBtn.textContent = "🔊";
        }).catch(error => {
            console.error("Autoplay failed on start:", error);
        });
    }
});

// 4.3 🆕 การเชื่อมต่อปุ่ม Chapter (ย้ายออกมาด้านนอก เพื่อให้ทำงานได้เมื่อโหลดหน้าเว็บ)
document.querySelectorAll(".chapter-buttons-container button").forEach(button => {
    button.addEventListener("click", (event) => {
        // ใช้ event.currentTarget เพราะเราใช้ forEach loop บน Element button
        const targetElement = event.currentTarget; 

        const chapterId = parseInt(targetElement.dataset.chapter);

        if (targetElement.classList.contains("locked")){
            showModal("บทนี้ยังไม่ถูกปลดล็อค!");
            return;
        }
        
        // ตรวจสอบว่ามีคำถามสำหรับบทนี้หรือไม่
        if (chapterQuestions[chapterId] && chapterQuestions[chapterId].length > 0){
            selectedChapter = chapterId;
            showSection("loading-screen");

            setTimeout(() => {
                score = 0;
                currentQuestion = 0;
                
                const scoreEl = document.getElementById("score");
                if(scoreEl) scoreEl.innerText = score;
                
                showSection("game-container");
                loadQuestion();
            },1500);
        } else {
            showModal(`บทที่ ${chapterId} ยังไม่มีคำถามถูกกำหนดไว้!`);
        }
    });
});


// 4.4 โหลดคำถาม
function loadQuestion() {
    // 1. ดึงชุดคำถามของ Chapter ที่ถูกเลือก
    const currentQuestionsSet = chapterQuestions[selectedChapter];

    if (!currentQuestionsSet || currentQuestion >= currentQuestionsSet.length) {
        endGame();
        return;
    }
    const q = currentQuestionsSet[currentQuestion];

    const shuffledOptions = [...q.options];
    shuffleArray(shuffledOptions); // ✅ ตอนนี้ฟังก์ชันนี้มีอยู่แล้ว

    const questionEl = document.getElementById("question");
    if(questionEl) questionEl.innerText = q.question;
    
    timeLeft = TIME_LIMIT;
    if(timerCountdownEl) timerCountdownEl.textContent = timeLeft;

    const timerBar = document.getElementById("timer-bar");
    if (timerBar) {
        timerBar.style.width = "100%";
        timerBar.classList.remove("low-time");
    }

    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);

    const buttons = document.querySelectorAll(".answer-btn");
    buttons.forEach((btn, i) => {
        btn.classList.remove("correct", "incorrect", "disabled"); 

        if (shuffledOptions[i] !== undefined) { 
            btn.innerText = shuffledOptions[i];
            btn.onclick = () => checkAnswer(String(shuffledOptions[i]), String(q.answer));
        }
    });
}

// 4.5 ตรวจคำตอบ
function checkAnswer(selected, correct) {
    clearInterval(timerInterval);

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(btn => {
        btn.onclick = null;
        btn.classList.add("disabled");

        // เทียบค่าแบบ String เพื่อความแม่นยำ (เช่น 10 vs "10")
        const btnText = String(btn.innerText);
        
        if (btnText === correct) {
            btn.classList.add("correct");
      } else if (btnText === selected) {
            btn.classList.add("incorrect");
        }
    });
  
    if (selected === correct) {
        score++; // เพิ่มคะแนน
      
        // ⭐ การแก้ไขที่สำคัญ: อัปเดตคะแนนบนหน้าจอทันทีเมื่อตอบถูก
        const scoreEl = document.getElementById("score");
        if(scoreEl) scoreEl.innerText = score; 
    }

    setTimeout(() => {
        currentQuestion++;

        const totalQuestions = chapterQuestions[selectedChapter].length;

        if (currentQuestion < totalQuestions) {
            loadQuestion();
        } else {
            endGame();
        }
    }, 1500);
}

// 4.6 จบเกม
function endGame() {
    clearInterval(timerInterval);
    showSection("result-screen");

    let allUserScores = JSON.parse(localStorage.getItem("binaryFunUserScores")) || {};
    

    let currentTotal = allUserScores[username] || 0;

    currentTotal += score; // เอาคะแนนรอบนี้ไปบวกเพิ่ม

    allUserScores[username] = currentTotal;

    localStorage.setItem("binaryFunUserScores", JSON.stringify(allUserScores));

    const finalNameEl = document.getElementById("final-name");
    if(finalNameEl) finalNameEl.innerText = username;

    const currentQuestionsSet = chapterQuestions[selectedChapter];
    const totalQuestions = currentQuestionsSet ? currentQuestionsSet.length : 0;

    const finalScoreEl = document.getElementById("final-score");
    if(finalScoreEl) finalScoreEl.innerText = score + " / " + totalQuestions;

    saveHighscore(username, score);
    showHighscores();
}

// ----------------------------------------------------------------
// 5. 🏆 ส่วนของ Highscore
// ----------------------------------------------------------------

function saveHighscore(name, score) {
    let highscores= JSON.parse(localStorage.getItem("highscores")) || [];
    const newEntry = {
      name: name,
      score: score,
      date: new Date().toISOString()
    };
  highscores.push(newEntry);

  highscores.sort((a,b) => b.score - a.score);

  highscores = highscores.slice(0, 100);

  localStorage.setItem("highscores", JSON.stringify(highscores));
}

function showHighscores() {
    const list = document.getElementById("highscore-list");
    if (!list) {
        console.error("ERROR: ไม่พบเห็น Element id='highscore-list'");
        return;
    }

    list.innerHTML = "";
    
    let highscores = [];
    try {
        highscores = JSON.parse(localStorage.getItem("highscores")) || [];
    } catch (e) {
        console.error("Failed to read Highscores", e);
        return;
    }
    const allScores = highscores;

    if(allScores.length === 0){
        const li = document.createElement("li");
        li.textContent = "ยังไม่มีข้อมูลอันดับ";
        li.style.textAlign = "center";
        list.appendChild(li);
        return;
    }

    allScores.forEach((entry, i) => {
        const li = document.createElement("li");
        let rankDisplay;

        switch (i) {
            case 0:
                rankDisplay = "🥇";
                li.classList.add("rank-gold");
                break;
            case 1:
                rankDisplay = "🥈";
                li.classList.add("rank-silver");
                break;
            case 2:
                rankDisplay = "🥉";
                li.classList.add("rank-bronze");
                break;
            default:
                rankDisplay = `${i + 1}.`;
        }

        li.textContent = `${rankDisplay} ${entry.name} — ${entry.score} คะแนน`;
        list.appendChild(li);
    });
}

// ----------------------------------------------------------------
// 6. 🎵 ส่วนควบคุม (เล่นอีกครั้ง / ปิดเสียง)
// ----------------------------------------------------------------

// เล่นอีกครั้ง
document.getElementById("play-again-btn").addEventListener("click", () => {
    const usernameEl = document.getElementById("username");
    if(usernameEl) usernameEl.value = "";
    showSection("chapter-select-screen");
});

// ปิด/เปิดเสียง
if (muteBtn) {
    muteBtn.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                muteBtn.textContent = "🔊";
            }).catch(error => {
                console.error("Autoplay Failed:", error);
            });
        } else {
            bgMusic.pause(); 
            muteBtn.textContent = "🔇";
        }
    });
}

const backButton = document.getElementById("back-to-menu-btn");

if (backButton) {
    backButton.addEventListener("click", () => {
        showSection("name-screen");
    })
}

/* ระบบสะสมคะแนน */
function updateUserTotalScore() {
    if (!username){
        const scoreEl = document.getElementById("player-total-score");
        if (scoreEl) scoreEl.innerText = "0" ;
        return;
    }
    
    const allUserScores = JSON.parse(localStorage.getItem("binaryFunUserScores")) || {};

    const myScore = allUserScores[username] || 0;

    const scoreEl = document.getElementById("player-total-score");
    if (scoreEl){
        scoreEl.innerText = myScore;
    }
}

// อัปเดตตอนกดปุ่มเริ่มเกม
const originalStartBtn = document.getElementById("start-game-img-btn");
if (originalStartBtn) {
    // ✅ แก้ไขคำผิดตรงนี้เรียบร้อยครับ
    originalStartBtn.addEventListener("click", updateUserTotalScore);
}

// อัปเดตตอนกดเล่นอีกครั้ง
const originalPlayAgainBtn = document.getElementById("play-again-btn");
if (originalPlayAgainBtn) {
    originalPlayAgainBtn.addEventListener("click", updateUserTotalScore);
}

// อัปเดตทันทีเมื่อโหลดหน้าเว็บเสร็จ
window.addEventListener("load", updateUserTotalScore);

function checkAndUnlockChapters() {
    let totalScore = 0;
    if (username) {
        const allUserScores = JSON.parse(localStorage.getItem("binaryFunUserScores")) || {};
        totalScore = allUserScores[username] || 0;
    }
    // กติกาปลดล็อค 
    const unlockRules = {
        2: 10,
        3: 50,
        4: 100,
        5: 150,
        6: 200,
        7: 300,
        8: 400,
        9: 500,
        10: 1000,
    }
    for (const [chapter, requiredScore] of Object.entries(unlockRules)) {
        const btn = document.querySelector(`.chapter${chapter}-img-btn`);

        if (btn){
            if (totalScore >= requiredScore) {
                btn.classList.remove("locked");
            } else {
                btn.classList.add("locked")
            }
        }
    }
}

// ----------------------------------------------------------------
// 🔗 เชื่อมต่อระบบ (Hooks)
// ----------------------------------------------------------------

// ให้เรียกฟังก์ชันปลดล็อคด่าน ทุกครั้งที่คะแนนมีการเปลี่ยนแปลง หรือโหลดหน้า
// 1. ตอนโหลดหน้าเว็บครั้งแรก
window.addEventListener("load", checkAndUnlockChapters);

// 2. ตอนกดปุ่ม "Start Game" (เผื่อกลับมาจากเล่นเสร็จ)
if (originalStartBtn) {
    originalStartBtn.addEventListener("click", checkAndUnlockChapters);
}

// 3. ตอนกดปุ่ม "เล่นอีกครั้ง"
if (originalPlayAgainBtn) {
    originalPlayAgainBtn.addEventListener("click", checkAndUnlockChapters);
}

// 4. ตอนกดปุ่ม "กลับสู่เมนูหลัก"
if (backButton) {
    backButton.addEventListener("click", checkAndUnlockChapters);
}
