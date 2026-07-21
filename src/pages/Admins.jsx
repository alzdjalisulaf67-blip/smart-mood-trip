import { useState } from 'react'

import Navbar from '../components/Navbar'

function Admins() {

  const storedAdmins = JSON.parse(

    localStorage.getItem('admins')

  )

  const [admins, setAdmins] = useState(

    storedAdmins || [

      {

        name: 'Sulaf Sultan Alzadjali',

        email: 'admin@smartmoodtrip.com'

      }

    ]

  )

  const [name, setName] = useState('')

  const [email, setEmail] = useState('')

  const addAdmin = () => {

    const newAdmin = {

      name,
      email

    }

    const updatedAdmins = [

      ...admins,
      newAdmin

    ]

    setAdmins(updatedAdmins)

    localStorage.setItem(

      'admins',

      JSON.stringify(updatedAdmins)

    )

    const users = JSON.parse(

      localStorage.getItem('users')

    ) || []

    users.push({

      name,
      email

    })

    localStorage.setItem(

      'users',

      JSON.stringify(users)

    )

    setName('')
    setEmail('')

  }

  const deleteAdmin = (email) => {

    const updatedAdmins = admins.filter(

      (admin) => admin.email !== email

    )

    setAdmins(updatedAdmins)

    localStorage.setItem(

      'admins',

      JSON.stringify(updatedAdmins)

    )

  }

  return (

    <>

      <Navbar />

      <div className="min-h-screen pt-32 bg-[#030712] relative overflow-hidden p-10">

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/20 blur-[120px] rounded-full"></div>

        <div className="relative z-10 max-w-6xl mx-auto">

          <h1 className="text-center text-7xl font-bold text-white mb-16">

            Admin Management 👑

          </h1>

          <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-10 rounded-[40px] mb-16">

            <h2 className="text-white text-4xl font-bold mb-8">

              Add New Admin

            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <input
                type="text"
                placeholder="Admin Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"
              />

              <input
                type="email"
                placeholder="Admin Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"
              />

            </div>

            <button
              onClick={addAdmin}
              className="mt-8 bg-cyan-400 text-black px-10 py-5 rounded-2xl font-bold text-xl hover:bg-cyan-300 duration-300"
            >

              Add Admin

            </button>

          </div>

          <div className="space-y-6">

            {admins.map((admin, index) => (

              <div
                key={index}
                className="bg-white/10 backdrop-blur-xl border border-white/10 p-8 rounded-[35px] flex justify-between items-center"
              >

                <div>

                  <h2 className="text-white text-3xl font-bold mb-2">

                    {admin.name}

                  </h2>

                  <p className="text-gray-300 text-xl">

                    {admin.email}

                  </p>

                </div>

                <button
                  onClick={() => deleteAdmin(admin.email)}
                  className="bg-red-500 text-white px-8 py-4 rounded-2xl font-bold hover:bg-red-400 duration-300"
                >

                  Delete

                </button>

              </div>

            ))}

          </div>

        </div>

      </div>

    </>

  )

}

export default Admins