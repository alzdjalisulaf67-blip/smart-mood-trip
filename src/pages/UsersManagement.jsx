import { useEffect, useState } from 'react'

import axios from 'axios'

import AdminNavbar from '../components/AdminNavbar'

function UsersManagement() {

  const [users, setUsers] = useState([])

  const [search, setSearch] = useState('')

  const [username, setUsername] = useState('')

  const [email, setEmail] = useState('')

  const [password, setPassword] = useState('')

  const [role, setRole] = useState('employee')

  const [editingId, setEditingId] = useState(null)

  // FETCH USERS

  const fetchUsers = async () => {

    try {

      const res = await axios.get(

        'http://localhost:5000/users'

      )

      setUsers(res.data)

    }

    catch (error) {

      console.log(error)

    }

  }

  useEffect(() => {

    fetchUsers()

  }, [])

  // SEARCH FILTER

  const filteredUsers = users.filter(

    (user) =>

      (user.username || '')
      .toLowerCase()
      .includes(search.toLowerCase())

      ||

      (user.email || '')
      .toLowerCase()
      .includes(search.toLowerCase())

      ||

      (user.role || '')
      .toLowerCase()
      .includes(search.toLowerCase())

  )

  // CLEAR FORM

  const clearForm = () => {

    setUsername('')

    setEmail('')

    setPassword('')

    setRole('employee')

  }

  // ADD USER

  const addUser = async () => {

    if (

      !username ||

      !email ||

      !password

    ) {

      alert('Please fill all fields')

      return

    }

    try {

      await axios.post(

        'http://localhost:5000/add-user',

        {

          username,

          email,

          password,

          role

        }

      )

      fetchUsers()

      clearForm()

      alert('User added successfully')

    }

    catch (error) {

      console.log(error)

      alert('Failed to add user')

    }

  }

  // START EDIT

  const startEdit = (user) => {

    setEditingId(user._id)

    setUsername(user.username)

    setEmail(user.email)

    setPassword(user.password)

    setRole(user.role)

  }

  // UPDATE USER

  const updateUser = async () => {

    try {

      await axios.put(

        `http://localhost:5000/update-user/${editingId}`,

        {

          username,

          email,

          password,

          role

        }

      )

      fetchUsers()

      clearForm()

      setEditingId(null)

      alert('User updated successfully')

    }

    catch (error) {

      console.log(error)

      alert('Failed to update user')

    }

  }

  // DELETE USER

  const deleteUser = async (id) => {

    const confirmDelete = window.confirm(

      'Are you sure you want to delete this user?'

    )

    if (!confirmDelete) return

    try {

      await axios.delete(

        `http://localhost:5000/delete-user/${id}`

      )

      fetchUsers()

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

              Users Management

            </h1>

            <p className="text-gray-400 text-2xl">

              Manage employees and admins

            </p>

          </div>

          {/* SEARCH */}

          <div className="mb-10">

            <input

              type="text"

              placeholder="Search users..."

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

                placeholder="Username"

                value={username}

                onChange={(e) => setUsername(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <input

                type="email"

                placeholder="Email"

                value={email}

                onChange={(e) => setEmail(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <input

                type="text"

                placeholder="Password"

                value={password}

                onChange={(e) => setPassword(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              />

              <select

                value={role}

                onChange={(e) => setRole(e.target.value)}

                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"

              >

                <option value="employee">

                  Employee

                </option>

                <option value="admin">

                  Admin

                </option>

                <option value="user">

                  User

                </option>

              </select>

            </div>

            {

              editingId ? (

                <button

                  onClick={updateUser}

                  className="bg-yellow-400 text-black px-10 py-5 rounded-2xl font-bold text-xl hover:bg-yellow-300 duration-300"

                >

                  Update User

                </button>

              ) : (

                <button

                  onClick={addUser}

                  className="bg-cyan-400 text-black px-10 py-5 rounded-2xl font-bold text-xl hover:bg-cyan-300 duration-300"

                >

                  Add User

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

                    Username

                  </th>

                  <th className="p-6 text-left">

                    Email

                  </th>

                  <th className="p-6 text-left">

                    Role

                  </th>

                  <th className="p-6 text-left">

                    Actions

                  </th>

                </tr>

              </thead>

              <tbody>

                {

                  filteredUsers.map((user) => (

                    <tr

                      key={user._id}

                      className="border-t border-white/10"

                    >

                      <td className="p-6 text-xl font-bold">

                        {user.username}

                      </td>

                      <td className="p-6 text-lg">

                        {user.email}

                      </td>

                      <td className="p-6">

                        <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                          user.role === 'admin'
                          ? 'bg-red-500 text-white'
                          : user.role === 'employee'
                          ? 'bg-cyan-400 text-black'
                          : 'bg-green-500 text-white'
                        }`}>

                          {user.role}

                        </span>

                      </td>

                      <td className="p-6 flex gap-4">

                        <button

                          onClick={() => startEdit(user)}

                          className="bg-yellow-400 text-black px-5 py-3 rounded-xl font-bold hover:bg-yellow-300 duration-300"

                        >

                          Edit

                        </button>

                        <button

                          onClick={() => deleteUser(user._id)}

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

export default UsersManagement