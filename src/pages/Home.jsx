import { Link } from 'react-router-dom'

import Footer from '../components/Footer'

import { motion } from 'framer-motion'

import travelBg from '../images/travel-bg.jpg'

function Home() {

  return (

    <>

      <div
        className="h-screen bg-cover bg-center relative overflow-hidden"
        style={{
          backgroundImage: `url(${travelBg})`
        }}
      >

        {/* OVERLAY */}

        <div className="absolute inset-0 bg-black/70 backdrop-blur-[3px]"></div>

        {/* GLOW EFFECTS */}

        <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-pink-500/20 blur-[120px] rounded-full"></div>

        {/* CONTENT */}

        <div className="relative z-10 h-screen flex items-center justify-center px-10 py-6 overflow-hidden">

          <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

            {/* LEFT SIDE */}

            <motion.div
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >

              <div className="mb-5 inline-flex items-center gap-3 bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 px-6 py-3 rounded-full text-base font-semibold">

                ✨ AI Powered Travel Experience

              </div>

              <h1 className="text-white text-6xl lg:text-7xl font-black leading-tight mb-6">

                Discover Trips Based On Your Mood

              </h1>

              <p className="text-gray-300 text-xl leading-[42px] mb-8 max-w-2xl">

                Smart AI-powered travel recommendations designed around your emotions, lifestyle and dream experiences across the Gulf region.

              </p>

              {/* BUTTONS */}

              <div className="flex flex-wrap gap-5 mb-10">

                <Link
                  to="/login"
                  className="bg-cyan-400 text-black px-10 py-4 rounded-2xl font-bold text-lg hover:bg-cyan-300 duration-300 shadow-[0_0_40px_#22d3ee]"
                >

                  Start Your Journey

                </Link>

                <Link
                  to="/register"
                  className="border border-white/20 bg-white/5 backdrop-blur-xl text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 duration-300"
                >

                  Create Account

                </Link>

              </div>

              {/* STATS */}

              <div className="grid grid-cols-3 gap-4">

                <div className="bg-white/10 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">

                  <h2 className="text-cyan-400 text-3xl font-bold mb-2">

                    10+

                  </h2>

                  <p className="text-gray-300 text-sm">

                    Smart Destinations

                  </p>

                </div>

                <div className="bg-white/10 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">

                  <h2 className="text-pink-400 text-3xl font-bold mb-2">

                    AI

                  </h2>

                  <p className="text-gray-300 text-sm">

                    Personalized Trips

                  </p>

                </div>

                <div className="bg-white/10 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">

                  <h2 className="text-cyan-400 text-3xl font-bold mb-2">

                    24/7

                  </h2>

                  <p className="text-gray-300 text-sm">

                    Smart Planning

                  </p>

                </div>

              </div>

            </motion.div>

            {/* RIGHT SIDE */}

            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="relative"
            >

              {/* MAIN CARD */}

              <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[40px] p-8 shadow-2xl">

                <div className="space-y-6">

                  {/* CARD 1 */}

                  <div className="bg-black/20 border border-white/10 p-6 rounded-3xl hover:bg-black/30 duration-300">

                    <div className="flex items-center gap-4 mb-4">

                      <div className="w-14 h-14 rounded-2xl bg-cyan-400 flex items-center justify-center text-2xl shadow-[0_0_30px_#22d3ee]">

                        🧠

                      </div>

                      <div>

                        <h2 className="text-cyan-400 text-2xl font-bold">

                          AI Mood Detection

                        </h2>

                        <p className="text-gray-400 text-base mt-1">

                          Emotion Based Recommendations

                        </p>

                      </div>

                    </div>

                    <p className="text-gray-200 text-lg leading-9">

                      Smart recommendations based on your emotions, lifestyle and travel personality.

                    </p>

                  </div>

                  {/* CARD 2 */}

                  <div className="bg-black/20 border border-white/10 p-6 rounded-3xl hover:bg-black/30 duration-300">

                    <div className="flex items-center gap-4 mb-4">

                      <div className="w-14 h-14 rounded-2xl bg-pink-400 flex items-center justify-center text-2xl shadow-[0_0_30px_#ec4899]">

                        🌍

                      </div>

                      <div>

                        <h2 className="text-pink-400 text-2xl font-bold">

                          Personalized Destinations

                        </h2>

                        <p className="text-gray-400 text-base mt-1">

                          Smart Gulf Experiences

                        </p>

                      </div>

                    </div>

                    <p className="text-gray-200 text-lg leading-9">

                      Explore luxury, adventure, family and relaxing destinations selected by AI.

                    </p>

                  </div>

                  {/* CARD 3 */}

                  <div className="bg-black/20 border border-white/10 p-6 rounded-3xl hover:bg-black/30 duration-300">

                    <div className="flex items-center gap-4 mb-4">

                      <div className="w-14 h-14 rounded-2xl bg-cyan-400 flex items-center justify-center text-2xl shadow-[0_0_30px_#22d3ee]">

                        ❤️

                      </div>

                      <div>

                        <h2 className="text-cyan-400 text-2xl font-bold">

                          Save Dream Trips

                        </h2>

                        <p className="text-gray-400 text-base mt-1">

                          Build Your Future Journey

                        </p>

                      </div>

                    </div>

                    <p className="text-gray-200 text-lg leading-9">

                      Save destinations and create your perfect AI-powered travel collection.

                    </p>

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </div>

      <Footer />

    </>

  )

}

export default Home