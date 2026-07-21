function Timeline({ timeline }) {

  const selectedMood = localStorage.getItem(
    'selectedMood'
  )

  let defaultTimeline = []

  // RELAX TIMELINE

  if (selectedMood === 'Relax') {

    defaultTimeline = [

      {
        time: '08:00 AM',
        title: 'Peaceful Morning Breakfast',
        description:
        'Start your morning with a calm luxury breakfast beside the beach with soft music and relaxing vibes.',
        icon: '☕'
      },

      {
        time: '10:30 AM',
        title: 'Spa & Wellness Experience',
        description:
        'Enjoy a premium spa session, wellness treatments and peaceful relaxation activities.',
        icon: '🧖‍♀️'
      },

      {
        time: '01:30 PM',
        title: 'Ocean View Lunch',
        description:
        'Experience a relaxing lunch with breathtaking ocean views and premium seafood dishes.',
        icon: '🍽️'
      },

      {
        time: '04:00 PM',
        title: 'Sunset Walk',
        description:
        'Take a peaceful sunset walk through beautiful relaxing locations selected by AI.',
        icon: '🌅'
      },

      {
        time: '08:00 PM',
        title: 'Luxury Dinner',
        description:
        'End your day with a romantic luxury dinner and unforgettable night atmosphere.',
        icon: '✨'
      }

    ]

  }

  // ADVENTURE TIMELINE

  else if (selectedMood === 'Adventure') {

    defaultTimeline = [

      {
        time: '07:00 AM',
        title: 'Adventure Morning',
        description:
        'Start your journey with exciting outdoor activities and energetic adventure experiences.',
        icon: '🏔️'
      },

      {
        time: '10:00 AM',
        title: 'Explore Hidden Gems',
        description:
        'Discover mountains, deserts, water activities and exciting hidden destinations.',
        icon: '🧭'
      },

      {
        time: '01:00 PM',
        title: 'Adventure Lunch',
        description:
        'Recharge your energy with delicious food after thrilling adventure experiences.',
        icon: '🍔'
      },

      {
        time: '03:30 PM',
        title: 'Extreme Activities',
        description:
        'Enjoy exciting AI-recommended activities full of adrenaline and unforgettable moments.',
        icon: '🔥'
      },

      {
        time: '09:00 PM',
        title: 'Night Adventure Experience',
        description:
        'Experience the nightlife atmosphere, entertainment and exciting city vibes.',
        icon: '🌙'
      }

    ]

  }

  // LUXURY TIMELINE

  else if (selectedMood === 'Luxury') {

    defaultTimeline = [

      {
        time: '09:00 AM',
        title: 'VIP Breakfast Experience',
        description:
        'Enjoy a five-star luxury breakfast with premium service and breathtaking views.',
        icon: '🥂'
      },

      {
        time: '11:30 AM',
        title: 'Luxury Shopping',
        description:
        'Explore luxury brands, designer stores and premium shopping destinations.',
        icon: '🛍️'
      },

      {
        time: '02:00 PM',
        title: 'Private Lunch Experience',
        description:
        'Experience a premium lunch in one of the most luxurious restaurants selected by AI.',
        icon: '🍷'
      },

      {
        time: '05:00 PM',
        title: 'Private Yacht Experience',
        description:
        'Enjoy exclusive luxury experiences with stunning sunset vibes and premium activities.',
        icon: '🛥️'
      },

      {
        time: '09:30 PM',
        title: 'Luxury Night Dinner',
        description:
        'End your day with an unforgettable fine dining experience and luxury atmosphere.',
        icon: '🌃'
      }

    ]

  }

  // DEFAULT TIMELINE

  else {

    defaultTimeline = [

      {
        time: '08:00 AM',
        title: 'Morning Breakfast',
        description:
        'Start your day with a beautiful breakfast and relaxing atmosphere.',
        icon: '☀️'
      },

      {
        time: '11:00 AM',
        title: 'Explore Attractions',
        description:
        'Visit iconic attractions and discover beautiful destinations.',
        icon: '📍'
      },

      {
        time: '02:00 PM',
        title: 'Lunch Time',
        description:
        'Enjoy delicious meals at premium restaurants nearby.',
        icon: '🍴'
      },

      {
        time: '05:00 PM',
        title: 'Activities & Relaxation',
        description:
        'Enjoy activities and personalized experiences based on your travel style.',
        icon: '🎯'
      },

      {
        time: '08:00 PM',
        title: 'Dinner Experience',
        description:
        'Finish your day with unforgettable memories and amazing vibes.',
        icon: '✨'
      }

    ]

  }

  const finalTimeline =

    timeline && timeline.length > 0

      ? timeline

      : defaultTimeline

  return (

    <div>

      {/* HEADER */}

      <div className="mb-14 text-center">

        <h1 className="text-white text-5xl lg:text-6xl font-black mb-4">

          Smart AI Timeline ✨

        </h1>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-9">

          Personalized AI-generated activities designed specially for your mood and destination.

        </p>

      </div>

      {/* TIMELINE */}

      <div className="relative max-w-4xl mx-auto">

        {/* CENTER LINE */}

        <div className="absolute left-5 top-0 w-[2px] h-full bg-cyan-400/20"></div>

        <div className="space-y-7">

          {

            finalTimeline.map((item, index) => (

              <div

                key={index}

                className="relative pl-16"

              >

                {/* ICON */}

                <div className="absolute left-0 top-5 w-10 h-10 rounded-full bg-cyan-400 flex items-center justify-center text-lg shadow-[0_0_25px_#22d3ee]">

                  {item.icon || '✨'}

                </div>

                {/* CARD */}

                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[28px] p-6 hover:bg-white/10 duration-300 shadow-[0_0_35px_rgba(255,255,255,0.03)]">

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">

                    <h2 className="text-white text-2xl font-bold leading-tight">

                      {item.title}

                    </h2>

                    <span className="bg-cyan-400 text-black px-4 py-2 rounded-full text-sm font-bold w-fit shadow-[0_0_20px_#22d3ee]">

                      {item.time}

                    </span>

                  </div>

                  <p className="text-gray-300 text-base leading-8">

                    {item.description}

                  </p>

                </div>

              </div>

            ))

          }

        </div>

      </div>

    </div>

  )

}

export default Timeline