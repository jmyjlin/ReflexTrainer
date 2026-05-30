// Author: Jimmy Lin
// Date: 12-08-2025
// Purpose: Reflex game which logs user's scores
// generates a random letter and displays it on the screen
function showRandomLetter () {
    numberOfRounds += 1
    randomNumber = randint(1, 4)
    if (randomNumber == 1) {
        letter = "R"
    } else if (randomNumber == 2) {
        letter = "G"
    } else if (randomNumber == 3) {
        letter = "B"
    }
    basic.showString(letter)
}
// "button" to select R (1) as answer
input.onPinPressed(TouchPin.P0, function () {
    if (gameStarted == true) {
        if (letter == "R") {
            correctLetter()
        } else {
            wrongLetter()
        }
    }
})
// when user selects correct letter, score goes up by 1 and correct symbol + happy music plays
function correctLetter () {
    score += 1
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    basic.showIcon(IconNames.Yes)
    basic.pause(1000)
    numberCorrect += 1
    basic.clearScreen()
    showRandomLetter()
}
// does start countdown and displays random letter on screen for user to answer
function startGame () {
    showingStart = true
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.showString("GO")
    basic.clearScreen()
    showingStart = false
    showRandomLetter()
}
// resets the game
input.onButtonPressed(Button.A, function () {
    if (gameStarted == true) {
        if (showingStart == false) {
            gameOver()
        }
    }
})
// when user selects wrong letter, wrong symbol + sad (kinda) music plays
function wrongLetter () {
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.PowerDown), music.PlaybackMode.InBackground)
    basic.showIcon(IconNames.No)
    basic.pause(1000)
    numberWrong += 1
    basic.clearScreen()
    showRandomLetter()
}
// "button" to select B (3) as answer
input.onPinPressed(TouchPin.P2, function () {
    if (gameStarted == true) {
        if (letter == "B") {
            correctLetter()
        } else {
            wrongLetter()
        }
    }
})
// ends game and resets everything
function gameOver () {
    gameStarted = false
    showingGameOver = true
    // logs user's game data
    datalogger.log(
    datalogger.createCV("score", score),
    datalogger.createCV("correct", numberCorrect),
    datalogger.createCV("wrong", numberWrong)
    )
    basic.clearScreen()
    basic.showString("GAME OVER")
    basic.clearScreen()
    basic.showString("SCORE")
    basic.clearScreen()
    basic.showNumber(score)
    basic.pause(2000)
    score = 0
    numberOfRounds = 0
    numberCorrect = 0
    numberWrong = 0
    basic.clearScreen()
    showingGameOver = false
}
// easter egg (plays music and displays a face with sunglasses)
input.onButtonPressed(Button.AB, function () {
    if (gameStarted == false) {
        if (showingHighScore == false) {
            if (showingGameOver == false) {
                music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Punchline), music.PlaybackMode.InBackground)
                basic.showIcon(IconNames.Fabulous)
                basic.pause(2400)
                basic.clearScreen()
            }
        }
    }
})
// tells user their highest score
input.onButtonPressed(Button.B, function () {
    if (gameStarted == false) {
        if (showingGameOver == false) {
            showingHighScore = true
            basic.showString("HIGH SCORE")
            basic.showNumber(highScore)
            basic.pause(2000)
            basic.clearScreen()
            showingHighScore = false
        }
    }
})
// "button" to select G (2) as answer
input.onPinPressed(TouchPin.P1, function () {
    if (gameStarted == true) {
        if (letter == "G") {
            correctLetter()
        } else {
            wrongLetter()
        }
    }
})
// starts game
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    if (gameStarted == false) {
        if (showingHighScore == false) {
            if (showingGameOver == false) {
                gameStarted = true
                startGame()
            }
        }
    }
})
let showingHighScore = false
let letter = ""
let randomNumber = 0
let showingStart = false
let showingGameOver = false
let highScore = 0
let numberWrong = 0
let numberCorrect = 0
let numberOfRounds = 0
let gameStarted = false
let score = 0
score = 0
gameStarted = false
numberOfRounds = 0
numberCorrect = 0
numberWrong = 0
highScore = 0
showingGameOver = false
showingStart = false
basic.forever(function () {
    // ends game when user hits round 20
    if (numberOfRounds >= 21) {
        gameOver()
    }
    // determines highest score from all attempts
    if (score > highScore) {
        highScore = score
    }
})
