import { useNavigate } from 'react-router-dom'

import Navbar from '../components/Navbar'

import { motion } from 'framer-motion'

import travelBg from '../images/travel-bg.jpg'

function Mood() {

  const navigate = useNavigate()

  const moods = [

    {
      title: 'Relax',
      emoji: '😌',
      glow: 'cyan'
    },

    {
      title: 'Adventure',
     emoji: '🔥',
      glow: 'orange'
    },

    {
      title: 'Luxury',
      emoji: '💎',
      glow: 'yellow'
    },

    {
      title: 'Nature',
      emoji: '🌿',
      glow: 'green'
    },

    {
      title: 'Family',
      emoji: '👨‍👩‍👧',
      glow: 'pink'
    },

    {
      title: 'Night Life',
      emoji: '🌙',
      glow: 'purple'
    }

  ]

  const glowStyles = {

    cyan: 'from-cyan-400/30 to-blue-500/10 shadow-cyan-500/20',

    orange: 'from-orange-400/30 to-red-500/10 shadow-orange-500/20',

    yellow: 'from-yellow-300/30 to-orange-400/10 shadow-yellow-400/20',

    green: 'from-green-400/30 to-emerald-500/10 shadow-green-500/20',

    pink: 'from-pink-400/30 to-rose-500/10 shadow-pink-500/20',

    purple: 'from-purple-400/30 to-fuchsia-500/10 shadow-purple-500/20'

  }

  const handleMood = (mood) => {

    localStorage.setItem(

      'selectedMood',

      mood

    )

    navigate('/budget')

  }

  return (

    <>

      <Navbar />

      <div

        className="min-h-screen bg-cover bg-center relative overflow-hidden pt-32 px-8 pb-16"

        style={{

          backgroundImage:

          `linear-gradient(rgba(0,0,0,0.82),rgba(0,0,0,0.82)), url(${travelBg})`

        }}

      >

        {/* BACKGROUND GLOW */}

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[140px] rounded-full"></div>

        <div className="max-w-7xl mx-auto relative z-10">

          {/* HEADER */}

          <div className="text-center mb-14">

            <h1 className="text-white text-5xl lg:text-7xl font-black mb-5">

              How Do You Feel Today?

            </h1>

            <p className="text-gray-300 text-xl">

              Select your mood and let AI build your perfect trip

            </p>

          </div>

          {/* GRID */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">

            {

              moods.map((mood, index) => (

                <motion.div

                  key={index}

                  whileHover={{

                    y: -10,

                    scale: 1.04,

                    rotateX: 6,

                    rotateY: -6

                  }}

                  transition={{

                    duration: 0.25

                  }}

                  onClick={() => handleMood(mood.title)}

                  style={{

                    transformStyle: 'preserve-3d'

                  }}

                  className="relative cursor-pointer"

                >

                  {/* OUTER GLOW */}

                  <div className={`

                    absolute
                    inset-0

                    rounded-[32px]

                    bg-gradient-to-br

                    ${glowStyles[mood.glow]}

                    blur-2xl

                    opacity-70

                  `}></div>

                  {/* CARD */}

                  <div className="relative w-[270px] h-[210px] rounded-[32px] bg-white/5 backdrop-blur-2xl border border-white/10 overflow-hidden shadow-2xl">

                    {/* COLOR GLOW */}

                    <div className={`

                      absolute
                      top-[-30px]
                      right-[-30px]

                      w-[140px]
                      h-[140px]

                      rounded-full

                      bg-gradient-to-br

                      ${glowStyles[mood.glow]}

                      blur-[70px]

                      opacity-80

                    `}></div>

                    {/* CONTENT */}

                    <div className="relative z-10 h-full p-7 flex flex-col justify-between">

                      {/* EMOJI */}

                      <div className="text-5xl drop-shadow-2xl">

                        {mood.emoji}

                      </div>

                      {/* TEXT */}

                      <div>

                        <h2 className="text-white text-3xl font-black mb-3">

                          {mood.title}

                        </h2>

                        <p className="text-gray-300 text-base leading-7">

                          AI will personalize your travel experience based on this mood.

                        </p>

                      </div>

                    </div>

                  </div>

                </motion.div>

              ))

            }

          </div>

        </div>

      </div>

    </>

  )

}

export default Mood