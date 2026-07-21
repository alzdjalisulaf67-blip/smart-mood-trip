import {

  BrowserRouter,

  Routes,

  Route

} from 'react-router-dom'

import Home from './pages/Home'

import Country from './pages/Country'

import Mood from './pages/Mood'

import MoodDetails from './pages/MoodDetails'

import Budget from './pages/Budget'

import Loading from './pages/Loading'

import Recommendations from './pages/Recommendations'

import PlaceDetails from './pages/PlaceDetails'

import Favorites from './pages/Favorites'

import Profile from './pages/Profile'

import Login from './pages/Login'

import Register from './pages/Register'

import Admin from './pages/Admin'

import PlacesManagement from './pages/PlacesManagement'

import UsersManagement from './pages/UsersManagement'

import HotelsManagement from './pages/HotelsManagement'

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/country"
          element={<Country />}
        />

        <Route
          path="/mood"
          element={<Mood />}
        />

        <Route
          path="/mood-details"
          element={<MoodDetails />}
        />

        <Route
          path="/budget"
          element={<Budget />}
        />

        <Route
          path="/loading"
          element={<Loading />}
        />

        <Route
          path="/recommendations"
          element={<Recommendations />}
        />

        <Route
          path="/place/:title"
          element={<PlaceDetails />}
        />

        <Route
          path="/saved"
          element={<Favorites />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/admin"
          element={<Admin />}
        />

        <Route
          path="/places-management"
          element={<PlacesManagement />}
        />

        <Route
          path="/hotels-management"
          element={<HotelsManagement />}
        />

        <Route
          path="/users-management"
          element={<UsersManagement />}
        />

      </Routes>

    </BrowserRouter>

  )

}

export default App