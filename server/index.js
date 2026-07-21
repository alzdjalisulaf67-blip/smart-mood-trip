const express = require('express')

const mongoose = require('mongoose')

const cors = require('cors')

const User = require('./models/User')

const Place = require('./models/Place')

const Hotel = require('./models/Hotel')

const placesData = require('./placesData')

const app = express()

app.use(cors())

app.use(express.json())

// MONGODB CONNECTION

mongoose.connect(
  'mongodb://127.0.0.1:27017/smartMoodTrip'
)

.then(() => {

  console.log('MongoDB Connected')

})

.catch((error) => {

  console.log(error)

})

// CREATE ADMIN

const createAdmin = async () => {

  const existingAdmin = await User.findOne({

    email: 'admin@smartmoodtrip.com'

  })

  if (!existingAdmin) {

    await User.create({

      username: 'Admin',

      email: 'admin@smartmoodtrip.com',

      password: '123456',

      role: 'admin'

    })

    console.log('Admin Created')

  }

  else {

    console.log('Admin Already Exists')

  }

}

createAdmin()

// IMPORT PLACES

const importPlaces = async () => {

  const existingPlaces = await Place.countDocuments()

  if (existingPlaces === 0) {

    await Place.insertMany(placesData)

    console.log('Places Imported')

  }

  else {

    console.log('Places Already Exist')

  }

}

importPlaces()

// REGISTER

app.post('/register', async (req, res) => {

  try {

    const {

      username,

      email,

      password

    } = req.body

    const existingUser = await User.findOne({

      email

    })

    if (existingUser) {

      return res.json({

        success: false,

        message: 'Email already exists'

      })

    }

    const newUser = new User({

      username,

      email,

      password,

      role: 'user'

    })

    await newUser.save()

    res.json({

      success: true,

      message: 'Account Created'

    })

  }

  catch (error) {

    console.log(error)

    res.json({

      success: false,

      message: 'Server Error'

    })

  }

})

// LOGIN

app.post('/login', async (req, res) => {

  try {

    const {

      username,

      password

    } = req.body

    const user = await User.findOne({

      username,

      password

    })

    if (!user) {

      return res.json({

        success: false,

        message: 'Invalid Credentials'

      })

    }

    res.json({

      success: true,

      user

    })

  }

  catch (error) {

    console.log(error)

    res.json({

      success: false,

      message: 'Server Error'

    })

  }

})

// GET USERS

app.get('/users', async (req, res) => {

  try {

    const users = await User.find()

    res.json(users)

  }

  catch (error) {

    console.log(error)

    res.status(500).json({

      message: 'Server Error'

    })

  }

})

// ADD USER

app.post('/add-user', async (req, res) => {

  try {

    const {

      username,

      email,

      password,

      role

    } = req.body

    const existingUser = await User.findOne({

      email

    })

    if (existingUser) {

      return res.json({

        success: false,

        message: 'Email already exists'

      })

    }

    const newUser = new User({

      username,

      email,

      password,

      role

    })

    await newUser.save()

    res.json({

      success: true,

      message: 'User Added'

    })

  }

  catch (error) {

    console.log(error)

    res.status(500).json({

      message: 'Server Error'

    })

  }

})

// UPDATE USER

app.put('/update-user/:id', async (req, res) => {

  try {

    const {

      username,

      email,

      password,

      role

    } = req.body

    await User.findByIdAndUpdate(

      req.params.id,

      {

        username,

        email,

        password,

        role

      }

    )

    res.json({

      success: true,

      message: 'User Updated'

    })

  }

  catch (error) {

    console.log(error)

    res.status(500).json({

      message: 'Server Error'

    })

  }

})

// DELETE USER

app.delete('/delete-user/:id', async (req, res) => {

  try {

    await User.findByIdAndDelete(

      req.params.id

    )

    res.json({

      success: true,

      message: 'User Deleted'

    })

  }

  catch (error) {

    console.log(error)

    res.status(500).json({

      message: 'Server Error'

    })

  }

})

// GET PLACES

app.get('/places', async (req, res) => {

  try {

    const places = await Place.find()

    res.json(places)

  }

  catch (error) {

    console.log(error)

    res.status(500).json({

      message: 'Server Error'

    })

  }

})

// GET HOTELS

