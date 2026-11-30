import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faBars, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useState } from 'react'
import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axiosInstance from '../../api/axiosInstance'
import { routerContext } from '../../contextAPI/RouterGuardContext'


function UserHeader() {
const navigate=useNavigate()
    const [listStatus, setListStatus] = useState(false)
      const { role, setRole, isAuthorized, setIsAuthorized } = useContext(routerContext)
    
    const [token, setToken] = useState("")
    const [userDp, setUserDp] = useState("")
    console.log(token, userDp);
    const [togleDropdown, setTogleDropdown] = useState(false)
    useEffect(() => {

        if (sessionStorage.getItem("token") && sessionStorage.getItem("user")) {
            setToken(sessionStorage.getItem("token"))
            const user = JSON.parse(sessionStorage.getItem("user"))
            setUserDp(user.picture)
        }


    }, [])

const logout=()=>{
    sessionStorage.clear()
    setToken("")
    setUserDp("")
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
                    <h1 className='text-3xl font-bold ms-2 md:hidden'>Bookstore</h1>
                </div>
                <div className='md:flex items-center justify-center hidden'>
                    <h1 className='text-3xl font-bold ms-2 '>Bookstore</h1>

                </div>
                {/* login block */}
                <div className='md:flex items-center justify-end hidden'>
                    <FontAwesomeIcon icon={faInstagram} className='text-2xl' />
                    <FontAwesomeIcon icon={faTwitter} className='text-2xl' />
                    <FontAwesomeIcon icon={faFacebook} className='text-2xl' />
                    {/* login block */}
                    {
                        !token ?
                            <Link to={'/login'} className='bg-black p-2 text-white rounded-xl font-bold ms-3 hover:bg-white  hover:text-black hover:border hover:border-black'>
                                <FontAwesomeIcon icon={faUser} /> Login
                            </Link>

                            :
                            <div className='relative'>
                                <button onClick={() => setTogleDropdown(!togleDropdown)}><img className='ms-3' src={userDp == "" ? 'https://static.vecteezy.com/system/resources/previews/036/280/651/non_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg' : userDp?.startsWith("https://lh3.googleusercontent.com")?userDp:`${axiosInstance.defaults.baseURL}/uploads/${userDp}`} alt="" style={{ width: '50px', height: '50px', borderRadius: '50%' }} /></button>
                                {
                                    togleDropdown &&
                                    <div className='py-5 px-10 rounded shadow-2xl absolute bg-white right-0 '>
                                        <Link to={'/profile/4'}>Profile</Link>
                                        <button className='cursor-pointer my-1' onClick={logout}>Logout</button>

                                    </div>
                                }

                            </div>
                    }

                </div>

            </div>
            <nav className='w-full p-3 text-white bg-black'>
                <div className='flex items-center justify-between md:hidden'>
                    {/* menu icon & login */}
                    <button onClick={() => setListStatus(!listStatus)}><FontAwesomeIcon icon={faBars} /></button>
                    <Link to={'/login'} className='border border-white rounded px-3 py-2 ms-3'>Login</Link>
                </div>
                <ul className={listStatus ? "flex flex-col" : 'md:flex justify-center items-center hidden'}>
                    <Link to={'/'} className='font-bold md:mx-4  mt-3 md:mt-0'>HOME</Link>
                    <Link to={'/all-books'} className='font-bold md:mx-4 mt-3 md:mt-0'>BOOKS</Link>
                    <Link to={'/contact'} className='font-bold md:mx-4  mt-3 md:mt-0'>CONTACT</Link>

                </ul>

            </nav>

        </>
    )
}

export default UserHeader