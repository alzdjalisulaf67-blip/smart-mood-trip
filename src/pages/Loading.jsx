import { useEffect, useState } from 'react'

import { motion } from 'framer-motion'

import { useNavigate } from 'react-router-dom'

function Loading() {

  const navigate = useNavigate()

  const selectedMood = localStorage.getItem(

    'selectedMood'

  )

  const travelCards = [

    '🌴 Relaxing Resorts',

    '🏝 Luxury Beaches',

    '🌃 Night Experiences',

    '🐪 Desert Adventures',

    '🍽 Fine Dining Spots',

    '🛥 Private Island Escapes'

  ]

  const [activeCard, setActiveCard] = useState(0)

  useEffect(() => {

    const cardInterval = setInterval(() => {

      setActiveCard((prev) =>

        prev === travelCards.length - 1

          ? 0

          : prev + 1

      )

    }, 1000)

    const timer = setTimeout(() => {

      navigate('/recommendations')

    }, 4500)

    return () => {

      clearInterval(cardInterval)

      clearTimeout(timer)

    }

  }, [])

  return (

    <div className="min-h-screen bg-[#030712] overflow-hidden relative flex items-center justify-center px-8">

      {/* BACKGROUND GLOW */}

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 blur-[150px] rounded-full"></div>

      {/* FLOATING CARDS */}

      <motion.div

        animate={{

          y: [0, -20, 0]

        }}

        transition={{

          repeat: Infinity,

          duration: 5

        }}

        className="absolute left-[12%] top-[22%] hidden lg:block"

      >

        <div className="px-6 py-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl shadow-[0_0_40px_rgba(34,211,238,0.12)] text-white text-lg">

          🌴 Relaxing Resorts

        </div>

      </motion.div>

      <motion.div

        animate={{

          y: [0, 20, 0]

        }}

        transition={{

          repeat: Infinity,

          duration: 6

        }}

        className="absolute right-[10%] top-[28%] hidden lg:block"

      >

        <div className="px-6 py-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl shadow-[0_0_40px_rgba(168,85,247,0.12)] text-white text-lg">

          🌃 Night Experiences

        </div>

      </motion.div>

      <motion.div

        animate={{

          y: [0, -18, 0]

        }}

        transition={{

          repeat: Infinity,

          duration: 5.5

        }}

        className="absolute left-[18%] bottom-[18%] hidden lg:block"

      >

        <div className="px-6 py-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl shadow-[0_0_40px_rgba(236,72,153,0.12)] text-white text-lg">

          🍽 Fine Dining Spots

        </div>

      </motion.div>

      <motion.div

        animate={{

          y: [0, 15, 0]

        }}

        transition={{

          repeat: Infinity,

          duration: 6.5

        }}

        className="absolute right-[15%] bottom-[22%] hidden lg:block"

      >

        <div className="px-6 py-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl shadow-[0_0_40px_rgba(250,204,21,0.12)] text-white text-lg">

          🐪 Desert Adventures

        </div>

      </motion.div>

      {/* CENTER CONTENT */}

      <div className="relative z-10 text-center max-w-4xl mx-auto">

        {/* AI CORE */}

        <motion.div

          animate={{

            scale: [1, 1.08, 1]

          }}

          transition={{

            repeat: Infinity,

            duration: 2.5

          }}

          className="relative w-[180px] h-[180px] mx-auto mb-12"

        >

          {/* OUTER GLOW */}

          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 blur-[60px] opacity-50"></div>

          {/* MAIN ORB */}

          <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-3xl border border-white/10 flex items-center justify-center shadow-[0_0_80px_rgba(34,211,238,0.35)]">

            <motion.div

              animate={{

                rotate: 360

              }}

              transition={{

                repeat: Infinity,

                duration: 8,

                ease: 'linear'

              }}

              className="w-[120px] h-[120px] rounded-full border-[3px] border-cyan-300 border-t-transparent"

            ></motion.div>

            <div className="absolute text-5xl">

              ✨

            </div>

          </div>

        </motion.div>

        {/* TITLE */}

        <motion.h1

          initial={{

            opacity: 0,

            y: 20

          }}

          animate={{

            opacity: 1,

            y: 0

          }}

          className="text-white text-5xl lg:text-7xl font-black mb-5"

        >

          Designing Your Perfect Escape 🌴

        </motion.h1>

        {/* SUBTITLE */}

        <motion.p

          initial={{

            opacity: 0

          }}

          animate={{

            opacity: 1

          }}

          transition={{

            delay: 0.3

          }}

          className="text-gray-300 text-xl lg:text-2xl leading-10 mb-10"

        >

          AI is analyzing your

          <span className="text-cyan-300 font-bold">

            {' '} {selectedMood?.toLowerCase()} {' '}

          </span>

          mood and creating your personalized Gulf journey.

        </motion.p>

        {/* ACTIVE CARD */}

        <motion.div

          key={activeCard}

          initial={{

            opacity: 0,

            y: 15

          }}

          animate={{

            opacity: 1,

            y: 0

          }}

          className="inline-flex items-center gap-3 px-8 py-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl shadow-[0_0_40px_rgba(255,255,255,0.08)]"

        >

          <div className="w-3 h-3 rounded-full bg-cyan-300 animate-pulse"></div>

          <span className="text-white text-lg">

            {travelCards[activeCard]}

          </span>

        </motion.div>

      </div>

    </div>

  )

}

export default Loading