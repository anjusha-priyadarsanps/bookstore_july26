import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext } from 'react'
import { faRightToBracket, faUser } from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom'
import { routerContext } from '../../contextAPI/RouterGuardContext'

function AdminHeader() {
const navigate=useNavigate()
      const { setRole, setIsAuthorized } = useContext(routerContext)

  const logout=()=>{
    sessionStorage.clear()
    navigate('/')
    setIsAuthorized(false)
    setRole('')

  }
  return (
    <>
      <div className='grid  grid-cols-3 p-3'>

        <div className='flex items-center'>
          {/* logo */}
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf00Kls54_TwxzX9KhkkjFVBUpOG3Xy38JuAmpsi0m0Cep_pTn7Bm16DE&s=10" width={'80px'} alt="" />
          {/* heading */}
          <h1 className='text-3xl font-bold ms-2 '>Bookstore</h1>
        </div>
        <div className='md:flex items-center justify-center hidden'>

        </div>
        {/* logout block */}
        <div className='md:flex items-center justify-end hidden'>

          <button onClick={logout} className='text-xl border rounded p-2'> <FontAwesomeIcon icon={faRightToBracket} /> Logout</button>


        </div>

      </div>
      <nav className='w-full p-3 text-white bg-black'>
        <marquee behavior="" direction="">Welcome, Admin! You're all set to manage and monitor the system. Let’s get to work!</marquee>

      </nav>

    </>
  )
}

export default AdminHeader