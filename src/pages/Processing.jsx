import { useEffect, useState } from 'react'

import { useNavigate } from 'react-router-dom'

import travelImage from '../images/travel.png'

function Processing() {

  const navigate = useNavigate()

  const [progress, setProgress] = useState(0)

  const [step, setStep] = useState('Initializing AI System...')


  useEffect(() => {

    const interval = setInterval(() => {

      setProgress((prev) => {

        const newProgress = prev + 10

        if (newProgress >= 100) {

          clearInterval(interval)

          setTimeout(() => {

            navigate('/summary')

          }, 1000)

        }

        return newProgress

      })

    }, 400)


    return () => clearInterval(interval)

  }, [])


  useEffect(() => {

    if (progress >= 20) {

      setStep('Analyzing Mood Preferences...')

    }

    if (progress >= 40) {

      setStep('Analyzing Budget Data...')

    }

    if (progress >= 60) {

      setStep('Generating Luxury Recommendations...')

    }

    if (progress >= 80) {

      setStep('Creating Personalized Timeline...')

    }

    if (progress >= 100) {

      setStep('AI Trip Successfully Generated')

    }

  }, [progress])


  return (

    <div
      className="min-h-screen bg-cover bg-center relative flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${travelImage})`
      }}
    >

      {/* OVERLAY */}

      <div className="absolute inset-0 bg-black/80"></div>


      {/* GLOW EFFECT */}

      <div className="absolute w-[500px] h-[500px] bg-cyan-500 blur-[180px] opacity-20 rounded-full"></div>


      {/* CONTENT */}

      <div className="relative z-10 text-center text-white max-w-3xl px-6">

        {/* SPINNER */}

        <div className="w-40 h-40 border-[10px] border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-14"></div>


        {/* TITLE */}

        <h1 className="text-7xl font-extrabold mb-8">

          AI Is Building Your Trip

        </h1>


        {/* STEP */}

        <p className="text-2xl text-cyan-400 mb-10">

          {step}

        </p>


        {/* PROGRESS BAR */}

        <div className="w-full h-6 bg-white/10 rounded-full overflow-hidden mb-6">

          <div
            className="h-full bg-cyan-400 duration-300"
            style={{ width: `${progress}%` }}
          ></div>

        </div>


        {/* PERCENT */}

        <p className="text-3xl font-bold">

          {progress}%

        </p>

      </div>

    </div>

  )

}

export default Processing