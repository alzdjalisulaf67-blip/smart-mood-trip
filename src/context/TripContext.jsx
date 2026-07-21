import { createContext, useState } from 'react'

export const TripContext = createContext()

function TripProvider({ children }) {

  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState('')

  const [mood, setMood] = useState('')
  const [budget, setBudget] = useState('')
  const [destination, setDestination] = useState('')

  const [favorites, setFavorites] = useState([])

  return (

    <TripContext.Provider
      value={{

        userName,
        setUserName,

        email,
        setEmail,

        mood,
        setMood,

        budget,
        setBudget,

        destination,
        setDestination,

        favorites,
        setFavorites

      }}
    >

      {children}

    </TripContext.Provider>

  )

}

export default TripProvider