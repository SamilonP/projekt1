"use client"
import { useState } from "react";
import { motion } from "motion/react"
import DiceRoller from "./components/DiceRoller";

export default function Home() {
  const [thisrollIndex, setIndex] = useState(0)
  const [thisamount, setAmount] = useState(2)
  const [started, start] = useState(false)
  const [name, setName] = useState("")
  
  function handleInput(e: any) {

    let amount = Number(e.target.value)
    setAmount(Math.max(amount, 0))
  }



  function handleClick() {
    if (!started) {start(true) }
    setIndex(thisrollIndex + 1)
  }
  
  function refresh() {
    window.location.reload()
  }

  return (
    <div className='justify-center items-center text-center flex flex-col w-dvw h-dvh'>
      <motion.button initial={{scaleX: 0}} animate={{scaleX: 1}}
      transition={{
        duration: 20, type:"spring", bounce: 1, bounceDamping: .001
      }}
      whileHover={{
        scaleX: 2, transition: {duration: 2, ease:"linear", type:"spring", repeatType: "reverse"}
      }}
        className="pb-10 font-bold" onClick={refresh}>RESTART!!!</motion.button>

      <input type="number" className="w-20 h-5 bg-green-100 mb-2" onChange={handleInput} value={thisamount} disabled={started}/>
      
      <input type="text" className="w-20 h-5 bg-green-100" onChange={(e) => {
        setName(e.target.value)
      }} placeholder="John Boe"/>
      
      <motion.button initial={{scale: 0}} animate={{scale: 1}} transition={{duration: 2, damping: 100}} onClick={handleClick}>KAST</motion.button>
      <DiceRoller rollIndex={thisrollIndex} amount={thisamount} started={started} name={name}></DiceRoller>
    </div>
  );
}
