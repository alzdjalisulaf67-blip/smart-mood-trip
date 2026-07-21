function Footer() {

  return (

    <div className="bg-[#111827] border-t border-gray-800 mt-20">

      <div className="max-w-7xl mx-auto px-10 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">

        <div>

          <h1 className="text-cyan-400 text-3xl font-bold mb-6">

            Smart Mood Trip

          </h1>

          <p className="text-gray-300 leading-8">

            AI-powered travel experiences designed around your emotions and lifestyle.

          </p>

        </div>

        <div>

          <h2 className="text-white text-2xl font-bold mb-6">

            Navigation

          </h2>

          <div className="flex flex-col gap-4">

            <a
              href="/mood"
              className="text-gray-300 hover:text-cyan-400 duration-300"
            >

              Home

            </a>

            <a
              href="/saved"
              className="text-gray-300 hover:text-cyan-400 duration-300"
            >

              Saved Trips

            </a>

            <a
              href="/profile"
              className="text-gray-300 hover:text-cyan-400 duration-300"
            >

              Profile

            </a>

          </div>

        </div>

        <div>

          <h2 className="text-white text-2xl font-bold mb-6">

            Developers

          </h2>

          <div className="flex flex-col gap-5">

            <div>

              <p className="text-cyan-400 font-bold">

                Sulaf Sultan Alzadjali

              </p>

              <p className="text-gray-300">

                ID: 2310088

              </p>

            </div>

            <div>

              <p className="text-cyan-400 font-bold">

                Rima Salim Al Tobi

              </p>

              <p className="text-gray-300">

                ID: 2310154

              </p>

            </div>

          </div>

        </div>

        <div>

          <h2 className="text-white text-2xl font-bold mb-6">

            Contact

          </h2>

          <div className="flex flex-col gap-4">

            <p className="text-gray-300">

              support@smartmoodtrip.com

            </p>

            <p className="text-gray-300">

              Doha • Muscat • Dubai

            </p>

          </div>

        </div>

      </div>

      <div className="border-t border-gray-800 py-6 text-center text-gray-400">

        © 2026 Smart Mood Trip. All rights reserved.

      </div>

    </div>

  )

}

export default Footer