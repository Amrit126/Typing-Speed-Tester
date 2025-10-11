//Hard coded 20 sentences with 50-60 words
const sentences = [
    "Typing quickly and accurately requires focus, patience, and consistent practice, because speed without accuracy is meaningless, while accuracy without speed is slow. The best approach is to build both together until they naturally complement each other seamlessly every time.",

    "Discipline in typing practice teaches more than just how to press keys faster; it builds patience, focus, and determination. These qualities extend into life, reminding us that small, consistent efforts create progress that feels invisible until one day it becomes obvious.",

    "The keyboard is a simple tool, yet in the right hands it transforms thoughts into stories, ideas into code, and emotions into words. Mastering typing is less about speed and more about developing comfort and effortless fluency with your thoughts.",

    "When learning to type, beginners often worry too much about speed and forget accuracy. A better approach is to slow down, let muscle memory grow, and focus on precision first, because once accuracy becomes natural, speed will follow automatically without stress.",

    "Typing practice is like exercising a muscle. Each repetition builds strength, endurance, and familiarity. Skipping practice weakens progress, but consistent effort trains your brain and fingers to work together until typing feels effortless, like riding a bike without thinking consciously.",

    "The ability to type fluently is not just useful for exams or office work, but also for personal growth, creativity, and productivity. It removes friction from expressing ideas and allows thoughts to flow quickly into words without losing their momentum.",

    "Accuracy and speed are like two sides of the same coin in typing. Focusing only on one will limit growth. Practicing both at the same time allows you to build confidence, efficiency, and reliability, which are crucial for typing long passages.",

    "Imagine sitting at a desk with a blank screen in front of you. At first, typing feels slow and frustrating, but with steady practice your hands adapt, your brain relaxes, and eventually the words appear almost without conscious thought.",

    "Typing is one of the few skills where progress feels visible day by day. You can literally measure improvement in numbers, whether through words per minute, accuracy percentage, or error reduction, making it motivating to see your hard work pay off.",

    "A typing test is not just a challenge of speed but a challenge of focus. Every second counts, every mistake slows you down, and every correction requires time, reminding you that discipline matters more than reckless speed or empty effort.",

    "When practicing typing, distractions are the biggest enemy. A small noise, a stray thought, or even impatience can cause mistakes. Learning to remain calm and steady under pressure is part of mastering typing, just like mastering any other meaningful skill.",

    "Typing long passages helps build stamina. Short tests may measure bursts of speed, but extended sessions reveal focus, endurance, and accuracy. Practicing both styles ensures that you can type not only quickly, but also consistently, when faced with demanding situations.",

    "Many underestimate the value of typing practice, thinking it is outdated. Yet in reality, typing is everywhere: emails, coding, assignments, and communication. Those who type fluently gain an edge in productivity, efficiency, and confidence, saving countless hours over their lifetime.",

    "Progress in typing is often invisible until compared over time. One day you realize that your fingers move without hesitation, your accuracy is steady, and speed has improved naturally. That is the reward of consistent practice, patience, and discipline applied daily.",

    "Typing mistakes may feel frustrating, but they are part of learning. Each error highlights a weakness in focus, positioning, or rhythm. By identifying and correcting those weaknesses, you refine your skills and turn mistakes into stepping stones toward long-term mastery.",

    "To master typing, you need balance. Speed matters for efficiency, accuracy ensures clarity, and consistency provides reliability. Practicing with all three in mind creates a skill that is strong, useful, and dependable across every situation, whether professional work or personal writing.",

    "Typing practice should be approached like learning music. At first it feels awkward, mechanical, and slow. But with rhythm, consistency, and patience, your hands learn the keys like a pianist learns notes, eventually producing smooth and effortless movements without thought.",

    "Every sentence you type in practice builds habits. Good habits create fluency, while bad habits slow progress. That is why focusing on posture, hand placement, and accuracy early is crucial, because once habits are formed, they are much harder to change.",

    "Typing fluently allows you to capture thoughts before they disappear. Ideas are fragile, and without the ability to type quickly, they can vanish before you express them. Mastering typing ensures your creativity and thoughts are never limited by slow mechanics.",

    "Success in typing tests does not come from shortcuts but from persistence. Even five minutes of daily practice is enough to build progress over time, because consistency, not intensity, is the real secret behind developing mastery in any skill, typing included."
];

//-------------------------------------------------------------------------------------------------------

//Small animation when the page is loaded for the first time
document.addEventListener("DOMContentLoaded", () => {
    const main = document.querySelector(".main")

    setTimeout(() => {
        main.classList.add("loader")
    }, 500)
})

//-------------------------------------------------------------------------------------------------------

//Writing logic for score-board
const scoreBoard = document.querySelector(".scoreCount")

//Initialize the round to 1
let round = Number(JSON.parse(localStorage.getItem("round"))) || 1

//Store the records in the scores object
let scores = JSON.parse(localStorage.getItem("scores")) || {}

//Score of the only recent 5
function updateScoreBoard(wpm) {
    scores[round] = wpm

    //If the round exceeds 5 then start to remove form 1
    if (round > 5) {
        delete scores[round - 5]
    }
    round++

    localStorage.setItem("scores", JSON.stringify(scores))
    localStorage.setItem("round", JSON.stringify(round))
    renderScoreBoard()
}

