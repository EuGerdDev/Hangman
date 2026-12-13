let selectedWord = "Galgenmännchen";
let fails = 0;

function showGuessedLetters() {
    let wordLetterContainer = document.getElementById("word-letter-container");
    wordLetterContainer.textContent = "";
    let viewingWord = "";
    
    for (let index = 0; index < selectedWord.length; index++) {
        let letter = selectedWord[index];
        letter = letter.toUpperCase();
        let viewingLetter = "_ ";
        let findLetter = false;
        for (let index = 0; index < guessed_letters.length; index++) {
            const guessed_letter = guessed_letters[index];
            if(guessed_letter == letter){
                findLetter = true;
            }
        }
        if(findLetter){
            viewingLetter = letter;
        }
        viewingWord += viewingLetter + " ";
    }
    
    wordLetterContainer.textContent = viewingWord;
}
function guessLetter(letter) {
    let exist = false;
    fails = 0;
    for (let index = 0; index < guessed_letters.length; index++) {
        const guessed_letter = guessed_letters[index];
        if(guessed_letter == letter){
            exist = true;
            break;
        }
    }
    if(exist){
        return;
    }
    guessed_letters.push(letter);
    wrong_letters = [];
    for (let index = 0; index < guessed_letters.length; index++) {
        const guessed_letter = guessed_letters[index];
        let letterInclude = false;
        for (let index = 0; index < selectedWord.length; index++) {
            let wordLetter = selectedWord[index];
            wordLetter = wordLetter.toUpperCase();
            if(guessed_letter == wordLetter){
                letterInclude = true;
            }
        }
        if(!letterInclude){
            fails += 1;
            wrong_letters.push(guessed_letter)
        }
    }
    document.getElementById("fails").textContent = fails;
    renderWrongLetters();
    showGuessedLetters();
}
function renderLetterOptions() {
    let letterOptionContainer = document.getElementById("letterOptionContainer");
    letterOptionContainer.innerHTML = ``;

    for (let index = 0; index < letters.length; index++) {
        const letter = letters[index];
        letterOptionContainer.innerHTML += `<button onclick="guessLetter('${letter}')">${letter}</button>`;
    }
}
function selectWord() {
    selectedWord = words[Math.floor(Math.random() * words.length)];
    guessed_letters = [];
    showGuessedLetters();
}
function renderWrongLetters() {
    let wrongLetterContainer = document.getElementById("wrongLetterContainer");
    wrongLetterContainer.textContent = wrong_letters;
    
}
selectWord();
showGuessedLetters();
renderLetterOptions();