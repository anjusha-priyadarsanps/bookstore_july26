import { faBook, faGear, faHome } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axiosInstance from '../../api/axiosInstance'


function Sidebar({updateStatus}) {
  const [name, setName] = useState("")
  const [pic, setPic] = useState("")
  useEffect(() => {

    if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))
      setName(user.username)
      setPic(user.picture)
    }

  }, [updateStatus])
  return (
    <>
      <div className='bg-blue-300 min-h-screen flex  items-center flex-col'>
        <img style={{ width: '100px', height: '100px', borderRadius: '50%' }} src={pic == "" ? 'https://static.vecteezy.com/system/resources/previews/036/280/651/non_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg' : `${axiosInstance.defaults.baseURL}/uploads/${pic}`} alt="" className='mt-10' />
        <h1 className='mt-4 font-bold'>{name}</h1>
        <div className='mt-5'>
          <div className='mt-3'>
            <Link to={'/dashboard'} className='text-lg'><FontAwesomeIcon icon={faHome} /> Home</Link>

          </div>
          <div className='mt-3'>
            <Link to={'/resources'} className='text-lg'><FontAwesomeIcon icon={faBook} /> All Books</Link>

          </div>
          <div className='mt-3'>
            <Link to={'/setings'} className='text-lg'><FontAwesomeIcon icon={faGear} /> Settings</Link>

          </div>


        </div>

      </div>

    </>
  )
}

export default Sidebar