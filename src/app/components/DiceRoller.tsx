import React from 'react'
import { useState, useEffect } from 'react'
import Dice from './Dice'

export default function DiceRoller({amount, rollIndex, started, name}: {amount: number, rollIndex: number, started: boolean, name: string}) {
  const [values, setValues] = useState<number[]>([])
  const [score, setScore] = useState(0)
  const [rolled, setRolls] = useState(0)
  let score2 = score;
  
  useEffect(() => {
    if (rollIndex > 5) return

    setRolls(5 - rollIndex)

    let arr = []
    for (let i = 0; i < amount; i++) {
      arr.push(Math.floor(Math.random() * 6) + 1)
    }

    for (let i = 0; i < arr.length - 1; i++) {
      const chosen = arr[i]
      for (let j = i + 1; j <= arr.length; j++) {
        if (chosen == arr[j]) {
          console.log(arr[j], "point added", chosen)
          score2++
        }
      }
    }    

    if (started) {
      setScore(score2)
      setValues(arr)
    }
  }, [rollIndex, amount])

  useEffect(() => {
  }, [values])

  const response = async () => {
    await fetch("api/score", {
      method: "POST",
      body: JSON.stringify({score: score, player: name})
    })
  }

  return (
    <div>
        {values.map((v, i) => (
          <Dice key={i} display={v}></Dice>
        ))}

        <p>{name}</p>
        <p>{score}</p>
        <p>throws left: {rolled}</p>
        <button onClick={response}>save scor</button>
    </div>
  )
}
