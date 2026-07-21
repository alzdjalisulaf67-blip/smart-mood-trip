import { useEffect, useState } from 'react'

import axios from 'axios'

import AdminNavbar from '../components/AdminNavbar'

function HotelsManagement() {

  const [hotels, setHotels] = useState([])

  const [places, setPlaces] = useState([])

  const [search, setSearch] = useState('')

  const [hotelName, setHotelName] = useState('')

  const [country, setCountry] = useState('')

  const [nearPlace, setNearPlace] = useState('')

  const [rating, setRating] = useState('')

  const [distance, setDistance] = useState('')

  const [price, setPrice] = useState('')

  const [image, setImage] = useState('')

  const [map, setMap] = useState('')

  const [editingId, setEditingId] = useState(null)

  // FETCH HOTELS

  const fetchHotels = async () => {

    try {

      const res = await axios.get(

        'http://localhost:5000/hotels'

      )

      setHotels(res.data)

    }

    catch (error) {

      console.log(error)

    }

  }

  // FETCH PLACES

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

  useEffect(() => {

    fetchHotels()

    fetchPlaces()

  }, [])

  // SEARCH

  const filteredHotels = hotels.filter(

    (hotel) =>

      (hotel.hotelName || '')
      .toLowerCase()
      .includes(search.toLowerCase())

      ||

      (hotel.country || '')
      .toLowerCase()
      .includes(search.toLowerCase())

      ||

      (hotel.nearPlace || '')
      .toLowerCase()
      .includes(search.toLowerCase())

  )

  // CLEAR FORM

  const clearForm = () => {

    setHotelName('')

    setCountry('')

    setNearPlace('')

    setRating('')

    setDistance('')

    setPrice('')

    setImage('')

    setMap('')

  }

  // ADD HOTEL

  const addHotel = async () => {

    if (

      !hotelName ||

      !country ||

      !nearPlace ||

      !rating ||

      !distance ||

      !price ||

      !image ||

      !map

    ) {

      alert('Please fill all fields')

      return

    }

    try {

      await axios.post(

        'http://localhost:5000/add-hotel',

        {

          hotelName,

          country,

          nearPlace,

          rating,

          distance,

          price,

          image,

          map

        }

      )

      fetchHotels()

      clearForm()

      alert('Hotel added successfully')

    }

    catch (error) {

      console.log(error)

      alert('Failed to add hotel')

    }

  }

  // START EDIT

  const startEdit = (hotel) => {

    setEditingId(hotel._id)

    setHotelName(hotel.hotelName)

    setCountry(hotel.country)

    setNearPlace(hotel.nearPlace)

    setRating(hotel.rating)

    setDistance(hotel.distance)

    setPrice(hotel.price)

    setImage(hotel.image)

    setMap(hotel.map)

  }

  // UPDATE HOTEL

  const updateHotel = async () => {

    try {

      await axios.put(

        `http://localhost:5000/update-hotel/${editingId}`,

        {

          hotelName,

          country,

          nearPlace,

          rating,

          distance,

          price,

          image,

          map

        }

      )

      fetchHotels()

      clearForm()

      setEditingId(null)

      alert('Hotel updated successfully')

    }

    catch (error) {

      console.log(error)

      alert('Failed to update hotel')

    }

  }

  // DELETE HOTEL

  const deleteHotel = async (id) => {

    const confirmDelete = window.confirm(

      'Are you sure you want to delete this hotel?'

    )

    if (!confirmDelete) return

    try {

      await axios.delete(

        `http://localhost:5000/delete-hotel/${id}`

      )

      fetchHotels()

    }

    catch (error) {

      console.log(error)

    }

  }

  return (

    <>

      <AdminNavbar />

      <div className="min-h-screen bg-[#030712] pt-36 px-8 pb-20">

        <div className="max-w-7xl mx-auto">

          {/* HEADER */}

          <div className="mb-14">

            <h1 className="text-white text-6xl font-bold mb-4">

              Hotels Management

            </h1>

            <p className="text-gray-400 text-2xl">

              Manage hotels and recommendations

            </p>

          </div>

          {/* SEARCH */}

          <div className="mb-10">

            <input

              type="text"

              placeholder="Search hotels..."

              value={search}

              onChange={(e) => setSearch(e.target.value)}

              className="w-full bg-white/10 border border-white/10 p-5 rounded-2xl text-white outline-none"

            />

          </div>

          {/* FORM */}

          <div className="bg-white/10 border border-white/10 rounded-[35px] p-10 mb-16">

            <div className="grid md:grid-cols-2 gap-6 mb-6">

              <input

                type="text"

                placeholder="Hotel Name"

                value={hotelName}

                onChange={(e) => setHotelName(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <input

                type="text"

                placeholder="Country"

                value={country}

                onChange={(e) => setCountry(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <select

                value={nearPlace}

                onChange={(e) => setNearPlace(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              >

                <option value="">

                  Select Nearby Place

                </option>

                {

                  places.map((place) => (

                    <option

                      key={place._id}

                      value={place.title}

                    >

                      {place.title}

                    </option>

                  ))

                }

              </select>

              <input

                type="text"

                placeholder="Rating (Example: 4.8)"

                value={rating}

                onChange={(e) => setRating(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <input

                type="text"

                placeholder="Distance (Example: 2 km)"

                value={distance}

                onChange={(e) => setDistance(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <input

                type="text"

                placeholder="Price"

                value={price}

                onChange={(e) => setPrice(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <input

                type="text"

                placeholder="Hotel Image URL"

                value={image}

                onChange={(e) => setImage(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <input

                type="text"

                placeholder="Google Maps Link"

                value={map}

                onChange={(e) => setMap(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

            </div>

            {

              editingId ? (

                <button

                  onClick={updateHotel}

                  className="bg-yellow-400 text-black px-10 py-5 rounded-2xl font-bold text-xl hover:bg-yellow-300 duration-300"

                >

                  Update Hotel

                </button>

              ) : (

                <button

                  onClick={addHotel}

                  className="bg-cyan-400 text-black px-10 py-5 rounded-2xl font-bold text-xl hover:bg-cyan-300 duration-300"

                >

                  Add Hotel

                </button>

              )

            }

          </div>

          {/* TABLE */}

          <div className="overflow-x-auto rounded-[35px] border border-white/10 bg-white/10">

            <table className="w-full text-white">

              <thead className="bg-black/20 text-cyan-300 text-xl">

                <tr>

                  <th className="p-6 text-left">

                    Image

                  </th>

                  <th className="p-6 text-left">

                    Hotel

                  </th>

                  <th className="p-6 text-left">

                    Country

                  </th>

                  <th className="p-6 text-left">

                    Nearby Place

                  </th>

                  <th className="p-6 text-left">

                    Actions

                  </th>

                </tr>

              </thead>

              <tbody>

                {

                  filteredHotels.map((hotel) => (

                    <tr

                      key={hotel._id}

                      className="border-t border-white/10"

                    >

                      <td className="p-6">

                        <img

                          src={hotel.image}

                          alt=""

                          className="w-28 h-20 object-cover rounded-2xl"

                        />

                      </td>

                      <td className="p-6 text-xl font-bold">

                        {hotel.hotelName}

                      </td>

                      <td className="p-6 text-lg">

                        {hotel.country}

                      </td>

                      <td className="p-6 text-lg">

                        {hotel.nearPlace}

                      </td>

                      <td className="p-6 flex gap-4">

                        <button

                          onClick={() => startEdit(hotel)}

                          className="bg-yellow-400 text-black px-5 py-3 rounded-xl font-bold hover:bg-yellow-300 duration-300"

                        >

                          Edit

                        </button>

                        <button

                          onClick={() => deleteHotel(hotel._id)}

                          className="bg-red-500 text-white px-5 py-3 rounded-xl font-bold hover:bg-red-400 duration-300"

                        >

                          Delete

                        </button>

                      </td>

                    </tr>

                  ))

                }

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </>

  )

}

export default HotelsManagement