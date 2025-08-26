import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { languages } from './languages'
import {clsx} from 'clsx'
import { getFarewellText,getRandomWord } from './utils'


function App() {

  const [currentWord, setCurrentWord] = useState(getRandomWord())
  const [guessedLetters, setGuessedLetters]= useState([])
  console.log(guessedLetters)
  const alphaBet = "abcdefghijklmnopqrstuvwxyz"

  const wrongGuessCount = guessedLetters.filter(letter => !currentWord.includes(letter)).length
  const isGameWon = currentWord.split("").every(letter=>guessedLetters.includes(letter))
  const gameIsLost = wrongGuessCount >= languages.length - 1
  const isGameOver = isGameWon || gameIsLost

  function startNewGame(){
    setCurrentWord(getRandomWord())
    setGuessedLetters([])
  }
  

  function addGuessedLetters(letter) {
    setGuessedLetters(prevLetters => 
      prevLetters.includes(letter) ? prevLetters :
      [...prevLetters, letter])
    console.log(prevLetters)
  }

  const keyBoardElements = alphaBet.split("").map(letter=>{
     const isGuessed = guessedLetters.includes(letter)
        const isCorrect = isGuessed && currentWord.includes(letter)
        const isWrong = isGuessed && !currentWord.includes(letter)
        const className = clsx({
            correct: isCorrect,
            wrong: isWrong
        })
        
        console.log(className)
  return(
    <button key={letter} className={className} onClick={()=>addGuessedLetters(letter)}>{letter.toUpperCase()}</button>
  )
})
  const languageElement = languages.map((lang,index)=>{
    const isLanguageLost = index < wrongGuessCount
    const styles = {
      backgroundColor:lang.backgroundColor,
      color:lang.color
    }
   return(
  <span style={styles} className={`chip ${isLanguageLost ? "lost":""}`}>{lang.name}</span>
  )
})

const letterElements = currentWord.split("").map((letter,index)=>(
  <span key={index}>{guessedLetters.includes(letter)?letter.toUpperCase(): ""}</span>
))

const gamwStatusClass = clsx("game-status",{
  won:isGameWon,
  lost:gameIsLost

  

})
  return (
    <main>
            <header>
                <h1>Assembly: Endgame</h1>
                <p>Guess the word within 8 attempts to keep the
                programming world safe from Assembly!</p>
            </header>
            
            <section className={gamwStatusClass}>
              {isGameOver ? (
                    isGameWon ? (
                        <>
                            <h2>You win!</h2>
                            <p>Well done! 🎉</p>
                        </>
                    ) : (
                        <>
                            <h2>Game over!</h2>
                            <p>You lose! Better start learning Assembly 😭</p>
                        </>
                    )
                ) : (
                        null
                    )
                }
            </section>
            
            <section className="language-chips">
                {languageElement}
            </section>
            
            <section className="word">
                {letterElements}
            </section>
            
            <section className="keyboard">
                {keyBoardElements}
            </section>
            
            {isGameOver&&< button onClick={startNewGame} className="new-game">New Game</button>}
        </main>
  )
}

export default App
