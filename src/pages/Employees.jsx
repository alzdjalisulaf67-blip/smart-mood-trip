import { useState } from 'react'

import Navbar from '../components/Navbar'

function Employees() {

  const storedEmployees = JSON.parse(

    localStorage.getItem('employees')

  )

  const [employees, setEmployees] = useState(

    storedEmployees || [

      {

        name: 'Sulaf Sultan Alzadjali',

        role: 'Founder & AI Developer'

      },

      {

        name: 'Rima Salim Al Tobi',

        role: 'Co-Founder & UI/UX Designer'

      }

    ]

  )

  const [name, setName] = useState('')

  const [role, setRole] = useState('')

  const addEmployee = () => {

    const newEmployee = {

      name,
      role

    }

    const updatedEmployees = [

      ...employees,
      newEmployee

    ]

    setEmployees(updatedEmployees)

    localStorage.setItem(

      'employees',

      JSON.stringify(updatedEmployees)

    )

    setName('')
    setRole('')

  }

  const deleteEmployee = (name) => {

    const updatedEmployees = employees.filter(

      (employee) => employee.name !== name

    )

    setEmployees(updatedEmployees)

    localStorage.setItem(

      'employees',

      JSON.stringify(updatedEmployees)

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

            Team Management 👩‍💻

          </h1>

          <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-10 rounded-[40px] mb-16">

            <h2 className="text-white text-4xl font-bold mb-8">

              Add Team Member

            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"
              />

              <input
                type="text"
                placeholder="Role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-black/20 border border-white/10 p-5 rounded-2xl text-white outline-none"
              />

            </div>

            <button
              onClick={addEmployee}
              className="mt-8 bg-cyan-400 text-black px-10 py-5 rounded-2xl font-bold text-xl hover:bg-cyan-300 duration-300"
            >

              Add Member

            </button>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {employees.map((employee, index) => (

              <div
                key={index}
                className="bg-white/10 backdrop-blur-xl border border-white/10 p-10 rounded-[40px]"
              >

                <div className="w-[120px] h-[120px] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-black text-5xl font-bold mb-8">

                  {employee.name.charAt(0)}

                </div>

                <h2 className="text-white text-4xl font-bold mb-4">

                  {employee.name}

                </h2>

                <p className="text-cyan-300 text-2xl mb-8">

                  {employee.role}

                </p>

                <button
                  onClick={() => deleteEmployee(employee.name)}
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

export default Employees