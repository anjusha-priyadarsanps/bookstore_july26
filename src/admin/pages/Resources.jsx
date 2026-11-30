import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import Sidebar from '../components/Sidebar'
import { Link } from 'react-router-dom'
import { adminBookAPI, alluserAPI, editBookStatusAPI } from '../../services/allApi'
import axiosInstance from '../../api/axiosInstance'


function Resources() {
  const [activeTab, setActiveTab] = useState(1)
  const [books, setBooks] = useState([])
  const [users, setUsers] = useState([])
  console.log(users);

  const allBooks = async () => {
    const res = await adminBookAPI("")
    console.log(res);
    if (res.status == 200) {
      setBooks(res.data)
    }

  }
  const getUsers = async () => {
    const res = await alluserAPI()
    setUsers(res.data)

  }
  useEffect(() => {

    if (activeTab == 1) {
      allBooks()
    }
    else if (activeTab == 2) {
      getUsers()
    }
  }, [activeTab])
  const updateBook = async (id) => {
    const res = await editBookStatusAPI(id)
    if (res.status == 200) {
      allBooks()
    }

  }



  return (
    <>
      <AdminHeader />
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-1">
          <Sidebar />
        </div>
        <div className="col-span-4">
          <h1 className='text-center my-4 font-bold text-xl'>All Resources</h1>
          <div className='md:px-40'>
            <div className='flex justify-center items-center my-15'>
              <p onClick={() => setActiveTab(1)} className={activeTab == 1 ? 'text-blue-700 p-4 cursor-pointer border-l border-t border-r border-gray-500' : 'p-4 cursor-pointer border-b border-gray-500'}> Book List</p>

              <p onClick={() => setActiveTab(2)} className={activeTab == 2 ? 'text-blue-700 p-4 cursor-pointer border-l border-t border-r border-gray-500' : 'p-4 cursor-pointer border-b border-gray-500'}>User List</p>

            </div>
          </div>
          {/* contents */}{
            activeTab == 1 &&
            <div className="md:grid grid-cols-4">
              {
                books?.length > 0 &&
                books?.map(bk => (
                  <div className='border rounded shadow p-3 text-center m-2' >
                    <Link to={`/book/${bk?._id}/view`}>
                      <img src={bk?.imgUrl} alt="" style={{ height: '250px' }} className='w-full' />

                    </Link>              <h3 className='text-blue-900 font-bold mt-3'>{bk?.author}</h3>
                    <h3>{bk?.title}</h3>
                    <h5>{bk?.price}</h5>
                    {
                    bk?.status == 'Pending' ?
                     <button onClick={() => updateBook(bk?._id)} className='bg-green-600 text-white rouded w-full p-2'>APPROVE</button>
                      :
                      <img src="https://png.pngtree.com/png-vector/20230105/ourmid/pngtree-d-green-check-mark-icon-in-round-isolated-transparent-background-tick-png-image_6552327.png" alt="" width={50} />
                    }


                  </div>
                ))
              }

            </div>
          }
          {
            activeTab == 2 &&
            <div className="md:grid grid-cols-3">
              {
                users?.length > 0 ?
                  users.map(user => (
                    <div className='border rounded shadow p-3 text-center bg-gray-300 m-2' >
                      <h6 className='text-red-600 font-bold'>ID:{user?._id}</h6>
                      <div className="flex items-center justify-evenly">
                        <img style={{ width: '100px', height: '100px', borderRadius: '50%' }} src={user.picture == "" ? 'https://static.vecteezy.com/system/resources/previews/036/280/651/non_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg' : user.picture?.startsWith("https://lh3.googleusercontent.com") ? user.picture : `${axiosInstance.defaults.baseURL}/uploads/${user.picture}`} alt="" />
                        <div>
                          <h3>Name:{user?.username}</h3>
                          <h3>Email{user?.email}</h3>
                        </div>
                      </div>

                    </div>
                  ))


                  :
                  <p>User not found</p>
              }

            </div>
          }

        </div>

      </div>
    </>
  )
}

export default Resources