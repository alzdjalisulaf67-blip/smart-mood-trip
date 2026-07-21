import { useState } from 'react'

import axios from 'axios'

import { useNavigate, Link } from 'react-router-dom'

import travelBg from '../images/travel-bg.jpg'

function Register() {

  const navigate = useNavigate()

  const [username, setUsername] = useState('')

  const [email, setEmail] = useState('')

  const [password, setPassword] = useState('')

  const [confirmPassword, setConfirmPassword] = useState('')

  const handleRegister = async (e) => {

    e.preventDefault()

    if (password !== confirmPassword) {

      alert('Passwords do not match')

      return

    }

    try {

      const res = await axios.post(

        'http://localhost:5000/register',

        {

          username,

          email,

          password

        }

      )

      if (res.data.success) {

        alert('Account Created Successfully')

        navigate('/login')

      }

      else {

        alert(res.data.message)

      }

    }

    catch (error) {

      console.log(error)

      alert('Server Error')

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

        onSubmit={handleRegister}

        className="w-full max-w-[470px] bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[35px] p-8"

      >

        <h1 className="text-white text-5xl font-bold leading-none mb-4 text-center">

          Create

          <br />

          Account ✨

        </h1>

        <p className="text-gray-300 text-center text-lg mb-7">

          Start your luxury AI travel experience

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

          type="email"

          placeholder="Email"

          value={email}

          onChange={(e) => setEmail(e.target.value)}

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

        <input

          type="password"

          placeholder="Confirm Password"

          value={confirmPassword}

          onChange={(e) => setConfirmPassword(e.target.value)}

          className="w-full h-16 rounded-2xl bg-black/20 border border-white/10 px-6 text-white text-lg outline-none mb-6"

          required

        />

        <button

          className="w-full h-16 rounded-2xl bg-cyan-400 hover:bg-cyan-300 duration-300 text-black text-xl font-bold"

        >

          Register

        </button>

        <p className="text-center text-gray-300 text-lg mt-6">

          Already have an account?

          <Link

            to="/login"

            className="text-cyan-400 ml-2 font-bold"

          >

            Login

          </Link>

        </p>

      </form>

    </div>

  )

}

export default Register