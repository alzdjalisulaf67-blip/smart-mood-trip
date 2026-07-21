import { useEffect, useState } from 'react'

import { useNavigate } from 'react-router-dom'

import axios from 'axios'

import AdminNavbar from '../components/AdminNavbar'

function PlacesManagement() {

  const navigate = useNavigate()

  const [places, setPlaces] = useState([])

  const [search, setSearch] = useState('')

  const [title, setTitle] = useState('')

  const [country, setCountry] = useState('')

  const [mood, setMood] = useState('')

  const [image, setImage] = useState('')

  const [map, setMap] = useState('')

  const [editingId, setEditingId] = useState(null)

  const [showAiPopup, setShowAiPopup] = useState(false)

  const [loadingAi, setLoadingAi] = useState(false)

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

    fetchPlaces()

  }, [])

  // SEARCH

  const filteredPlaces = places.filter(

    (place) =>

      (place.title || '')
      .toLowerCase()
      .includes(search.toLowerCase())

      ||

      (place.country || '')
      .toLowerCase()
      .includes(search.toLowerCase())

      ||

      (place.mood || '')
      .toLowerCase()
      .includes(search.toLowerCase())

  )

  // CLEAR FORM

  const clearForm = () => {

    setTitle('')

    setCountry('')

    setMood('')

    setImage('')

    setMap('')

  }

  // VALIDATION

  const validateFields = () => {

    if (

      !title ||

      !country ||

      !mood ||

      !image ||

      !map

    ) {

      alert(

        'Please complete all place information before choosing the hotel generation method ✨'

      )

      return false

    }

    return true

  }

  // ADD PLACE

  const addPlace = async (hotelMode) => {

    try {

      await axios.post(

        'http://localhost:5000/add-place',

        {

          title,

          country,

          mood,

          image,

          map,

          hotelMode

        }

      )

      fetchPlaces()

      clearForm()

      alert(

        `✨ New place added successfully!\n\n${title} - ${country}`

      )

    }

    catch (error) {

      console.log(error)

      alert('Failed to add place')

    }

  }

  // AI FLOW

  const startAiFlow = async () => {

    if (!validateFields()) return

    setShowAiPopup(true)

  }

  const confirmAiGeneration = async () => {

    setLoadingAi(true)

    setTimeout(async () => {

      await addPlace('ai')

      setLoadingAi(false)

      setShowAiPopup(false)

      alert(

        `🤖 AI successfully generated nearby hotels for ${title} in ${country}`

      )

    }, 2500)

  }

  // MANUAL FLOW

  const goManual = async () => {

    if (!validateFields()) return

    await addPlace('manual')

    alert(

      `✍️ ${title} was added successfully.\n\nYou can now manually manage hotels from Hotels Management.`

    )

    navigate('/hotels-management')

  }

  // DELETE PLACE

  const deletePlace = async (id) => {

    const confirmDelete = window.confirm(

      'Are you sure you want to delete this place?'

    )

    if (!confirmDelete) return

    try {

      await axios.delete(

        `http://localhost:5000/delete-place/${id}`

      )

      fetchPlaces()

    }

    catch (error) {

      console.log(error)

    }

  }

  // START EDIT

  const startEdit = (place) => {

    setEditingId(place._id)

    setTitle(place.title)

    setCountry(place.country)

    setMood(place.mood)

    setImage(place.image)

    setMap(place.map)

  }

  // UPDATE PLACE

  const updatePlace = async () => {

    try {

      await axios.put(

        `http://localhost:5000/update-place/${editingId}`,

        {

          title,

          country,

          mood,

          image,

          map

        }

      )

      fetchPlaces()

      clearForm()

      setEditingId(null)

      alert('Place updated successfully')

    }

    catch (error) {

      console.log(error)

      alert('Failed to update place')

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

              Places Management

            </h1>

            <p className="text-gray-400 text-2xl">

              Manage all destinations

            </p>

          </div>

          {/* SEARCH */}

          <div className="mb-10">

            <input

              type="text"

              placeholder="Search places..."

              value={search}

              onChange={(e) => setSearch(e.target.value)}

              className="w-full bg-white/10 border border-white/10 p-5 rounded-2xl text-white outline-none"

            />

          </div>

          {/* FORM */}

          <div className="bg-white/10 border border-white/10 rounded-[35px] p-10 mb-16">

            {/* HOTEL MODE */}

            <div className="mb-8">

              <h2 className="text-white text-3xl font-bold mb-6">

                Choose Hotel Generation Method ✨

              </h2>

              <div className="grid md:grid-cols-2 gap-6">

                {/* AI */}

                <div

                  onClick={startAiFlow}

                  className="p-8 rounded-[30px] border border-cyan-400 bg-cyan-400/10 cursor-pointer duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(34,211,238,0.30)]"

                >

                  <div className="text-5xl mb-4">

                    🤖

                  </div>

                  <h3 className="text-white text-2xl font-bold mb-3">

                    AI Generated Hotels

                  </h3>

                  <p className="text-gray-400 text-lg leading-8">

                    The system will automatically create nearby hotels with images, ratings, prices and maps using smart AI logic.

                  </p>

                </div>

                {/* MANUAL */}

                <div

                  onClick={goManual}

                  className="p-8 rounded-[30px] border border-yellow-400 bg-yellow-400/10 cursor-pointer duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(250,204,21,0.30)]"

                >

                  <div className="text-5xl mb-4">

                    ✍️

                  </div>

                  <h3 className="text-white text-2xl font-bold mb-3">

                    Manual Hotel Control

                  </h3>

                  <p className="text-gray-400 text-lg leading-8">

                    The admin can manually manage hotels later with full control over hotel details and recommendations.

                  </p>

                </div>

              </div>

            </div>

            {/* PLACE FORM */}

            <div className="grid md:grid-cols-2 gap-6 mb-6">

              <input

                type="text"

                placeholder="Place Title"

                value={title}

                onChange={(e) => setTitle(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <input

                type="text"

                placeholder="Country"

                value={country}

                onChange={(e) => setCountry(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <input

                type="text"

                placeholder="Mood"

                value={mood}

                onChange={(e) => setMood(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <input

                type="file"

                accept="image/*"

                onChange={(e) => {

                  const file = e.target.files[0]

                  if (file) {

                    setImage(

                      `/images/${file.name}`

                    )

                  }

                }}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <input

                type="text"

                placeholder="Google Maps Link"

                value={map}

                onChange={(e) => setMap(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none md:col-span-2"

              />

            </div>

            {

              editingId && (

                <button

                  onClick={updatePlace}

                  className="bg-yellow-400 text-black px-10 py-5 rounded-2xl font-bold text-xl hover:bg-yellow-300 duration-300"

                >

                  Update Place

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

                    Place

                  </th>

                  <th className="p-6 text-left">

                    Country

                  </th>

                  <th className="p-6 text-left">

                    Mood

                  </th>

                  <th className="p-6 text-left">

                    Actions

                  </th>

                </tr>

              </thead>

              <tbody>

                {

                  filteredPlaces.map((place) => (

                    <tr

                      key={place._id}

                      className="border-t border-white/10"

                    >

                      <td className="p-6">

                        <img

                          src={place.image}

                          alt=""

                          className="w-28 h-20 object-cover rounded-2xl"

                        />

                      </td>

                      <td className="p-6 text-xl font-bold">

                        {place.title}

                      </td>

                      <td className="p-6 text-lg">

                        {place.country}

                      </td>

                      <td className="p-6 text-lg">

                        {place.mood}

                      </td>

                      <td className="p-6 flex gap-4">

                        <button

                          onClick={() => startEdit(place)}

                          className="bg-yellow-400 text-black px-5 py-3 rounded-xl font-bold hover:bg-yellow-300 duration-300"

                        >

                          Edit

                        </button>

                        <button

                          onClick={() => deletePlace(place._id)}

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

      {/* AI POPUP */}

      {

        showAiPopup && (

          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-6">

            <div className="bg-[#111827] border border-cyan-400/30 rounded-[35px] p-10 max-w-2xl w-full text-center shadow-[0_0_50px_rgba(34,211,238,0.20)]">

              {

                loadingAi ? (

                  <>

                    <div className="w-24 h-24 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-8"></div>

                    <h2 className="text-white text-4xl font-bold mb-4">

                      AI Processing...

                    </h2>

                    <p className="text-gray-400 text-xl leading-8">

                      Generating smart hotel recommendations for {title} ✨

                    </p>

                  </>

                ) : (

                  <>

                    <div className="text-7xl mb-6">

                      🤖

                    </div>

                    <h2 className="text-white text-4xl font-bold mb-6">

                      Smart AI Hotel Generation

                    </h2>

                    <p className="text-gray-400 text-xl leading-9 mb-10">

                      Are you sure you want our intelligent AI system to automatically generate premium nearby hotel recommendations for

                      <span className="text-cyan-400 font-bold">

                        {' '} {title}

                      </span>

                      in

                      <span className="text-cyan-400 font-bold">

                        {' '} {country}

                      </span>

                      ?

                    </p>

                    <div className="flex justify-center gap-6">

                      <button

                        onClick={() => setShowAiPopup(false)}

                        className="bg-white/10 text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/20 duration-300"

                      >

                        Cancel

                      </button>

                      <button

                        onClick={confirmAiGeneration}

                        className="bg-cyan-400 text-black px-8 py-4 rounded-2xl font-bold hover:bg-cyan-300 duration-300"

                      >

                        Yes, Generate Hotels ✨

                      </button>

                    </div>

                  </>

                )

              }

            </div>

          </div>

        )

      }

    </>

  )

}

export default PlacesManagement