
import { faUser } from '@fortawesome/free-solid-svg-icons'
import './App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Home from './users/pages/Home'
import Profile from './users/pages/Profile'
import Dashboard from './admin/pages/Dashboard'
import Settings from './admin/pages/Settings'
import AllBooks from './users/pages/AllBooks'
import ViewBook from './users/pages/ViewBook'
import Contact from './users/pages/Contact'
import Resources from './admin/pages/Resources'
import { Route, Routes } from 'react-router-dom'
import Preloader from './components/Preloader'
import { useContext, useState } from 'react'
import Auth from './pages/Auth'
import Pnf from './pages/Pnf'
import { ToastContainer } from 'react-toastify';
import Paymentfail from './users/pages/Paymentfail'
import Success from './users/pages/Success'
import { routerContext } from './contextAPI/RouterGuardContext'


function App() {

  const [loading, setLoading] = useState(true)
  const { role, setRole, isAuthorized, setIsAuthorized } = useContext(routerContext)
  setTimeout(() => {
    setLoading(false)

  }, 2500);

  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={5000}

        closeOnClick={false}

        theme="colored"
      />
      <Routes>
        <Route path='/' element={loading ? <Preloader /> : <Home />} />
        <Route path='/register' element={<Auth insideRegister />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/all-books' element={<AllBooks />} />

        {
          role == 'user' &&
          <>
            <Route path='/book/:id/view' element={<ViewBook />} />
            <Route path='/profile/:id' element={<Profile />} />
            <Route path='/success' element={<Success />} />
            <Route path='/cancel' element={<Paymentfail />} />
          </>
        }
        {
          role=='admin' &&
          <>
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/resources' element={<Resources />} />
            <Route path='/setings' element={<Settings />} />
          </>
        }
        <Route path='/*' element={<Pnf />} />
      </Routes>

    </>
  )
}

export default App
