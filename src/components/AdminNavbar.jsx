import { Link, useNavigate } from 'react-router-dom'

function AdminNavbar() {

  const navigate = useNavigate()

  const user = JSON.parse(

    localStorage.getItem('user')

  )

  // LOGOUT

  const logout = () => {

    localStorage.removeItem('user')

    navigate('/login')

  }

  return (

    <div className="fixed top-0 left-0 w-full z-50 bg-[#030712]/80 backdrop-blur-2xl border-b border-white/10">

      <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">

        {/* LOGO */}

        <Link
          to="/admin"
          className="text-white text-3xl font-bold"
        >

          Smart Mood Trip 👑

        </Link>

        {/* LINKS */}

        <div className="flex items-center gap-8">

          <Link
            to="/admin"
            className="text-gray-300 hover:text-cyan-400 duration-300 text-lg font-medium"
          >

            Dashboard

          </Link>

          <Link
            to="/places-management"
            className="text-gray-300 hover:text-cyan-400 duration-300 text-lg font-medium"
          >

            Places

          </Link>

          <Link
            to="/hotels-management"
            className="text-gray-300 hover:text-cyan-400 duration-300 text-lg font-medium"
          >

            Hotels

          </Link>

          <Link
            to="/users-management"
            className="text-gray-300 hover:text-cyan-400 duration-300 text-lg font-medium"
          >

            Users

          </Link>

          {/* USER */}

          <div className="bg-white/10 px-5 py-3 rounded-2xl text-white">

            {user?.username}

          </div>

          {/* LOGOUT */}

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-400 duration-300 text-white px-6 py-3 rounded-2xl font-bold"
          >

            Logout

          </button>

        </div>

      </div>

    </div>

  )

}

export default AdminNavbar