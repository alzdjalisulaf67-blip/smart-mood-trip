import { useState } from 'react'

import axios from 'axios'

import { useNavigate, Link } from 'react-router-dom'

import travelBg from '../images/travel-bg.jpg'

function Login() {

  const navigate = useNavigate()

  const [username, setUsername] = useState('')

  const [password, setPassword] = useState('')

  const [error, setError] = useState('')

  const handleLogin = async (e) => {

    e.preventDefault()

    setError('')

    try {

      const res = await axios.post(

        'http://localhost:5000/login',

        {

          username,

          password

        }

      )

      if (res.data.success) {

        let userData = res.data.user

        // ADMIN EMAIL LOGIN

        if (

          userData.email ===
          'admin@smartmoodtrip.com'

        ) {

          userData.role = 'admin'

          localStorage.setItem(

            'user',

            JSON.stringify(userData)

          )

          navigate('/admin')

        }

        // NORMAL USER LOGIN

        else {

          userData.role = 'user'

          localStorage.setItem(

            'user',

            JSON.stringify(userData)

          )

          navigate('/country')

        }

      }

      else {

        setError('Invalid username or password')

      }

    }

    catch (error) {

      console.log(error)

      setError('Server Error')

    }

  }

  return (

    <div

      className="min-h-screen bg-cover bg-center flex justify-center items-center px-6"

      style={{

        backgroundImage:

        `linear-gradient(rgba(0,0,0,0.65),rgba(0,0,0,0.65)), url(${travelBg})`

      }}

    >

      <form

        onSubmit={handleLogin}

        className="w-full max-w-[470px] bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[35px] p-8"

      >

        <h1 className="text-white text-5xl font-bold leading-none mb-4 text-center">

          Welcome

          <br />

          Back ✨

        </h1>

        <p className="text-gray-300 text-center text-lg mb-7">

          Login to continue your luxury AI journey

        </p>

        <input

          type="text"

          placeholder="Username"

          value={username}

          onChange={(e) => setUsername(e.target.value)}

          className="w-full h-16 rounded-2xl bg-black/20 border border-white/10 px-6 text-white text-lg outline-none mb-4"

          required

        />

        <input

          type="password"

          placeholder="Password"

          value={password}

          onChange={(e) => setPassword(e.target.value)}

          className="w-full h-16 rounded-2xl bg-black/20 border border-white/10 px-6 text-white text-lg outline-none mb-4"

          required

        />

        {/* ERROR MESSAGE */}

        {

          error && (

            <div className="bg-red-500/20 border border-red-500 text-red-300 text-center rounded-2xl py-3 mb-5 text-base font-semibold">

              {error}

            </div>

          )

        }

        <button

          className="w-full h-16 rounded-2xl bg-cyan-400 hover:bg-cyan-300 duration-300 text-black text-xl font-bold"

        >

          Login

        </button>

        <p className="text-center text-gray-300 text-lg mt-6">

          Don’t have an account?

          <Link

            to="/register"

            className="text-cyan-400 ml-2 font-bold"

          >

            Register

          </Link>

        </p>

      </form>

    </div>

  )

}

export default Login