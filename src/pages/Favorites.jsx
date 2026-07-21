import { useEffect, useState } from 'react'

import axios from 'axios'

import Navbar from '../components/Navbar'

import { Link } from 'react-router-dom'

function Favorites() {

  const [favorites, setFavorites] = useState([])

  // FETCH FAVORITES

  useEffect(() => {

    const fetchFavorites = async () => {

      try {

        const savedPlaces = JSON.parse(

          localStorage.getItem('savedPlaces')

        ) || []

        const res = await axios.get(

          'http://localhost:5000/places'

        )

        const filtered = res.data.filter(

          (place) =>

            savedPlaces.includes(place.title)

        )

        setFavorites(filtered)

      }

      catch (error) {

        console.log(error)

      }

    }

    fetchFavorites()

  }, [])

  // REMOVE FAVORITE

  const removeFavorite = (title) => {

    const confirmRemove = window.confirm(

      'Are you sure you want to remove this trip from favorites?'

    )

    if (!confirmRemove) return

    const savedPlaces = JSON.parse(

      localStorage.getItem('savedPlaces')

    ) || []

    const updatedPlaces = savedPlaces.filter(

      (item) => item !== title

    )

    localStorage.setItem(

      'savedPlaces',

      JSON.stringify(updatedPlaces)

    )

    setFavorites(

      favorites.filter(

        (place) => place.title !== title

      )

    )

  }

  return (

    <>

      <Navbar />

      <div className="bg-[#030712] min-h-screen text-white px-10 pt-32 pb-20">

        {/* TITLE */}

        <div className="text-center mb-20">

          <h1 className="text-7xl font-extrabold mb-6">

            Saved Favorites ❤️

          </h1>

          <p className="text-gray-400 text-2xl">

            Your saved AI travel destinations

          </p>

        </div>

        {/* FAVORITES */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 max-w-7xl mx-auto">

          {

            favorites.length === 0 ? (

              <div className="col-span-full text-center">

                <p className="text-3xl text-gray-400">

                  No saved trips yet.

                </p>

              </div>

            ) : (

              favorites.map((place, index) => (

                <div
                  key={index}
                  className="bg-white/10 border border-white/10 rounded-[35px] overflow-hidden backdrop-blur-2xl shadow-2xl hover:scale-[1.02] duration-300"
                >

                  {/* IMAGE */}

                  <img
                    src={place.image}
                    alt={place.title}
                    className="w-full h-[320px] object-cover"
                  />

                  {/* CONTENT */}

                  <div className="p-8">

                    <div className="flex items-center justify-between mb-5">

                      <span className="bg-cyan-400 text-black px-4 py-2 rounded-full font-bold">

                        {place.country}

                      </span>

                      <span className="text-pink-400 font-bold">

                        {place.mood}

                      </span>

                    </div>

                    <h2 className="text-4xl font-bold mb-5">

                      {place.title}

                    </h2>

                    <p className="text-gray-300 text-lg leading-8 mb-8">

                      Smart AI recommended destination based on your mood and travel style.

                    </p>

                    {/* BUTTONS */}

                    <div className="grid grid-cols-2 gap-4">

                      <Link
                        to={`/place/${place.title}`}
                      >

                        <button
                          className="w-full h-14 rounded-2xl bg-cyan-400 hover:bg-cyan-300 duration-300 text-black font-bold"
                        >

                          View

                        </button>

                      </Link>

                      <button
                        onClick={() => removeFavorite(place.title)}
                        className="h-14 rounded-2xl border border-red-500 text-red-400 hover:bg-red-500 hover:text-white duration-300 font-bold"
                      >

                        Remove

                      </button>

                    </div>

                  </div>

                </div>

              ))

            )

          }

        </div>

      </div>

    </>

  )

}

export default Favorites