let selectedWord = "Galgenmännchen";
let guessedWord = "";
let fails = 0;
let word_streak = 0;
let letter_streak = 0;
let maxFails = 10;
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
    if (guessed_letters.includes(letter)) {
        exist = true;
    }
    let word = selectedWord.toUpperCase();
    if(word.includes(letter)){
        letter_streak += 1;
    }else{
        letter_streak = 0;
    }
    document.getElementById("letter_streak").textContent = "Buchstaben-Serie: " + letter_streak;
    
    guessed_letters.push(letter);
    console.log(letter_streak)
    renderWrongLetters();
    showGuessedLetters();
    renderLetterOptions();
    if(exist){
        return;
    }
    wrong_letters = [];
    const upperWord = selectedWord.toUpperCase();

    for (const guessed_letter of guessed_letters) {
        if (upperWord.includes(guessed_letter)) {
            correct_letters.push(guessed_letter);
        } else {
            fails += 1;
            wrong_letters.push(guessed_letter);
        }
    }
    if(fails >= 10){
        word_streak = 0;
    }else{
        let selectedUpperCaseWord = selectedWord.toUpperCase();
        guessedWord = "";

        for (let upperCaseWordLetter of selectedUpperCaseWord) {
            if (guessed_letters.includes(upperCaseWordLetter)) {
                guessedWord += upperCaseWordLetter;
                console.log(upperCaseWordLetter, guessedWord, selectedUpperCaseWord)
            }
        }

        if (guessedWord == selectedUpperCaseWord) {
            word_streak += 1;
        }
    }
    document.getElementById("word_streak").textContent = "Wort-Serie: " + word_streak;
    renderWrongLetters();
    showGuessedLetters();
    renderLetterOptions();
}
function renderLetterOptions() {
    let letterOptionContainer = document.getElementById("letterOptionContainer");
    letterOptionContainer.innerHTML = ``;
    let upperCaseWord = selectedWord.toUpperCase();
    for (let index = 0; index < letters.length; index++) {
        const letter = letters[index];
       
        const isGuessed = guessed_letters.includes(letter);
        const isWrong = isGuessed && !upperCaseWord.includes(letter);
        const isCorrect = isGuessed && upperCaseWord.includes(letter);
        
        let disabled = "";
        let status = "";
        if(isWrong){
            disabled = "disabled";
            status = "disabled";
        }
        if(isCorrect){
            status = "correct";
        }
        
        letterOptionContainer.innerHTML += `<button class="letterGuessOptionButton ${status}" onclick="guessLetter('${letter}')" ${disabled}>${letter}</button>`;
    }
}
function selectWord() {
    selectedWord = words[Math.floor(Math.random() * words.length)];
    guessed_letters = [];
    wrong_letters = [];
    fails = 0;
    renderWrongLetters();
    showGuessedLetters();
    renderLetterOptions();
}
function renderWrongLetters() {
    let wrongLetterContainer = document.getElementById("wrongLetterContainer");
    document.getElementById("fails").textContent = fails;
    wrongLetterContainer.textContent = "Falsch geratene Buchstaben: ";
    if(wrong_letters.length == 0){
        wrongLetterContainer.textContent += " Keine"
    }
    for (let index = 0; index < wrong_letters.length; index++) {
        const wrong_letter = wrong_letters[index];
        let comma = "";
        if(index + 1 < wrong_letters.length){
            comma = ",";
        }
        wrongLetterContainer.textContent += wrong_letter + "" + comma + " ";
    }
    
}
selectWord();
showGuessedLetters();
renderLetterOptions();
