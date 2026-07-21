const mongoose = require('mongoose')

mongoose.connect(
  'mongodb://127.0.0.1:27017/smartMoodTrip'
)

const hotelSchema = new mongoose.Schema({

  hotelName: String,

  country: String,

  nearPlace: String,

  rating: String,

  distance: String,

  price: String,

  image: String,

  map: String

})

const Hotel = mongoose.model(
  'Hotel',
  hotelSchema
)

const places = [

  'Muttrah Corniche',
  'Jabal Akhdar',
  'Nizwa',
  'Wahiba Sands',
  'Salalah',
  'Misfat Al Abriyeen',
  'Ras Al Jinz',

  'Banana Island',
  'Souq Waqif',
  'Katara',
  'Lusail',
  'The Pearl',
  'Place Vendome',
  'Sealine',
  'Msheireb Downtown',

  'Burj Khalifa',
  'Dubai Marina',
  'Palm Jumeirah',
  'Ferrari World',
  'Louvre Abu Dhabi',
  'JBR',
  'Global Village',
  'Hatta',
  'Dubai Desert Safari',

  'Marassi Beach'

]

const hotelNames = [

  'Grand Palace Hotel',
  'Royal Horizon Resort',
  'Elite Stay Hotel',
  'Luxury Pearl Resort',
  'Golden Sands Hotel',
  'Skyline Resort',
  'Ocean View Hotel',
  'Diamond Palace',
  'Imperial Resort',
  'Sunset Luxury Hotel'

]

const hotelImages = [

  'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop',

  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop',

  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop',

  'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1200&auto=format&fit=crop',

  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop',

  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop'

]

async function seedHotels() {

  try {

    await Hotel.deleteMany()

    for (const place of places) {

      for (let i = 1; i <= 4; i++) {

        const randomHotel =

          hotelNames[
            Math.floor(
              Math.random() * hotelNames.length
            )
          ]

        const randomImage =

          hotelImages[
            Math.floor(
              Math.random() * hotelImages.length
            )
          ]

        const rating =
          (
            4 +
            Math.random()
          ).toFixed(1)

        const distance =
          Math.floor(
            Math.random() * 5
          ) + 1

        let price = ''

        if (

          place.includes('Dubai') ||
          place.includes('Burj') ||
          place.includes('JBR') ||
          place.includes('Palm') ||
          place.includes('Hatta')

        ) {

          price =
            (
              800 +
              Math.floor(
                Math.random() * 2500
              )
            ) + ' AED'

        }

        else if (

          place.includes('Banana') ||
          place.includes('Qatar') ||
          place.includes('Lusail') ||
          place.includes('Katara') ||
          place.includes('Pearl') ||
          place.includes('Vendome')

        ) {

          price =
            (
              600 +
              Math.floor(
                Math.random() * 1800
              )
            ) + ' QAR'

        }

        else {

          price =
            (
              120 +
              Math.floor(
                Math.random() * 600
              )
            ) + ' OMR'

        }

        await Hotel.create({

          hotelName:
            randomHotel + ' ' + i,

          country:

            place.includes('Dubai') ||
            place.includes('Burj') ||
            place.includes('JBR') ||
            place.includes('Palm') ||
            place.includes('Hatta')

            ?

            'UAE'

            :

            place.includes('Banana') ||
            place.includes('Qatar') ||
            place.includes('Lusail') ||
            place.includes('Katara') ||
            place.includes('Pearl') ||
            place.includes('Vendome')

            ?

            'Qatar'

            :

            'Oman',

          nearPlace: place,

          rating,

          distance:
            distance + ' km',

          price,

          image: randomImage,

          map:
            'https://maps.google.com/?q=' +
            place + ' hotel'

        })

      }

    }

    console.log(
      'Hotels Added Successfully 🔥'
    )

    process.exit()

  }

  catch (error) {

    console.log(error)

  }

}

seedHotels()