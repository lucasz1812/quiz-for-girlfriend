"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Calendar, Trophy, Utensils, Dumbbell, Palette, Coffee, Zap } from "lucide-react"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  icon: React.ReactNode
  category: string
}

const questions: Question[] = [
  {
    id: 1,
    question: "Qual é seu apelido?",
    options: ["Paulinha", "Paulete"],
    correctAnswer: 1,
    icon: <Calendar className="w-6 h-6 text-pink-600" />,
    category: "Nosso Amor",
  },
  {
    id: 2,
    question: "Qual nosso vício?",
    options: ["Nosso Kantinho", "Toca do Açaí", "Thunder Cookies", "3 do Rio"],
    correctAnswer: 1,
    icon: <Trophy className="w-6 h-6 text-pink-600" />,
    category: "Momentos Juntos",
  },
  {
    id: 3,
    question: "Qual é o nosso passatempo?",
    options: ["Filme", "Série", "Futebol", "Dormir"],
    correctAnswer: 2,
    icon: <Utensils className="w-6 h-6 text-pink-600" />,
    category: "Diversão",
  },
  {
    id: 4,
    question: "Qual é o nosso dia favorito na academia?",
    options: ["Upper", "Lower", "Cardio", "Day off"],
    correctAnswer: 0,
    icon: <Dumbbell className="w-6 h-6 text-pink-600" />,
    category: "Fitness",
  },
  {
    id: 5,
    question: "Nosso primeiro encontro?",
    options: ["Cinema", "Praça de Salé", "Shopping", "Sorveteria"],
    correctAnswer: 1,
    icon: <Palette className="w-6 h-6 text-pink-600" />,
    category: "Nossa História",
  },
  {
    id: 6,
    question: "Quando foi nosso primeiro Filme?",
    options: ["Moana 2 ", "Homem aranha", "Divertidamente 2", "Todos menos você"],
    correctAnswer: 1,
    icon: <Coffee className="w-6 h-6 text-pink-600" />,
    category: "Momentos Especiais",
  },
  {
    id: 7,
    question: "Qual é o nosso animal favorito?",
    options: ["Spayke", "Spaykão", "Spaykinho"],
    correctAnswer: 1,
    icon: <Zap className="w-6 h-6 text-pink-600" />,
    category: "Nosso Mascote",
  },
]

