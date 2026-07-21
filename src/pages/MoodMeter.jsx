import { useContext } from 'react'

import { TripContext } from '../context/TripContext'

import travelImage from '../images/travel.png'

function MoodMeter() {

  const { mood } = useContext(TripContext)

  let relax = 30
  let adventure = 30
  let luxury = 30


  if (mood === 'Relax') {

    relax = 95
    adventure = 20
    luxury = 70

  }

  else if (mood === 'Adventure') {

    relax = 25
    adventure = 95
    luxury = 60

  }

  else if (mood === 'Luxury') {

    relax = 70
    adventure = 40
    luxury = 100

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

        <div className="text-center mb-20">

          <h1 className="text-7xl font-extrabold mb-5">

            AI Mood Meter

          </h1>

          <p className="text-2xl text-gray-300">

            AI analysis based on your selected mood

          </p>

        </div>


        {/* METER CARD */}

        <div className="max-w-5xl mx-auto backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-12 shadow-2xl">

          {/* CURRENT MOOD */}

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold mb-4">

              Current Mood

            </h2>

            <p className="text-cyan-400 text-4xl font-bold">

              {mood || 'No Mood Selected'}

            </p>

          </div>


          {/* BARS */}

          <div className="space-y-10">

            {/* RELAX */}

            <div>

              <div className="flex justify-between mb-3">

                <p className="text-2xl">
                  Relax Energy
                </p>

                <p className="text-2xl text-cyan-400">
                  {relax}%
                </p>

              </div>

              <div className="w-full h-5 bg-white/10 rounded-full overflow-hidden">

                <div
                  className="h-full bg-cyan-400 rounded-full"
                  style={{ width: `${relax}%` }}
                ></div>

              </div>

            </div>


            {/* ADVENTURE */}

            <div>

              <div className="flex justify-between mb-3">

                <p className="text-2xl">
                  Adventure Energy
                </p>

                <p className="text-2xl text-orange-400">
                  {adventure}%
                </p>

              </div>

              <div className="w-full h-5 bg-white/10 rounded-full overflow-hidden">

                <div
                  className="h-full bg-orange-400 rounded-full"
                  style={{ width: `${adventure}%` }}
                ></div>

              </div>

            </div>


            {/* LUXURY */}

            <div>

              <div className="flex justify-between mb-3">

                <p className="text-2xl">
                  Luxury Energy
                </p>

                <p className="text-2xl text-yellow-400">
                  {luxury}%
                </p>

              </div>

              <div className="w-full h-5 bg-white/10 rounded-full overflow-hidden">

                <div
                  className="h-full bg-yellow-400 rounded-full"
                  style={{ width: `${luxury}%` }}
                ></div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}

export default MoodMeter