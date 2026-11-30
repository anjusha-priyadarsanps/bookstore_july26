import React, { useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera, faEye, faXmark } from '@fortawesome/free-solid-svg-icons'
import { paymentAPI, viewBookAPI } from '../../services/allApi'
import { Link, useParams } from 'react-router-dom'
import axiosInstance from '../../api/axiosInstance'



function ViewBook() {

  const [book, setBook] = useState({})
  const { id } = useParams()
  const [modalStatus, setModalStatus] = useState(false)

  useEffect(() => {
    getBokkdetails()
  }, [])

  const getBokkdetails = async () => {
    const res = await viewBookAPI(id)
    console.log(res);
    setBook(res.data)

  }

  const makePayment=async()=>{
   const res= await paymentAPI(id)
   console.log(res);
   if(res.status==200){
    const{checkoutUrl}=res.data
    window.location.href=checkoutUrl
   }

  }
  return (
    <>
      <UserHeader />
      <div className='m-5'>
        <div className='border p-5 shadow border-gray-200'>
          <div className='md:grid grid-cols-4  gap-5'>
            <div className='col-span-1'>
              <img className='w-full' src={book?.imgUrl} alt="" />

            </div>
            <div className='col-span-3'>
              <div className='flex justify-between'>
                <h1 className='text-xl font-bold'>{book?.title}</h1>
                <button className='text-gray-500' onClick={() => setModalStatus(true)} ><FontAwesomeIcon icon={faEye} /></button>

              </div>
              <p className='my-3 text-blue-700'>-{book?.author}</p>
              <div className="md:grid grid-cols-3 gap-5 my-10">
                <p className='font-bold'>Publisher:{book?.publisher}</p>
                <p className='font-bold'>Languages:{book?.language}</p>
                <p className='font-bold'>No::of Pages:{book?.pages}</p>
                <p className='font-bold'>Seller Mail:{book?.sellerMail}</p>
                <p className='font-bold'>Real Price:{book?.price}</p>
                <p className='font-bold'>ISBN:{book?.isbn}</p>
              </div>
              <div className='md:my-10 my-4'>
                <p className=' text-lg'>{book?.abstract}</p>

              </div>
              <div className='flex justify-end'>
                <Link to={'/all-books'} className='bg-blue-800 p-2 rounded text-white'>Back</Link>
                <button onClick={makePayment} className='bg-green-800 ms-3 p-2 rounded text-white'>Buy @ {book?.discountPrice}</button>

              </div>


            </div>

          </div>

        </div>

      </div>
      {
        modalStatus &&
        <div className='relative z-10'>
          <div className='bg-gray-500/75 fixed inset-0'>

            <div className='flex items-center justify-center min-h-screen'>
              <div style={{ height: '450px', width: '800px' }} className='bg-white rounded-2xl '>
                {/* modal header */}
                <div className='bg-black fixes -10 text-white flex items-center justify-between p-2'>
                  <h1>Book Images</h1>
                  <button onClick={() => setModalStatus(false)}><FontAwesomeIcon icon={faXmark} /></button>

                </div>
                {/* modal body */}
                <div className='p-5'>
                  <p className='text-blue-500'> <FontAwesomeIcon icon={faCamera} />Camera clicks of the book </p>
                  <div className='flex my-4 flex-wrap'>
                    {/* duplicate image */}
                    {
                      book?.uploadImages?.map(img => (
                        <img className='md:w-50 w-25 me-2 ' src={`${axiosInstance.defaults.baseURL}/uploads/${img}`} alt="" />
                      ))
                    }

                  </div>

                </div>


              </div>

            </div>

          </div>


        </div>
      }

      <Footer />
    </>
  )
}

export default ViewBook