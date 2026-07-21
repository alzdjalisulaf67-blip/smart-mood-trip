import { Link } from 'react-router-dom'

import AdminNavbar from '../components/AdminNavbar'

function Admin() {

  return (

    <>

      <AdminNavbar />

      <div className="min-h-screen bg-[#030712] pt-32 px-8 pb-20">

        <div className="max-w-7xl mx-auto">

          {/* HEADER */}

          <div className="mb-20">

            <h1 className="text-white text-7xl font-bold mb-6">

              Admin Dashboard 👑

            </h1>

            <p className="text-gray-400 text-2xl leading-[45px] max-w-4xl">

              Manage users, destinations and smart AI travel experiences.

            </p>

          </div>

          {/* DASHBOARD CARDS */}

          <div className="grid md:grid-cols-2 gap-10">

            {/* USERS MANAGEMENT */}

            <Link to="/users-management">

              <div className="bg-white/10 border border-white/10 rounded-[35px] p-10 backdrop-blur-2xl hover:scale-[1.02] duration-300 shadow-2xl">

                <div className="w-24 h-24 rounded-[30px] bg-cyan-400 flex items-center justify-center text-5xl mb-8 shadow-[0_0_40px_#22d3ee]">

                  👥

                </div>

                <h2 className="text-white text-4xl font-bold mb-5">

                  Users Management

                </h2>

                <p className="text-gray-300 text-xl leading-10">

                  Add, edit and manage all users and admins in the system.

                </p>

              </div>

            </Link>

            {/* PLACES MANAGEMENT */}

            <Link to="/places-management">

              <div className="bg-white/10 border border-white/10 rounded-[35px] p-10 backdrop-blur-2xl hover:scale-[1.02] duration-300 shadow-2xl">

                <div className="w-24 h-24 rounded-[30px] bg-pink-400 flex items-center justify-center text-5xl mb-8 shadow-[0_0_40px_#ec4899]">

                  🌍

                </div>

                <h2 className="text-white text-4xl font-bold mb-5">

                  Places Management

                </h2>

                <p className="text-gray-300 text-xl leading-10">

                  Manage destinations, images, moods and AI travel experiences.

                </p>

              </div>

            </Link>

          </div>

          {/* PROJECT OWNERS */}

          <div className="mt-32 border-t border-white/10 pt-20">

            <h2 className="text-white text-5xl font-bold mb-14 text-center">

              Project Owners 👑

            </h2>

            <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

              {/* SULAF */}

              <div className="bg-white/10 border border-white/10 backdrop-blur-2xl rounded-[35px] p-10 hover:scale-[1.02] duration-300 shadow-2xl">

                <div className="w-24 h-24 rounded-full bg-cyan-400 flex items-center justify-center text-4xl mb-8 shadow-[0_0_40px_#22d3ee]">

                  👩‍💻

                </div>

                <h3 className="text-white text-4xl font-bold mb-4">

                  Sulaf Sultan AL Zadjali

                </h3>

                <p className="text-cyan-400 text-xl mb-6 font-semibold">

                  Co-Founder & Full Stack Developer

                </p>

                <div className="space-y-4 text-gray-300 text-xl">

                  <p>

                    <span className="text-white font-bold">

                      ID:

                    </span>

                    {' '}

                    2310088

                  </p>

                  <p>

                    <span className="text-white font-bold">

                      Email:

                    </span>

                    {' '}

                    2310088@gulfcollege.edu.om

                  </p>

                </div>

              </div>

              {/* RIMA */}

              <div className="bg-white/10 border border-white/10 backdrop-blur-2xl rounded-[35px] p-10 hover:scale-[1.02] duration-300 shadow-2xl">

                <div className="w-24 h-24 rounded-full bg-pink-400 flex items-center justify-center text-4xl mb-8 shadow-[0_0_40px_#ec4899]">

                  👩‍💻

                </div>

                <h3 className="text-white text-4xl font-bold mb-4">

                  Rima Salim AL Tobi

                </h3>

                <p className="text-pink-400 text-xl mb-6 font-semibold">

                  Co-Founder & System Designer

                </p>

                <div className="space-y-4 text-gray-300 text-xl">

                  <p>

                    <span className="text-white font-bold">

                      ID:

                    </span>

                    {' '}

                    2310154

                  </p>

                  <p>

                    <span className="text-white font-bold">

                      Email:

                    </span>

                    {' '}

                    2310154@gulfcollege.edu.om

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </>

  )

}

export default Admin