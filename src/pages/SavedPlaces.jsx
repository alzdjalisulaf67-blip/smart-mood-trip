import { useEffect, useState } from 'react'

import Navbar from '../components/Navbar'

import { Link } from 'react-router-dom'

function Saved() {

  const [savedPlaces, setSavedPlaces] = useState([])

  useEffect(() => {

    const saved = JSON.parse(

      localStorage.getItem('savedPlaces')

    ) || []

    setSavedPlaces(saved)

  }, [])

  // REMOVE PLACE

  const removePlace = (title) => {

    const confirmDelete = window.confirm(

      'Are you sure you want to remove this destination from saved places?'

    )

    if (!confirmDelete) return

    const updatedSaved = savedPlaces.filter(

      (item) => item !== title

    )

    setSavedPlaces(updatedSaved)

    localStorage.setItem(

      'savedPlaces',

      JSON.stringify(updatedSaved)

    )

  }

  return (

    <>

      <Navbar />

      <div className="min-h-screen bg-[#030712] pt-32 px-8 pb-20 overflow-hidden">

        {/* BACKGROUND GLOW */}

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[140px] rounded-full"></div>

        <div className="max-w-7xl mx-auto relative z-10">

          {/* HEADER */}

          <div className="mb-16">

            <h1 className="text-white text-5xl lg:text-7xl font-black mb-5">

              Saved Destinations ❤️

            </h1>

            <p className="text-gray-400 text-xl">

              Your favorite AI-selected travel destinations

            </p>

          </div>

          {

            savedPlaces.length === 0

            ? (

              <div className="text-center pt-40">

                <h2 className="text-white text-5xl font-bold mb-6">

                  No Saved Places Yet

                </h2>

                <p className="text-gray-400 text-2xl">

                  Save destinations to see them here.

                </p>

              </div>

            )

            : (

              <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

                {

                  savedPlaces.map((place, index) => (

                    <div
                      key={index}
                      className="bg-white/5 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-2xl relative flex flex-col hover:scale-[1.02] duration-300 shadow-[0_0_40px_rgba(255,255,255,0.04)]"
                    >

                      {/* HEART */}

                      <button
                        onClick={() => removePlace(place)}
                        className="absolute top-5 right-5 z-20 w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl flex items-center justify-center text-2xl hover:scale-110 duration-300"
                      >

                        ❤️

                      </button>

                      {/* IMAGE */}

                      <div className="relative h-[240px] bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">

                        <div className="text-7xl">

                          🌍

                        </div>

                      </div>

                      {/* CONTENT */}

                      <div className="p-6 flex flex-col flex-1">

                        <h2 className="text-white text-3xl font-bold mb-4">

                          {place}

                        </h2>

                        <p className="text-gray-400 text-base leading-8 mb-6">

                          Saved from your personalized AI recommendations.

                        </p>

                        {/* BUTTON */}

                        <Link
                          to={`/place/${place}`}
                          className="mt-auto"
                        >

                          <button
                            className="w-full h-14 rounded-2xl bg-cyan-400 hover:bg-cyan-300 duration-300 text-black text-lg font-bold"
                          >

                            View Destination

                          </button>

                        </Link>

                      </div>

                    </div>

                  ))

                }

              </div>

            )

          }

          {/* BACK BUTTON */}

          <div className="flex justify-center mt-16">

            <Link to="/recommendations">

              <button className="bg-white/10 border border-white/10 backdrop-blur-xl text-white px-10 py-4 rounded-2xl hover:bg-white/20 duration-300 text-lg font-semibold">

                ← Back To Recommendations

              </button>

            </Link>

          </div>

        </div>

      </div>

    </>

  )

}

export default Saved