app.get('/hotels', async (req, res) => {

  try {

    const hotels = await Hotel.find()

    res.json(hotels)

  }

  catch (error) {

    console.log(error)

    res.status(500).json({

      message: 'Server Error'

    })

  }

})

// ADD PLACE

app.post('/add-place', async (req, res) => {

  try {

    const {

      title,

      country,

      mood,

      image,

      map,

      hotelMode

    } = req.body

    const newPlace = new Place({

      title,

      country,

      mood,

      image,

      map

    })

    await newPlace.save()

    // AI GENERATED HOTELS

    if (hotelMode === 'ai') {

      const hotelImages = [

        'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop',

        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop',

        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop',

        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop'

      ]

      const hotelNames = [

        'Grand Palace Hotel',

        'Royal Horizon Resort',

        'Luxury Pearl Hotel',

        'Elite Skyline Resort'

      ]

      for (let i = 0; i < 4; i++) {

        let hotelPrice = ''

        if (country === 'UAE') {

          hotelPrice =
            `${900 + i * 300} AED`

        }

        else if (country === 'Qatar') {

          hotelPrice =
            `${700 + i * 250} QAR`

        }

        else {

          hotelPrice =
            `${150 + i * 80} OMR`

        }

        await Hotel.create({

          hotelName:

            hotelNames[i],

          country,

          nearPlace: title,

          rating:

            (
              4 +
              Math.random()
            ).toFixed(1),

          distance:

            `${i + 1} km`,

          price:

            hotelPrice,

          image:

            hotelImages[i],

          map:

            `https://maps.google.com/?q=${title}+hotel`

        })

      }

    }

    res.json({

      success: true,

      message:

        hotelMode === 'ai'

        ?

        'Place and AI hotels added successfully'

        :

        'Place added successfully'

    })

  }

  catch (error) {

    console.log(error)

    res.status(500).json({

      message: 'Server Error'

    })

  }

})

// UPDATE PLACE

app.put('/update-place/:id', async (req, res) => {

  try {

    const {

      title,

      country,

      mood,

      image,

      map

    } = req.body

    await Place.findByIdAndUpdate(

      req.params.id,

      {

        title,

        country,

        mood,

        image,

        map

      }

    )

    res.json({

      success: true,

      message: 'Place Updated'

    })

  }

  catch (error) {

    console.log(error)

    res.status(500).json({

      message: 'Server Error'

    })

  }

})

// DELETE PLACE

app.delete('/delete-place/:id', async (req, res) => {

  try {

    await Place.findByIdAndDelete(

      req.params.id

    )

    res.json({

      success: true,

      message: 'Place Deleted'

    })

  }

  catch (error) {

    console.log(error)

    res.status(500).json({

      message: 'Server Error'

    })

  }

})

// ADD HOTEL

app.post('/add-hotel', async (req, res) => {

  try {

    const {

      hotelName,

      country,

      nearPlace,

      rating,

      distance,

      price,

      image,

      map

    } = req.body

    const newHotel = new Hotel({

      hotelName,

      country,

      nearPlace,

      rating,

      distance,

      price,

      image,

      map

    })

    await newHotel.save()

    res.json({

      success: true,

      message: 'Hotel Added'

    })

  }

  catch (error) {

    console.log(error)

    res.status(500).json({

      message: 'Server Error'

    })

  }

})

// UPDATE HOTEL

app.put('/update-hotel/:id', async (req, res) => {

  try {

    const {

      hotelName,

      country,

      nearPlace,

      rating,

      distance,

      price,

      image,

      map

    } = req.body

    await Hotel.findByIdAndUpdate(

      req.params.id,

      {

        hotelName,

        country,

        nearPlace,

        rating,

        distance,

        price,

        image,

        map

      }

    )

    res.json({

      success: true,

      message: 'Hotel Updated'

    })

  }

  catch (error) {

    console.log(error)

    res.status(500).json({

      message: 'Server Error'

    })

  }

})

// DELETE HOTEL

app.delete('/delete-hotel/:id', async (req, res) => {

  try {

    await Hotel.findByIdAndDelete(

      req.params.id

    )

    res.json({

      success: true,

      message: 'Hotel Deleted'

    })

  }

  catch (error) {

    console.log(error)

    res.status(500).json({

      message: 'Server Error'

    })

  }

})

// SERVER

app.listen(5000, () => {

  console.log(

    'Server running on port 5000'

  )

})