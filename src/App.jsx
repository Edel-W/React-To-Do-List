import { useState } from "react"
import ToDoList from "./ToDoList"
import PomodoroTimer from "./PomodoroTimer"
import './design.css'

function App() {

  const [showSettings, setShowSettings] = useState()

  return (
    <>
      <PomodoroTimer />
      {/* <ToDoList /> */}
    </>
  )
}

export default App
