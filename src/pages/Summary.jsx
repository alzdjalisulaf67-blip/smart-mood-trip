import { useContext } from 'react'

import { Link } from 'react-router-dom'

import { TripContext } from '../context/TripContext'

import travelImage from '../images/travel.png'

function Summary() {

  const {

    userName,
    mood,
    budget,
    destination

  } = useContext(TripContext)


  let aiAnalysis = ''


  if (mood === 'Relax') {

    aiAnalysis = `AI recommends peaceful luxury experiences in ${destination} with relaxing activities and wellness experiences.`

  }

  else if (mood === 'Adventure') {

    aiAnalysis = `AI detected adventure preferences and selected exciting outdoor activities in ${destination}.`

  }

  else if (mood === 'Luxury') {

    aiAnalysis = `AI generated premium luxury recommendations with high-end services and exclusive experiences.`

  }

  else {

    aiAnalysis = `AI generated personalized travel recommendations based on your preferences.`

  }


  return (

    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: `url(${travelImage})`
      }}
    >

      {/* OVERLAY */}

      <div className="absolute inset-0 bg-black/80"></div>


      {/* CONTENT */}

      <div className="relative z-10 text-white px-10 py-16">

        {/* TITLE */}

        <div className="text-center mb-16">

          <h1 className="text-7xl font-extrabold mb-5">

            Smart Trip Summary

          </h1>

          <p className="text-2xl text-gray-300">

            Your personalized AI-generated travel overview

          </p>

        </div>


        {/* SUMMARY CARD */}

        <div className="max-w-5xl mx-auto backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-12 shadow-2xl">

          {/* USER */}

          <div className="mb-12">

            <h2 className="text-4xl font-bold text-cyan-400 mb-4">

              Traveler

            </h2>

            <p className="text-3xl">

              {userName || 'Guest User'}

            </p>

          </div>


          {/* DETAILS */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">

            <div className="bg-white/10 rounded-3xl p-8 text-center">

              <h3 className="text-3xl font-bold text-cyan-400 mb-4">

                Mood

              </h3>

              <p className="text-2xl">

                {mood || 'Not Selected'}

              </p>

            </div>


            <div className="bg-white/10 rounded-3xl p-8 text-center">

              <h3 className="text-3xl font-bold text-cyan-400 mb-4">

                Budget

              </h3>

              <p className="text-2xl">

                {budget || 'Not Selected'}

              </p>

            </div>


            <div className="bg-white/10 rounded-3xl p-8 text-center">

              <h3 className="text-3xl font-bold text-cyan-400 mb-4">

                Destination

              </h3>

              <p className="text-2xl">

                {destination || 'Not Selected'}

              </p>

            </div>

          </div>


          {/* AI ANALYSIS */}

          <div className="bg-cyan-400/10 border border-cyan-400/20 rounded-3xl p-10 mb-12">

            <h2 className="text-4xl font-bold text-cyan-400 mb-6">

              AI Analysis

            </h2>

            <p className="text-2xl text-gray-200 leading-10">

              {aiAnalysis}

            </p>

          </div>


          {/* BUTTONS */}

          <div className="flex flex-wrap justify-center gap-6">

            <Link
              to="/recommendations"
              className="bg-cyan-400 text-black px-8 py-4 rounded-2xl text-xl font-bold hover:scale-105 duration-300"
            >

              View Recommendations

            </Link>


            <Link
              to="/timeline"
              className="border border-white/20 px-8 py-4 rounded-2xl text-xl hover:bg-white hover:text-black duration-300"
            >

              View Timeline

            </Link>

          </div>

        </div>

      </div>

    </div>

  )

}

export default Summary