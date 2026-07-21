import { Link, useNavigate } from 'react-router-dom'

function Navbar() {

  const navigate = useNavigate()

  const user = JSON.parse(

    localStorage.getItem('user')

  )

  const handleLogout = () => {

    localStorage.removeItem('user')

    localStorage.removeItem('selectedMood')

    localStorage.removeItem('selectedCountry')

    navigate('/login')

  }

  return (

    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-xl border-b border-white/10">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <Link
          to="/"
          className="text-white text-4xl font-bold"
        >

          Smart Mood Trip ✨

        </Link>

        <div className="flex gap-8 items-center">

          <Link
            to="/country"
            className="text-white text-xl hover:text-cyan-400 duration-300"
          >

            Explore

          </Link>

          <Link
            to="/saved"
            className="text-white text-xl hover:text-cyan-400 duration-300"
          >

            Saved

          </Link>

          <Link
            to="/profile"
            className="text-white text-xl hover:text-cyan-400 duration-300"
          >

            Profile

          </Link>

          {

            user?.role === 'admin'

            &&

            <Link
              to="/admin"
              className="text-cyan-400 text-xl font-bold"
            >

              Admin

            </Link>

          }

          {

            user

            ?

            (

              <button

                onClick={handleLogout}

                className="bg-red-500 hover:bg-red-400 duration-300 text-white px-6 py-3 rounded-2xl font-bold"

              >

                Logout

              </button>

            )

            :

            (

              <Link
                to="/login"
                className="bg-cyan-400 hover:bg-cyan-300 duration-300 text-black px-6 py-3 rounded-2xl font-bold"
              >

                Login

              </Link>

            )

          }

        </div>

      </div>

    </nav>

  )

}

export default Navbar