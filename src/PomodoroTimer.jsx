import { useState, useEffect, useRef } from "react";
import { StartButton, PauseButton, ResetButton } from "./ControlButtons";

function PomodoroTimer() {

    const [isRunning, setIsRunning] = useState(false)
    const [elapsedTime, setElapsedTime] = useState(0)
    const intervalIdRef = useRef(null)
    const startTimeRef = useRef(0)

    // useEffect (() => {

    // }, [isRunning])

    function start() {
        setIsRunning(true)
    }

    function pause () {

    }

    function reset () {

    }

  return (
    <>
        <div className="stopwatch d-flex flex-column align-items-center vh-100"
             style={{ marginTop: "20vh"}}>
            <div className="timer fw-bold mb-2" 
                 style={{ fontSize: "4rem", fontVariantNumeric: "tabular-nums"}}>
                00:00
            </div>
            <div className="controls d-flex gap-2" style={{ marginTop: "20px"}}>
            <ResetButton />
            <StartButton />
            <PauseButton />
            </div>
        </div>
    </>
  );
}

export default PomodoroTimer;