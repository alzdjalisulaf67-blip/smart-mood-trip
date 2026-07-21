import { useEffect, useState } from 'react'

import axios from 'axios'

import Navbar from '../components/Navbar'

import { Link } from 'react-router-dom'

function Recommendations() {

  const [places, setPlaces] = useState([])

  const [savedPlaces, setSavedPlaces] = useState([])

  const selectedCountry = localStorage.getItem(

    'selectedCountry'

  )

  const selectedMood = localStorage.getItem(

    'selectedMood'

  )

  // CURRENCY SYSTEM

  const currencyMap = {

    Oman: 'OMR',

    Qatar: 'QAR',

    UAE: 'AED',

    'Saudi Arabia': 'SAR',

    Bahrain: 'BHD',

    Kuwait: 'KWD'

  }

  const currency = currencyMap[selectedCountry] || 'USD'

  // FETCH PLACES

  useEffect(() => {

    const fetchPlaces = async () => {

      try {

        const res = await axios.get(

          'http://localhost:5000/places'

        )

        setPlaces(res.data)

      }

      catch (error) {

        console.log(error)

      }

    }

    fetchPlaces()

    // GET SAVED PLACES

    const saved = JSON.parse(

      localStorage.getItem('savedPlaces')

    ) || []

    setSavedPlaces(saved)

  }, [])

  // SAVE DESTINATION

  const savePlace = (title) => {

    let updatedSaved = [...savedPlaces]

    if (updatedSaved.includes(title)) {

      updatedSaved = updatedSaved.filter(

        (item) => item !== title

      )

    }

    else {

      updatedSaved.push(title)

    }

    setSavedPlaces(updatedSaved)

    localStorage.setItem(

      'savedPlaces',

      JSON.stringify(updatedSaved)

    )

  }

  // FILTER PLACES

  const filteredPlaces = places.filter(

    (place) =>

      place.country === selectedCountry

  )

  // MOOD SORTING

  const sortedPlaces = filteredPlaces.sort((a, b) => {

    if (a.mood === selectedMood) return -1

    if (b.mood === selectedMood) return 1

    return 0

  })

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

              AI Recommendations ✨

            </h1>

            <p className="text-gray-400 text-xl leading-10 max-w-4xl">

              Personalized destinations in {selectedCountry} based on your selected mood:

              <span className="text-cyan-400 font-bold">

                {' '}

                {selectedMood}

              </span>

            </p>

          </div>

          {

            sortedPlaces.length === 0

            ? (

              <div className="text-center pt-40">

                <h2 className="text-white text-5xl font-bold mb-6">

                  No Results Found

                </h2>

                <p className="text-gray-400 text-2xl">

                  No destinations available for this country yet.

                </p>

              </div>

            )

            : (

              <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

                {

                  sortedPlaces.map((place) => (

                    <div
                      key={place._id}
                      className="bg-white/5 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-2xl relative flex flex-col hover:scale-[1.02] duration-300 shadow-[0_0_40px_rgba(255,255,255,0.04)]"
                    >

                      {/* IMAGE */}

                      <div className="relative">

                        <img
                          src={place.image}
                          alt={place.title}
                          className="w-full h-[240px] object-cover"
                        />

                        {/* OVERLAY */}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                        {/* HEART */}

                        <button
                          onClick={() => savePlace(place.title)}
                          className="absolute top-5 right-5 z-20 w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl flex items-center justify-center text-2xl hover:scale-110 duration-300"
                        >

                          {

                            savedPlaces.includes(place.title)

                            ? '❤️'

                            : '🤍'

                          }

                        </button>

                        {/* COUNTRY */}

                        <div className="absolute bottom-5 left-5">

                          <span className="bg-cyan-400 text-black px-4 py-2 rounded-full text-sm font-bold">

                            {place.country}

                          </span>

                        </div>

                      </div>

                      {/* CONTENT */}

                      <div className="p-6 flex flex-col flex-1">

                        {/* TOP */}

                        <div className="flex items-center justify-between mb-4">

                          <h2 className="text-white text-3xl font-bold leading-tight">

                            {place.title}

                          </h2>

                          <span className="text-cyan-300 text-lg font-bold whitespace-nowrap ml-4">

                            {place.price || `150 - 700 ${currency}`}

                          </span>

                        </div>

                        {/* DESCRIPTION */}

                        <p className="text-gray-400 text-base leading-8 mb-6">

                          Perfect destination selected by AI based on your mood and travel vibe.

                        </p>

                        {/* AI SCORE */}

                        <div className="mb-6 flex items-center justify-between bg-black/20 rounded-2xl p-4 border border-white/5">

                          <span className="text-gray-300 font-medium">

                            AI Match Score

                          </span>

                          <span className="text-cyan-400 font-bold text-lg">

                            {place.mood === selectedMood ? '98%' : '87%'}

                          </span>

                        </div>

                        {/* BUTTON */}

                        <Link
                          to={`/place/${place.title}`}
                          className="mt-auto"
                        >

                          <button
                            className="w-full h-14 rounded-2xl bg-cyan-400 hover:bg-cyan-300 duration-300 text-black text-lg font-bold"
                          >

                            View Trip Plan

                          </button>

                        </Link>

                      </div>

                    </div>

                  ))

                }

              </div>

            )

          }

        </div>

      </div>

    </>

  )

}

export default Recommendations