import { useNavigate } from 'react-router-dom'

import Navbar from '../components/Navbar'

import { motion } from 'framer-motion'

import bg from '../images/travel-bg.jpg'

function Budget() {

  const navigate = useNavigate()

  const selectedCountry = localStorage.getItem(

    'selectedCountry'

  )

  const currencyMap = {

    Oman: 'OMR',

    Qatar: 'QAR',

    UAE: 'AED',

    'Saudi Arabia': 'SAR',

    Bahrain: 'BHD',

    Kuwait: 'KWD'

  }

  const currency = currencyMap[selectedCountry] || 'USD'

  const budgets = [

    {

      title: 'Budget Friendly',

      price: `100 - 300 ${currency}`,

      icon: '💵',

      glow:
        'from-green-400/30 to-emerald-500/10',

      border:
        'border-green-400/20',

      description:
        'Affordable trips with beautiful destinations and smart planning.'

    },

    {

      title: 'Premium',

      price: `500 - 1500 ${currency}`,

      icon: '💳',

      glow:
        'from-cyan-400/30 to-blue-500/10',

      border:
        'border-cyan-400/20',

      description:
        'Luxury hotels, premium restaurants and unforgettable experiences.'

    },

    {

      title: 'Ultra Luxury',

      price: `2000+ ${currency}`,

      icon: '💎',

      glow:
        'from-yellow-300/30 to-orange-400/10',

      border:
        'border-yellow-300/20',

      description:
        'VIP resorts, private experiences and elite luxury adventures.'

    }

  ]

  const selectBudget = (budget) => {

    localStorage.setItem(

      'selectedBudget',

      budget.title

    )

    navigate('/loading')

  }

  return (

    <>

      <Navbar />

      <div className="min-h-screen relative overflow-hidden pt-32 px-8 pb-16">

        {/* BACKGROUND */}

        <img
          src={bg}
          alt=""
          className="absolute w-full h-full object-cover top-0 left-0"
        />

        <div className="absolute inset-0 bg-black/75 backdrop-blur-[4px]"></div>

        {/* GLOW EFFECTS */}

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[140px] rounded-full"></div>

        <div className="relative z-10 max-w-7xl mx-auto">

          {/* HEADER */}

          <div className="text-center mb-16">

            <h1 className="text-white text-5xl lg:text-7xl font-black mb-5">

              Choose Your Budget 💸

            </h1>

            <p className="text-gray-300 text-xl">

              AI will personalize your Gulf experience based on your budget

            </p>

          </div>

          {/* CARDS */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 place-items-center">

            {

              budgets.map((budget, index) => (

                <motion.div

                  key={index}

                  whileHover={{

                    y: -12,

                    scale: 1.04,

                    rotateX: 5,

                    rotateY: -5

                  }}

                  transition={{

                    duration: 0.25

                  }}

                  onClick={() => selectBudget(budget)}

                  style={{

                    transformStyle: 'preserve-3d'

                  }}

                  className="relative cursor-pointer"

                >

                  {/* OUTER GLOW */}

                  <div className={`

                    absolute
                    inset-0

                    rounded-[40px]

                    bg-gradient-to-br

                    ${budget.glow}

                    blur-3xl

                    opacity-80

                  `}></div>

                  {/* CARD */}

                  <div className={`

                    relative

                    w-[360px]
                    h-[430px]

                    rounded-[40px]

                    bg-white/5

                    backdrop-blur-2xl

                    border

                    ${budget.border}

                    overflow-hidden

                    shadow-[0_0_50px_rgba(255,255,255,0.08)]

                  `}>

                    {/* TOP GLOW */}

                    <div className={`

                      absolute
                      top-[-60px]
                      right-[-60px]

                      w-[220px]
                      h-[220px]

                      rounded-full

                      bg-gradient-to-br

                      ${budget.glow}

                      blur-[100px]

                      opacity-90

                    `}></div>

                    {/* CONTENT */}

                    <div className="relative z-10 h-full p-10 flex flex-col justify-between">

                      {/* ICON */}

                      <div className="text-7xl drop-shadow-2xl">

                        {budget.icon}

                      </div>

                      {/* TEXT */}

                      <div>

                        <h2 className="text-white text-4xl font-black mb-4 leading-tight">

                          {budget.title}

                        </h2>

                        <div className="text-cyan-300 text-2xl font-bold mb-5">

                          {budget.price}

                        </div>

                        <p className="text-gray-300 text-lg leading-8">

                          {budget.description}

                        </p>

                      </div>

                      {/* BUTTON */}

                      <button className="w-full bg-white/10 border border-white/10 backdrop-blur-xl text-white py-5 rounded-3xl font-bold text-xl hover:bg-white/20 duration-300">

                        Select Budget

                      </button>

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

export default Budget