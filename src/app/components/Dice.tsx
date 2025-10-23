"use client"
import React from 'react'
import { useState, useEffect } from 'react'
import Image from 'next/image'

function Dice({display}: {display: React.ReactNode}) {
    return (
        <div className='w-8 h-8'>
            <Image src={`/dice/${display}.svg`} width={32} height={32} alt={"dice"}></Image>
        </div>
    )
}

export default Dice