'use client'

import Image from "next/image";
import Link from "next/link";
import { useState } from 'react';
import teste from "../../public/teste.jpg"

export default function HomePage()
{
  const [position, setPosition] = useState({ x:0, y:0})
  const [visible, setVisible] = useState(true)

  function moveButao(){
    const randomX = Math.random() * 200 - 100
    const randomY = Math.random() * 200 - 100
    setPosition({x:randomX, y:randomY})
  }
  
  function sim(){
    setVisible(false)
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-100 text-pink-700">

      <Image
      src={ teste }
      alt="foto"
      className="w-48 h-48 rounded-xl shadow-lg object-cover mb-6" />
      {visible? (
        <>
        <h1 className="text-4xl font-bold mb-10 drop-shadow">
          Do you love me?
        </h1>

        <div className="relative flex gap-6">
          <button onClick={sim} 
          className="px-8 py-3 bg-green-500 hover:bg-green-600 transition text-[#FFFFFF] font-semibold
          rounded-lg shadow-lg">
            Sim
          </button>

          <button onMouseEnter={moveButao} style={{transform: `translate(${position.x}px, ${position.y}px)` }}
          className="px-8 py-3 bg-red-500 text-[#FFFFFF] font-semibold rounded-xl shadow-lg absolute
          transition-transform duration-200">
           Não
          </button>
        </div>
        </>
      ) : (
        <h1 className="text-4xl font-bold text-green-600 drop-shadow-2xl">
          Chama no probleminha 🔥🤤
        </h1>
      )}

    </div>
  )
}