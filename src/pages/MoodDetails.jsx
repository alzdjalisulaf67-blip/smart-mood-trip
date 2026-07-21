import { motion } from 'framer-motion'

import { useNavigate } from 'react-router-dom'

import Navbar from '../components/Navbar'

function MoodDetails() {

  const navigate = useNavigate()

  const budgets = [

    {

      name: 'Budget',

      emoji: '💸',

      price: 'Under $150',

      color:
        'from-green-400 via-emerald-500 to-green-700',

      glow:
        'shadow-green-500/40',

      description:
        'Affordable adventures with beautiful experiences.'

    },

    {

      name: 'Standard',

      emoji: '✈️',

      price: '$300 - $700',

      color:
        'from-cyan-400 via-blue-500 to-indigo-700',

      glow:
        'shadow-cyan-500/40',

      description:
        'Balanced luxury and unforgettable travel vibes.'

    },

    {

      name: 'Luxury',

      emoji: '👑',

      price: '$1000+',

      color:
        'from-pink-500 via-purple-500 to-indigo-700',

      glow:
        'shadow-pink-500/40',

      description:
        'VIP luxury experiences and premium destinations.'

    }

  ]

  const selectBudget = (budget) => {

    localStorage.setItem(

      'selectedBudget',

      budget

    )

    navigate('/loading')

  }

  return (

    <>

      <Navbar />

      <div className="min-h-screen pt-32 bg-[#030712] relative overflow-hidden p-10">

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-500/20 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

        <div className="relative z-10">

          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-7xl font-bold text-white mb-5"
          >

            Choose Your Budget 💎

          </motion.h1>

          <p className="text-center text-gray-300 text-2xl mb-20">

            AI will create your perfect luxury journey

          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">

            {budgets.map((budget, index) => (

              <motion.div
                key={index}
                whileHover={{
                  scale: 1.08,
                  rotateX: 6,
                  rotateY: -6,
                  y: -15
                }}
                transition={{
                  type: 'spring',
                  stiffness: 200
                }}
                onClick={() => selectBudget(budget.name)}
                className={`bg-gradient-to-br ${budget.color} p-[2px] rounded-[45px] cursor-pointer shadow-2xl ${budget.glow}`}
              >

                <div className="bg-[#0b1120]/90 backdrop-blur-2xl rounded-[45px] p-12 h-full text-center relative overflow-hidden">

                  <div className="absolute top-[-80px] right-[-80px] w-[200px] h-[200px] bg-white/10 blur-[80px] rounded-full"></div>

                  <div className="relative z-10">

                    <motion.div
                      animate={{
                        y: [0, -10, 0]
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 3
                      }}
                      className="text-9xl mb-8"
                    >

                      {budget.emoji}

                    </motion.div>

                    <h2 className="text-white text-5xl font-bold mb-4">

                      {budget.name}

                    </h2>

                    <p className="text-cyan-300 text-3xl font-bold mb-8">

                      {budget.price}

                    </p>

                    <p className="text-gray-300 text-xl leading-10">

                      {budget.description}

                    </p>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </>

  )

}

export default MoodDetails