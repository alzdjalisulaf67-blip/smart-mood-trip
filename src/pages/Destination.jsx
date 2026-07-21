import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'

import { TripContext } from '../context/TripContext'

import oman from '../images/oman.jpg'
import qatar from '../images/qatar.jpg'
import uae from '../images/uae.jpg'
import saudi from '../images/saudi.jpg'
import bahrain from '../images/bahrain.jpg'
import kuwait from '../images/kuwait.jpg'

function Destination() {

  const navigate = useNavigate()

  const { setDestination } = useContext(TripContext)

  const destinations = [

    {
      name: 'Oman',
      image: oman
    },

    {
      name: 'Qatar',
      image: qatar
    },

    {
      name: 'UAE',
      image: uae
    },

    {
      name: 'Saudi Arabia',
      image: saudi
    },

    {
      name: 'Bahrain',
      image: bahrain
    },

    {
      name: 'Kuwait',
      image: kuwait
    }

  ]


  const handleDestination = (selectedDestination) => {

    setDestination(selectedDestination)

    navigate('/processing')

  }


  return (

    <div className="bg-[#050816] min-h-screen text-white px-10 py-16">

      {/* TITLE */}

      <div className="text-center mb-16">

        <h1 className="text-7xl font-extrabold mb-5">

          Choose Your Destination

        </h1>

        <p className="text-gray-300 text-2xl">

          Discover luxury destinations powered by AI

        </p>

      </div>


      {/* DESTINATION GRID */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">

        {destinations.map((destination, index) => (

          <button
            key={index}
            onClick={() => handleDestination(destination.name)}
            className="relative rounded-3xl overflow-hidden group h-[380px] shadow-2xl text-left"
          >

            {/* IMAGE */}

            <img
              src={destination.image}
              alt={destination.name}
              className="w-full h-full object-cover object-top group-hover:scale-110 duration-500"
            />


            {/* OVERLAY */}

            <div className="absolute inset-0 bg-black/35"></div>


            {/* TEXT */}

            <div className="absolute bottom-8 left-8">

              <h2 className="text-4xl font-bold">

                {destination.name}

              </h2>

            </div>

          </button>

        ))}

      </div>

    </div>

  )

}

export default Destination