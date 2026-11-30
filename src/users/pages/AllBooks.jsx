import React, { useContext, useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { allBookAPI } from '../../services/allApi'
import { searchContext } from '../../contextAPI/ShreContext'

function AllBooks() {
  const [listStatus, setListStatus] = useState(false)
  const [token, setToken] = useState("")
  const [books, setBooks] = useState([])
  const [dummybooks, setdummyBooks] = useState([])
    const { searchKey, setSearchKey } = useContext(searchContext)
// console.log(searchKey);

  const [categoryList, setCategoryList] = useState([])
  console.log(categoryList);

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    getBooks()
  }, [searchKey])
  const getBooks = async () => {

    const res = await allBookAPI(searchKey)
    console.log(res);
    if (res.status == 200) {
      setBooks(res.data)
      setdummyBooks(res.data)
      const tempCategoryList = res.data.map(bk => bk.category)
      console.log(tempCategoryList);
      setCategoryList([...new Set(tempCategoryList)])
    }

  }

  const filter=(cat)=>{
    if(cat!='all'){

      setBooks(dummybooks?.filter(bk=>bk.category==cat))

    }
    else{
      getBooks()
    }


  }
  return (
    <>
      <UserHeader />
      {
        token ?
          <>
            <div className='flex justify-center items-center flex-col my-5'>
              <h1 className='text-3xl font-bold'>COLLECTIONS</h1>
              <input value={searchKey} onChange={(e)=>setSearchKey(e.target.value)} type="text" className='p-2 border border-gray-500 rounded my-5  text-black w-00 placeholder-gray-600' placeholder='Search By Title' />

            </div>
            <div className='md:grid grid-cols-5 p-5 md:px-10 gap-5' >
              <div className='col-span-1'>
                <div className='flex justify-between items-center'>
                  <h1 className='text-2xl font-semibold'>Filter</h1>
                  <button onClick={() => setListStatus(!listStatus)} className='text-xl md:hidden'>
                    <FontAwesomeIcon icon={faBars} />

                  </button>
                </div>
                <div className={`mt-5  ${listStatus ? `block` : 'md:block hidden'}`}>
                  {
                    categoryList?.map(cat => (
                      <div>
                        <input onClick={()=>filter(cat)} type="radio" name="filter" id={cat} />
                        <label className='ms-3' htmlFor={cat}>{cat}</label>
                      </div>
                    ))
                  }
                  <div>
                    <input onClick={()=>filter('all')}  type="radio" name="filter" id='no-filter'/>
                    <label className='ms-3' htmlFor='no-filter' >No Filter</label>
                  </div>
                </div>

              </div>
              <div className='col-span-4 md:mt-0 mt-10'>

                <div className="md:grid grid-cols-4 gap-4">
                  {
                    books.length > 0 ?
                      books?.map(bk => (
                        <div hidden={bk.status=='Pending' || bk?.status=='Sold'} className='border rounded shadow p-3 text-center' >
                          <Link to={`/book/${bk?._id}/view`}>
                            <img src={bk?.imgUrl} alt="" style={{ height: '250px' }} className='w-full' />

                          </Link>              <h3 className='text-blue-900 font-bold mt-3'>{bk?.author}</h3>
                          <h3>{bk?.title}</h3>
                          <h5>{bk?.price}</h5>


                        </div>
                      ))
                      :
                      <p className='text-center'>No Books Found!</p>
                  }
                </div>

              </div>

            </div>
          </>
          :
          <div className='w-full h-screen flex justify-center items-center flex-col'>
            <img src="https://cdn-icons-gif.flaticon.com/17905/17905764.gif" width={200} alt="" />
            <p className='text-xl font-bold'>
              Please <Link className='text-blue-600 underline' to={'/login'}>Login</Link> to explore More...
            </p>
          </div>
      }

      <Footer />
    </>
  )
}

export default AllBooks