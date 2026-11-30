import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { routerContext } from '../contextAPI/RouterGuardContext'


function Pnf() {
  const { role } = useContext(routerContext)
  const navigate = useNavigate()
  const backToHome = () => {

    if (role == 'admin') {
      navigate('/dashboard')

    }
    else {
      navigate('/')

    }

  }
  return (
    <div className='min-h-screen flex justify-center items-center flex-col'>
      <img className='w-50' src="https://solvative.com/assets/imgs/template/robo.gif" alt="" />
      <p>Oh No!</p>
      <h3 className='text-2xl font-bold'>Look Like You're Lost</h3>
      <p>The Pgge You are looking for is not available</p>
      <button onClick={backToHome} className='bg-black mt-5 px-3 py-2 text-white'>Home</button>

    </div>
  )
}

export default Pnf