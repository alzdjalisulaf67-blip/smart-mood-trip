import { useState } from 'react'

import { useNavigate } from 'react-router-dom'

import Navbar from '../components/Navbar'

import { motion } from 'framer-motion'

import oman from '../images/oman.jpg'
import qatar from '../images/qatar.jpg'
import uae from '../images/uae.jpg'
import saudi from '../images/saudi.jpg'
import bahrain from '../images/bahrain.jpg'
import kuwait from '../images/kuwait.jpg'

function Country() {

  const navigate = useNavigate()

  const countries = [

    {
      name: 'Oman',
      image: oman,
      flag: '🇴🇲'
    },

    {
      name: 'Qatar',
      image: qatar,
      flag: '🇶🇦'
    },

    {
      name: 'UAE',
      image: uae,
      flag: '🇦🇪'
    },

    {
      name: 'Saudi Arabia',
      image: saudi,
      flag: '🇸🇦'
    },

    {
      name: 'Bahrain',
      image: bahrain,
      flag: '🇧🇭'
    },

    {
      name: 'Kuwait',
      image: kuwait,
      flag: '🇰🇼'
    }

  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const currentCountry = countries[currentIndex]

  const nextCountry = () => {

    setCurrentIndex(

      currentIndex === countries.length - 1

        ? 0

        : currentIndex + 1

    )

  }

  const prevCountry = () => {

    setCurrentIndex(

      currentIndex === 0

        ? countries.length - 1

        : currentIndex - 1

    )

  }

  const handleCountry = (country) => {

    localStorage.setItem(

      'selectedCountry',

      country

    )

    navigate('/mood')

  }

  const handleSelect = (e) => {

    const index = countries.findIndex(

      (country) =>

        country.name === e.target.value

    )

    setCurrentIndex(index)

  }

  return (

    <>

      <Navbar />

      <div className="h-screen bg-[#030712] overflow-hidden relative flex items-center justify-center px-8 pt-28">

        {/* GLOW EFFECTS */}

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[150px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-pink-500/20 blur-[150px] rounded-full"></div>

        <div className="max-w-7xl w-full relative z-10">

          {/* HEADER */}

          <div className="text-center mb-6">

            <h1 className="text-white text-5xl lg:text-6xl font-black mb-3">

              Choose Your Gulf Destination 🌍

            </h1>

            <p className="text-gray-400 text-lg">

              Your mood picks the vibe... AI picks the destination 🌴

            </p>

          </div>

          {/* TOP CONTROLS */}

          <div className="flex items-center justify-center gap-5 mb-8">

            {/* LEFT BUTTON */}

            <button

              onClick={prevCountry}

              className="w-14 h-14 rounded-full bg-white/10 border border-white/10 backdrop-blur-2xl text-white text-2xl hover:scale-110 hover:bg-white/20 duration-300 shadow-[0_0_25px_rgba(255,255,255,0.12)]"

            >

              ‹

            </button>

            {/* SELECT */}

            <div className="relative">

              <select

                value={currentCountry.name}

                onChange={handleSelect}

                className="appearance-none bg-white/10 border border-cyan-400/20 backdrop-blur-2xl text-white px-10 py-4 rounded-3xl text-lg outline-none shadow-[0_0_35px_#22d3ee] pr-10"

              >

                {

                  countries.map((country, index) => (

                    <option
                      key={index}
                      value={country.name}
                      className="bg-[#030712]"
                    >

                      {country.flag} {country.name}

                    </option>

                  ))

                }

              </select>

            </div>

            {/* RIGHT BUTTON */}

            <button

              onClick={nextCountry}

              className="w-14 h-14 rounded-full bg-white/10 border border-white/10 backdrop-blur-2xl text-white text-2xl hover:scale-110 hover:bg-white/20 duration-300 shadow-[0_0_25px_rgba(255,255,255,0.12)]"

            >

              ›

            </button>

          </div>

          {/* CAROUSEL */}

          <div className="relative flex items-center justify-center">

            {/* LEFT PREVIEW */}

            <div className="absolute left-[120px] hidden lg:block opacity-30 scale-90 blur-[1px]">

              <img

                src={

                  countries[

                    currentIndex === 0

                      ? countries.length - 1

                      : currentIndex - 1

                  ].image

                }

                alt=""

                className="w-[170px] h-[250px] object-cover rounded-[28px]"

              />

            </div>

            {/* MAIN CARD */}

            <motion.div

              key={currentCountry.name}

              initial={{
                opacity: 0,
                scale: 0.92
              }}

              animate={{
                opacity: 1,
                scale: 1
              }}

              transition={{
                duration: 0.4
              }}

              className="relative z-10"

            >

              <div className="w-[430px] max-w-full bg-white/10 border border-white/10 backdrop-blur-2xl rounded-[40px] overflow-hidden shadow-[0_0_70px_rgba(34,211,238,0.22)]">

                {/* IMAGE */}

                <div className="relative bg-[#0b1120]">

                  <img

                    src={currentCountry.image}

                    alt={currentCountry.name}

                    className="w-full h-[280px] object-contain"

                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>

                  {/* TITLE */}

                  <div className="absolute bottom-7 left-7">

                    <h2 className="text-white text-4xl font-black drop-shadow-2xl">

                      {currentCountry.flag} {currentCountry.name}

                    </h2>

                  </div>

                </div>

                {/* BUTTON */}

                <div className="p-5 flex justify-center">

                  <button

                    onClick={() => handleCountry(currentCountry.name)}

                    className="bg-cyan-400 hover:bg-cyan-300 text-black px-10 py-4 rounded-2xl text-lg font-bold duration-300 shadow-[0_0_35px_#22d3ee]"

                  >

                    Explore Destination

                  </button>

                </div>

              </div>

            </motion.div>

            {/* RIGHT PREVIEW */}

            <div className="absolute right-[120px] hidden lg:block opacity-30 scale-90 blur-[1px]">

              <img

                src={

                  countries[

                    currentIndex === countries.length - 1

                      ? 0

                      : currentIndex + 1

                  ].image

                }

                alt=""

                className="w-[170px] h-[250px] object-cover rounded-[28px]"

              />

            </div>

          </div>

        </div>

      </div>

    </>

  )

}

export default Country