//Function render Score Board
function renderScoreBoard() {
    scoreBoard.innerHTML = ""

    for (const [key, value] of Object.entries(scores)) {
        const p = document.createElement("p")
        p.textContent = `Round ${key} - ${value}wpm`

        scoreBoard.append(p)
    }
}

//Render the score board if there is any, when the page is loaded ofr the first time
renderScoreBoard()

const reset = document.querySelector(".reset")

reset.addEventListener("click", restartScoreBoard)

function restartScoreBoard() {
    localStorage.clear()
    scores = {}
    round = 1
    scoreBoard.innerHTML = ""
}

//-------------------------------------------------------------------------------------------------------

//Useful variables needed to tract currentIndex, currentWord and so on.
let sentence = ""

let totalWords

let wrongLetter = 0 //Only allows one continuous mistake

//Tracking the current Index
let currentIndex = 0

//Tracking the correct letter
let correctLetter = 0

let allSpans
let startTime
let endTime

const testDisplayDiv = document.querySelector(".test-display")
const h2TestDisplay = testDisplayDiv.querySelector("h2")
const clock = document.querySelector(".timer")

document.addEventListener("keydown", (e) => {
    if (e.key.length > 1 || currentIndex === allSpans.length) {
        return
    }

    //This will only allow to make up to one mistake not continuous mistakes
    if (e.key !== sentence[currentIndex] && wrongLetter > 0) return

    if (currentIndex === 0) {
        h2TestDisplay.style.display = "none"
        clock.style.display = "flex"
        timer()
        startTime = performance.now()
    }


    if (e.key === sentence[currentIndex]) {
        allSpans[currentIndex].style.color = "white"
        if (wrongLetter > 0) wrongLetter--
        correctLetter++;

    } else {
        allSpans[currentIndex].style.color = "crimson"
        wrongLetter++
    }

    currentIndex++

    allSpans[currentIndex - 1].style.textDecoration = "none"
    if (currentIndex < allSpans.length) {
        allSpans[currentIndex].style.textDecoration = "underline"
    }

    if (currentIndex === allSpans.length) {
        endTime = performance.now()
        clearInterval(countUp)

        const wpm = ((allSpans.length / 5) / ((endTime - startTime) / 60000)).toFixed(0)
        const acc = ((correctLetter / allSpans.length) * 100).toFixed(2)

        updateScoreBoard(wpm)
        showResultSection(wpm, acc)//Passing the arguments
    }
})

const minutes = document.querySelector(".minutes")
const seconds = document.querySelector(".seconds")
let countUp

function timer() {
    countUp = setInterval(() => {
        let second = Number(seconds.textContent) + 1
        seconds.textContent = String(second).padStart(2, "0")

        if (seconds.textContent === "60") {
            let minute = Number(minutes.textContent) + 1
            minutes.textContent = String(minute).padStart(2, "0")
            seconds.textContent = "00"
        }
    }, 1000)
}

//-------------------------------------------------------------------------------------------------------

//Targeting the element where sentence is being displayed
const sentenceDiv = document.querySelector(".sentence")
const displaySentence = sentenceDiv.querySelector("p")

//Targeting the start button that will show the test section
const start = document.querySelector(".start")
const description = document.querySelector(".description")
const testSection = document.querySelector(".test-display")

start.addEventListener("click", showTestSection)

function showTestSection() {
    setTimeout(() => {
        result.style.display = "none"
        description.style.display = "none"
        testSection.style.display = "flex"
        //Pick a random number between 0 and 19
        let random = Math.floor(Math.random() * 20)

        sentence = sentences[random]
        displaySentence.innerHTML = ""

        for (const letter of sentence) {
            const span = document.createElement("span")
            span.textContent = letter

            displaySentence.append(span)
        }
        allSpans = document.querySelectorAll("span")
        totalWords = sentence.split(" ")
    }, 200) //Delay 500 milliseconds
}

//-------------------------------------------------------------------------------------------------------

//Events for clicking restart button
const restart = document.querySelector(".restart")

restart.addEventListener("click", restartTest)

//Function to restart the test by initializing the value and the time
function restartTest() {
    clearInterval(countUp)
    initializeValue()

    restart.blur()
}

function initializeValue() {
    minutes.textContent = "00"
    seconds.textContent = "00"

    h2TestDisplay.style.display = "block"
    clock.style.display = "none"

    wrongLetter = 0
    currentIndex = 0
    correctLetter = 0

    allSpans.forEach(span => {
        span.style.color = "grey"
    })
}

//-------------------------------------------------------------------------------------------------------

//Showing the result section
const result = document.querySelector(".result")
const resultMsg = result.querySelector("p")

function showResultSection(wpm, acc) {
    initializeValue()

    testSection.style.display = "none"
    result.style.display = "flex"

    resultMsg.textContent = `Your speed was ${wpm} WPM with ${acc}% accuracy!`
}

//Writing logic for take again button
const takeAgain = document.querySelector(".take-again")

takeAgain.addEventListener("click", showTestSection)