import { useState, useEffect, useRef } from "react";
import { StartButton, PauseButton, ResetButton } from "./ControlButtons";

function PomodoroTimer() {

    const [isRunning, setIsRunning] = useState(false)
    const [workMinutes, setWorkMinutes] = useState(25)
    const [shortBreakMinutes, setShortBreakMinutes] = useState(5)
    const [longBreakMinutes, setLongBreakMinutes] = useState(15)
    const [timeLeft, setTimeLeft] = useState(workMinutes * 60 * 1000)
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

    const minutes = Math.floor(timeLeft / 60000);
    const seconds = Math.floor((timeLeft % 60000) / 1000)

  return (
    <>
        <div className="stopwatch d-flex flex-column align-items-center vh-100"
             style={{ marginTop: "20vh"}}>
            <div className="timer fw-bold mb-2" 
                 style={{ fontSize: "4rem", fontVariantNumeric: "tabular-nums"}}>
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </div>
            <div className="controls d-flex gap-2" style={{ marginTop: "20px"}}>
            <ResetButton reset={reset}/>
            <StartButton start={start}/>
            <PauseButton pause={pause}/>
            </div>
        </div>
    </>
  );
}

export default PomodoroTimer;