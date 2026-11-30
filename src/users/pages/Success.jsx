import React, { useEffect } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom'
import { verifypaymentAPI } from '../../services/allApi'


function Success() {

    useEffect(() => {
        verifyPayement()
    }, [])


    const verifyPayement = async () => {

        const sessionId = new URLSearchParams(window.location.search).get("session_id")
        //    console.log(sessionId);
        const result = await verifypaymentAPI({ sessionId })
        console.log(result);
        


    }
    return (
        <>
            <UserHeader />
            <div className='container min-h-screen flex justify-center items-center'>
                <div className="md:grid grid-cols-2 px-20 justify-center items-center my-10">
                    <div>
                        <h1 className="text-blue-500 md:text-4x1 font-bold">Congratulation!!!</h1 >
                        <p className="text-2x1 my-10"> Thank you for purchasing with BookStore.Hope you have a good time with us...</p >

                        <Link to={'/all-books'}
                            className='flex items-center bg-blue-700 w-60 p-2 text-white
                    font - bold'>Explore More Books...</Link>

                    </div >
                    <div className="flex justify-center items-center">
                        <img src="https://i.pinimg.com/originals/0d/e4/1a/0de41a3c5953fba1755ebd416ec109dd.gif"
                            alt="success" />

                    </div >

                </div >

            </div >
            <Footer />
        </>
    )
}

export default Success