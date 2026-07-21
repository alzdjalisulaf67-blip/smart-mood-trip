import Navbar from '../components/Navbar'

function Profile() {

  const user = JSON.parse(

    localStorage.getItem('user')

  ) || {}

  return (

    <>

      <Navbar />

      <div className="min-h-screen bg-[#030712] pt-28 px-6 flex justify-center">

        {/* BACKGROUND GLOW */}

        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full"></div>

        <div className="w-full max-w-2xl relative z-10">

          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] p-8 shadow-[0_0_40px_rgba(255,255,255,0.04)]">

            {/* PROFILE */}

            <div className="flex flex-col items-center text-center">

              <div className="w-28 h-28 rounded-full bg-cyan-400 flex items-center justify-center text-black text-4xl font-bold mb-6 shadow-[0_0_40px_rgba(34,211,238,0.25)]">

                {

                  user.username

                  ?

                  user.username.charAt(0)

                  :

                  'U'

                }

              </div>

              <h1 className="text-white text-4xl font-bold mb-3">

                {

                  user.username ||

                  'Guest User'

                }

              </h1>

              <p className="text-cyan-300 text-lg mb-8">

                {

                  user.email ||

                  'No Email'

                }

              </p>

            </div>

            {/* INFO BOXES */}

            <div className="space-y-4">

              <div className="bg-white/5 rounded-2xl p-5 flex justify-between items-center border border-white/5">

                <span className="text-gray-400 text-lg">

                  Account Type

                </span>

                <span className="text-white text-lg font-bold">

                  {

                    user.role ||

                    'User'

                  }

                </span>

              </div>

              <div className="bg-white/5 rounded-2xl p-5 flex justify-between items-center border border-white/5">

                <span className="text-gray-400 text-lg">

                  Favorite Country

                </span>

                <span className="text-white text-lg font-bold">

                  {

                    localStorage.getItem('selectedCountry')

                    ||

                    'Not Selected'

                  }

                </span>

              </div>

              <div className="bg-white/5 rounded-2xl p-5 flex justify-between items-center border border-white/5">

                <span className="text-gray-400 text-lg">

                  Selected Mood

                </span>

                <span className="text-white text-lg font-bold">

                  {

                    localStorage.getItem('selectedMood')

                    ||

                    'Not Selected'

                  }

                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </>

  )

}

export default Profile