function TicTacToe() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null))
  const [isPlayerTurn, setIsPlayerTurn] = useState(true)
  const [winner, setWinner] = useState<string | null>(null)
  const [gameOver, setGameOver] = useState(false)

  const checkWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2],[3, 4, 5],[6, 7, 8],
      [0, 3, 6],[1, 4, 7],[2, 5, 8],
      [0, 4, 8],[2, 4, 6],
    ]
    for (let [a,b,c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  const handleClick = (index: number) => {
    if (board[index] || winner || gameOver) return
    const newBoard = [...board]
    newBoard[index] = isPlayerTurn ? "🤍" : "💗"
    setBoard(newBoard)

    const gameWinner = checkWinner(newBoard)
    if (gameWinner) {
      setWinner(gameWinner)
      setGameOver(true)
    } else if (newBoard.every((square) => square !== null)) {
      setGameOver(true)
    } else {
      setIsPlayerTurn(!isPlayerTurn)
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsPlayerTurn(true)
    setWinner(null)
    setGameOver(false)
  }

  return (
    <div className="space-y-6 text-center">
      <h3 className="text-2xl font-serif text-pink-600">Jogo da Velha Romântico</h3>
      <p className="text-pink-500">
        {winner ? `Vencedor: ${winner}` : gameOver ? "Empate!" : `Vez do: ${isPlayerTurn ? "🤍" : "💗"}`}
      </p>

      <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
        {board.map((square, index) => (
          <Button
            key={index}
            variant="outline"
            className="aspect-square text-3xl h-20 w-20 border-pink-400 hover:bg-pink-100"
            onClick={() => handleClick(index)}
            disabled={!!square || !!winner || gameOver}
          >
            {square}
          </Button>
        ))}
      </div>

      {(winner || gameOver) && (
        <Button
          onClick={resetGame}
          className="bg-pink-500 hover:bg-pink-600 text-white rounded-2xl"
        >
          Jogar Novamente
        </Button>
      )}
    </div>
  )
}

export default function RomanticQuiz() {
  const [currentQuestion,setCurrentQuestion]=useState(0)
  const [selectedAnswer,setSelectedAnswer]=useState<number|null>(null)
  const [score,setScore]=useState(0)
  const [showResult,setShowResult]=useState(false)
  const [quizStarted,setQuizStarted]=useState(false)
  const [showTicTacToe,setShowTicTacToe]=useState(false)
  const [feedback,setFeedback]=useState<"correct"|"wrong"|null>(null)

  const handleNextQuestion=()=>{
    const isCorrect=selectedAnswer===questions[currentQuestion].correctAnswer
    if(isCorrect){setScore(prev=>prev+1);setFeedback("correct")}
    else{setFeedback("wrong")}

    setTimeout(()=>{
      setFeedback(null)
      if(currentQuestion+1<questions.length){
        setCurrentQuestion(prev=>prev+1)
        setSelectedAnswer(null)
      }else{setShowResult(true)}
    },1000)
  }

  const resetQuiz=()=>{
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
    setQuizStarted(false)
    setShowTicTacToe(false)
    setFeedback(null)
  }

  const question=questions[currentQuestion]

  if(!quizStarted){
    return(
      <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-200 to-rose-300 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center bg-white/80 backdrop-blur-md border-2 border-pink-300 shadow-xl rounded-3xl">
          <CardHeader>
            <Heart className="w-16 h-16 mx-auto animate-pulse text-pink-600"/>
            <CardTitle className="text-3xl font-serif text-pink-600">Quiz do Amor</CardTitle>
            <CardDescription>Vamo ver se você ta esperta!</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={()=>setQuizStarted(true)}
              className="w-full py-6 bg-pink-500 hover:bg-pink-600 text-white rounded-2xl shadow-md"
            >
              Começar Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }
if (showResult) {
  const acertouTudo = score === questions.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-200 to-rose-300 flex items-center justify-center p-4">
      <Card className="w-full max-w-md text-center bg-white/80 backdrop-blur-md border-2 border-pink-300 shadow-xl rounded-3xl p-6 space-y-4">

        <h2 className="text-2xl font-serif text-pink-600">
          Você acertou {score} de {questions.length} 💖
        </h2>

        {acertouTudo ? (
          <>
            <p className="text-lg text-pink-500 font-semibold">
              GABARITOU !! DIVOU MUIÉ
            </p>

            <img
          src="foto.jpg.jpeg"
          alt="Foto Engraçada"
          className="rounded-2xl shadow-lg mx-auto max-h-80 object-cover"
/>
          </>
        ) : (
          <p className="text-gray-600">
            AFFFSSS Q ODIO VIU
          </p>
        )}

        <Button
          onClick={resetQuiz}
          className="bg-pink-500 hover:bg-pink-600 text-white rounded-2xl mt-4"
        >
          Jogar Novamente
        </Button>

      </Card>
    </div>
  )
}
  return(
    <>
      {feedback==="correct"&&(
        <div className="fixed inset-0 flex items-center justify-center text-8xl z-50 animate-bounce">😍</div>
      )}
      {feedback==="wrong"&&(
        <div className="fixed inset-0 flex items-center justify-center text-8xl z-50 animate-pulse">😢</div>
      )}

      <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-200 to-rose-300 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl bg-white/80 backdrop-blur-md border-2 border-pink-300 shadow-xl rounded-3xl">
          <CardHeader className="text-center space-y-4">
            <span className="text-sm text-pink-500">
              Pergunta {currentQuestion+1} de {questions.length}
            </span>
            <CardTitle className="text-2xl font-serif text-pink-600">
              {question.question}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            {question.options.map((option,index)=>(
              <Button
                key={index}
                variant={selectedAnswer===index?"default":"outline"}
                className="w-full p-4 border-pink-400 hover:bg-pink-100"
                onClick={()=>setSelectedAnswer(index)}
              >
                {option}
              </Button>
            ))}

            <Button
              onClick={handleNextQuestion}
              disabled={selectedAnswer===null}
              className="w-full mt-6 py-6 bg-pink-500 hover:bg-pink-600 text-white rounded-2xl shadow-md"
            >
              Próxima Pergunta
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  )
}