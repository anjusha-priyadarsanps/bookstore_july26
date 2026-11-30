import React from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom'

function Paymentfail() {
    return (
        <>
            <UserHeader />
            <div className=' container min-h-screen flex justify-center items-center'>
                <div className="md:grid grid-cols-2 px-20 justify-center items-center gap-10 my-10">
                    <div>
                        <h1 className="text-blue-500 md: text-4x1 font-bold">Sorry!!! Payment is Declined</h1 >
                        <p className="text-2x1 my-10"> We Applologize the inconvience caused and aprpreciate your visit to Bookstore</p >

                        <Link to={'/all-books'}
                            className='flex items-center bg-blue-700 w-60 p-2 text-white
                    font-bold'>Explore More Books...</Link>

                    </div >
                    <div className="flex justify-center items-center">
                        <img src="https://i.pinimg.com/originals/9d/16/7e/9d167e72839894c971c90f60ab00d916.gif"
                            alt="failed" />

                    </div >

                </div >

            </div >
            <Footer />
        </>
    )
}

export default Paymentfail