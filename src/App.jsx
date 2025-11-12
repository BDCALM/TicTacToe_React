import { useState } from 'react'
import GameBoard from './Components/GameBoardComponent/GameBoard.jsx'
import './App.css'

//Function App is a main function for GAME TIC TAC TOE
function App() {

  return (
    <div className="App">
      <div><GameBoard size = {3}></GameBoard></div>
      
    </div>
  )
}

export default App
