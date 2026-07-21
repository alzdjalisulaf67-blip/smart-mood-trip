import { motion } from 'framer-motion'

function LoadingScreen() {

  return (

    <div className="fixed inset-0 bg-[#030712] flex items-center justify-center z-[9999] overflow-hidden">

      {/* GLOW EFFECTS */}

      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-500/20 blur-[120px] rounded-full"></div>

      {/* CONTENT */}

      <div className="relative z-10 flex flex-col items-center">

        {/* LOGO */}

        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 2
          }}
          className="w-32 h-32 rounded-[35px] bg-cyan-400 flex items-center justify-center text-6xl shadow-[0_0_60px_#22d3ee]"
        >

          ✈️

        </motion.div>

        {/* TITLE */}

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white text-6xl font-black mt-10 mb-5"
        >

          Smart Mood Trip

        </motion.h1>

        {/* SUBTITLE */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 0.4
          }}
          className="text-gray-400 text-2xl mb-12"
        >

          AI Powered Travel Experience ✨

        </motion.p>

        {/* LOADING BAR */}

        <div className="w-[350px] h-4 bg-white/10 rounded-full overflow-hidden">

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{
              repeat: Infinity,
              duration: 2
            }}
            className="h-full bg-cyan-400 rounded-full shadow-[0_0_30px_#22d3ee]"
          >

          </motion.div>

        </div>

      </div>

    </div>

  )

}

export default LoadingScreen