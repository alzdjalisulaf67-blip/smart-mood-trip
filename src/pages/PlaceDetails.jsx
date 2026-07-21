import { useEffect, useState } from 'react'

import { useParams } from 'react-router-dom'

import axios from 'axios'

import Navbar from '../components/Navbar'

import Timeline from './Timeline'

import LoadingScreen from '../components/LoadingScreen'

function PlaceDetails() {

  const { title } = useParams()

  const [place, setPlace] = useState(null)

  const [hotels, setHotels] = useState([])

  // FETCH PLACE

  useEffect(() => {

    const fetchPlace = async () => {

      try {

        const res = await axios.get(
          'http://localhost:5000/places'
        )

        const decodedTitle =
          decodeURIComponent(title)

        const foundPlace = res.data.find(

          (item) =>

            item.title.toLowerCase() ===
            decodedTitle.toLowerCase()

        )

        setPlace(foundPlace)

        // FETCH HOTELS

        const hotelsRes = await axios.get(
          'http://localhost:5000/hotels'
        )

        const filteredHotels =
          hotelsRes.data.filter(

            (hotel) =>

              hotel.nearPlace.toLowerCase() ===
              foundPlace.title.toLowerCase()

          )

        setHotels(filteredHotels)

      }

      catch (error) {

        console.log(error)

      }

    }

    fetchPlace()

  }, [title])

  // LOADING

  if (!place) {

    return <LoadingScreen />

  }

  // SAVE DESTINATION

  const saveDestination = () => {

    const savedPlaces = JSON.parse(

      localStorage.getItem('savedPlaces')

    ) || []

    if (!savedPlaces.includes(place.title)) {

      savedPlaces.push(place.title)

      localStorage.setItem(

        'savedPlaces',

        JSON.stringify(savedPlaces)

      )

      alert('Destination Saved Successfully ✨')

    }

    else {

      alert('Destination Already Saved ❤️')

    }

  }

  // CURRENCY SYSTEM

  const currencyMap = {

    Oman: 'OMR',

    Qatar: 'QAR',

    UAE: 'AED',

    'Saudi Arabia': 'SAR',

    Bahrain: 'BHD',

    Kuwait: 'KWD'

  }

  const currency = currencyMap[place.country] || 'USD'

  // BUDGET DISPLAY

  let budgetPrice = ''

  const selectedBudget = localStorage.getItem(
    'selectedBudget'
  )

  if (selectedBudget === 'Budget Friendly') {

    budgetPrice = `80 - 150 ${currency}`

  }

  else if (selectedBudget === 'Premium') {

    budgetPrice = `300 - 700 ${currency}`

  }

  else if (selectedBudget === 'Ultra Luxury') {

    budgetPrice = `1000+ ${currency}`

  }

  else {

    budgetPrice = `150 - 500 ${currency}`

  }

  return (

    <>

      <Navbar />

      <div className="min-h-screen bg-[#030712] pt-28 px-6 pb-20 overflow-hidden">

        {/* BACKGROUND GLOW */}

        <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-cyan-500/10 blur-[140px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-purple-500/10 blur-[140px] rounded-full"></div>

        <div className="max-w-7xl mx-auto relative z-10">

          {/* PLACE DETAILS */}

          <div className="grid lg:grid-cols-2 gap-10 items-center">

            {/* IMAGE */}

            <div>

              <img
                src={place.image}
                alt={place.title}
                className="w-full h-[520px] object-cover rounded-[34px] shadow-[0_0_40px_rgba(255,255,255,0.05)]"
              />

            </div>

            {/* CONTENT */}

            <div>

              <span className="bg-cyan-400 text-black px-5 py-2 rounded-full text-sm font-bold">

                {place.country}

              </span>

              <h1 className="text-white text-5xl lg:text-6xl font-black mt-6 mb-6 leading-tight">

                {place.title}

              </h1>

              <p className="text-gray-300 text-lg leading-10 mb-8">

                Experience luxury AI-powered travel recommendations and discover one of the most beautiful destinations in the Gulf region with personalized activities, modern attractions and unforgettable views.

              </p>

              {/* DETAILS */}

              <div className="space-y-4">

                <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-2xl p-5 flex justify-between items-center">

                  <span className="text-gray-400 text-lg">

                    Mood

                  </span>

                  <span className="text-white text-xl font-bold">

                    {place.mood}

                  </span>

                </div>

                <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-2xl p-5 flex justify-between items-center">

                  <span className="text-gray-400 text-lg">

                    Budget

                  </span>

                  <span className="text-cyan-400 text-xl font-bold">

                    {budgetPrice}

                  </span>

                </div>

              </div>

              {/* BUTTONS */}

              <div className="grid md:grid-cols-2 gap-4 mt-8">

                <button
                  onClick={saveDestination}
                  className="h-16 rounded-2xl bg-cyan-400 hover:bg-cyan-300 duration-300 text-black text-lg font-bold shadow-[0_0_30px_rgba(34,211,238,0.25)]"
                >

                  Save Trip ❤️

                </button>

                <a
                  href={place.map}
                  target="_blank"
                  rel="noreferrer"
                >

                  <button
                    className="w-full h-16 rounded-2xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black duration-300 text-lg font-bold"
                  >

                    Open Map 📍

                  </button>

                </a>

              </div>

            </div>

          </div>

          {/* AI SMART TIPS */}

          <div className="mt-20 bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[34px] p-8">

            <h2 className="text-white text-4xl font-bold mb-8">

              AI Smart Tips ✨

            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              <div className="bg-black/20 rounded-2xl p-6 border border-white/5">

                <h3 className="text-cyan-400 text-xl font-bold mb-3">

                  📸 Best Time For Photos

                </h3>

                <p className="text-gray-300 text-base leading-8">

                  Golden hour between 5:00 PM and sunset offers the best lighting and atmosphere.

                </p>

              </div>

              <div className="bg-black/20 rounded-2xl p-6 border border-white/5">

                <h3 className="text-cyan-400 text-xl font-bold mb-3">

                  👗 Recommended Outfit

                </h3>

                <p className="text-gray-300 text-base leading-8">

                  Smart casual luxury outfits with comfortable shoes for exploring and photography.

                </p>

              </div>

              <div className="bg-black/20 rounded-2xl p-6 border border-white/5">

                <h3 className="text-cyan-400 text-xl font-bold mb-3">

                  🌅 Best Experience

                </h3>

                <p className="text-gray-300 text-base leading-8">

                  Sunset views and night atmosphere create the most unforgettable luxury experience.

                </p>

              </div>

              <div className="bg-black/20 rounded-2xl p-6 border border-white/5">

                <h3 className="text-cyan-400 text-xl font-bold mb-3">

                  ✨ AI Travel Tip

                </h3>

                <p className="text-gray-300 text-base leading-8">

                  AI recommends visiting during weekdays for quieter luxury experiences and premium service.

                </p>

              </div>

            </div>

          </div>

          {/* NEARBY HOTELS */}

          <div className="mt-20">

            <div className="mb-8">

              <h2 className="text-white text-4xl font-black mb-3">

                Nearby Hotels 🏨

              </h2>

              <p className="text-gray-400 text-lg">

                AI-picked luxury stays near {place.title}

              </p>

            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

              {

                hotels.map((hotel, index) => (

                  <div
                    key={index}
                    className="bg-white/5 border border-white/10 rounded-[28px] overflow-hidden backdrop-blur-2xl hover:scale-[1.02] duration-300 shadow-[0_0_30px_rgba(255,255,255,0.03)]"
                  >

                    <img
                      src={hotel.image}
                      alt={hotel.hotelName}
                      className="w-full h-48 object-cover"
                    />

                    <div className="p-5">

                      <div className="flex justify-between items-center mb-3 gap-3">

                        <h3 className="text-white text-lg font-bold leading-snug">

                          {hotel.hotelName}

                        </h3>

                        <span className="bg-cyan-400/20 text-cyan-300 px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap">

                          ⭐ {hotel.rating}

                        </span>

                      </div>

                      <div className="space-y-3">

                        <div className="flex justify-between">

                          <span className="text-gray-400">

                            Distance

                          </span>

                          <span className="text-white font-semibold">

                            {hotel.distance}

                          </span>

                        </div>

                        <div className="flex justify-between">

                          <span className="text-gray-400">

                            Price

                          </span>

                          <span className="text-cyan-400 font-bold">

                            {hotel.price}

                          </span>

                        </div>

                      </div>

                      <a
                        href={hotel.map}
                        target="_blank"
                        rel="noreferrer"
                      >

                        <button
                          className="w-full mt-5 h-12 rounded-2xl bg-cyan-400 hover:bg-cyan-300 duration-300 text-black font-bold"
                        >

                          Open In Maps 📍

                        </button>

                      </a>

                    </div>

                  </div>

                ))

              }

            </div>

          </div>

          {/* TIMELINE */}

          <div className="mt-24">

            <Timeline timeline={place.timeline} />

          </div>

        </div>

      </div>

    </>

  )

}

export default PlaceDetails