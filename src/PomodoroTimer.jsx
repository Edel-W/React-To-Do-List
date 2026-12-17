import { useState, useEffect, useRef } from "react";
import { StartButton, PauseButton, ResetButton, SettingsButton } from "./ControlButtons";
import ToDoList from "./ToDoList";

function PomodoroTimer() {

    const [isRunning, setIsRunning] = useState(false)
    const [workMinutes, setWorkMinutes] = useState(25)
    const [shortBreakMinutes, setShortBreakMinutes] = useState(5)
    const [longBreakMinutes, setLongBreakMinutes] = useState(15)
    const [timeLeft, setTimeLeft] = useState(workMinutes * 60 * 1000)
    const [showTasks, setShowTasks] = useState(false)
    const endTimeRef = useRef(0)

    useEffect (() => {
      
      if(!isRunning) return

      const interval = setInterval(() => {
        const remaining = Math.max(0, endTimeRef.current - Date.now())
        setTimeLeft ( remaining )
        if(remaining === 0 ) setIsRunning (false)
      }, 1000) 
      
      return () => clearInterval(interval)
    }, [isRunning])

    function start() {
        if (isRunning || timeLeft <= 0) return 
        endTimeRef.current = Date.now() + timeLeft
        setIsRunning(true)
    }

    function pause () {
      setIsRunning(false)

    }

    function reset () {
      setIsRunning(false)
      setTimeLeft(workMinutes * 60 * 1000)
    }

    function displayTasks () {
        if(showTasks)  {
          setShowTasks(false)
        } else {
          setShowTasks(true)
        }
    }

    const minutes = Math.floor(timeLeft / 60000);
    const seconds = Math.floor((timeLeft % 60000) / 1000)

  return (
    <>
        <div className="sessions">
          
        </div>
        <div className="header">
          <button className="settings-button"><SettingsButton/>Settings</button>
          <button className="tasks-button">Task Manager</button>
        </div>
        <div className="stopwatch d-flex flex-column align-items-center vh-100"
             style={{ marginTop: "20vh"}}>
            <div className="timer fw-bold mb-2" 
                 style={{ fontSize: "7rem", fontVariantNumeric: "tabular-nums"}}>
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </div>
            <div className="controls d-flex gap-2" style={{ marginTop: "20px"}}>
              <ResetButton reset={reset}/>
              <StartButton start={start}/>
              <PauseButton pause={pause}/>
            </div>
            <div className="presets-group">
              <label className="presets-label">Presets: </label>
              <button className="presets-button">
                25 - 5
              </button>
              <button className="presets-button">
                45 - 15
              </button>
              <button className="presets-button">
                60 - 20
              </button>
            </div>
            {/* <div>
              <SettingsButton />
              <TasksButton displayTasks={displayTasks}/>
            </div> */}

            {showTasks && <ToDoList/>}
        </div>
    </>
  );
}

export default PomodoroTimer;