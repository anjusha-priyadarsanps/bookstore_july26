import React, { useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck, faCirclePlus, faPlus } from '@fortawesome/free-solid-svg-icons'
import Edit from '../components/Edit'
import axiosInstance from '../../api/axiosInstance'
import { toast } from 'react-toastify'
import { addBookAPI, deleteuserBookAPI, getAbstractAPI, userBookAPI, userBoughtrBookAPI } from '../../services/allApi'
import useDebounce from '../../hooks/useDebounce'


function Profile() {

  const [activeTab, setActiveTab] = useState(1)
  const [name, setName] = useState("")
  const [pic, setPic] = useState("")
  const [bio, setBio] = useState("")
  const [bookDetails, setBookDetails] = useState({
    title: "",
    author: "",
    pages: "",
    imgUrl: "",
    price: "",
    discountPrice: "",
    abstract: "",
    publisher: "",
    isbn: "",
    language: "",
    category: "",
    uploadImages: []

  })
  const [preview, setPreview] = useState("")
  const [previewList, setPreviewList] = useState([])
  const [userBooks, setuserBooks] = useState([])
  const [purchasedBooks, setpurchasedBooks] = useState([])
  const debouncedTitleSearch = useDebounce(bookDetails.title, 500)


  // console.log(bookDetails);
  useEffect(() => {

    if (debouncedTitleSearch) {
      generateAbstract()

    }

  }, [debouncedTitleSearch])


  useEffect(() => {

    if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))
      setName(user.username)
      setPic(user.picture)
      setBio(user.bio)
    }

  }, [])

  useEffect(() => {
    if (activeTab == 2) {
      getUserBooks()
    }
    else if (activeTab == 3) {
      getUserpurchasedBooks()
    }
  }, [activeTab])

  const generateAbstract = async () => {
    console.log(debouncedTitleSearch);

    const res = await getAbstractAPI({ title: debouncedTitleSearch })
    console.log(res);
    if(res.status==200)
    {
      setBookDetails({...bookDetails,abstract:res.data.content})
    }
  }

  const handleFileUpload = (e) => {
    const imageFile = e.target.files[0]
    setBookDetails({ ...bookDetails, uploadImages: [...bookDetails.uploadImages, imageFile] })
    const url = URL.createObjectURL(imageFile)
    setPreview(url)
    setPreviewList([...previewList, url])

  }
  const resetForm = () => {
    setBookDetails({
      title: "",
      author: "",
      pages: "",
      imgUrl: "",
      price: "",
      discountPrice: "",
      abstract: "",
      publisher: "",
      isbn: "",
      language: "",
      category: "",
      uploadImages: []

    })
    setPreview("")
    setPreviewList([])
  }
  const handleAddBook = async () => {
    const { title, author, pages, imgUrl, price, discountPrice, abstract, publisher, isbn, language, category, uploadImages } = bookDetails
    if (title && author && pages && imgUrl && price && discountPrice && abstract && publisher && isbn && language && category && uploadImages?.length) {
      const reqBody = new FormData()
      for (let key in bookDetails) {
        if (key != "uploadImages") {
          reqBody.append(key, bookDetails[key])
        }
        else {
          uploadImages?.forEach(imgFile => {
            reqBody.append("uploadImages", imgFile)
          })
        }

      }
      const res = await addBookAPI(reqBody)
      console.log(res);
      if (res.status == 201) {
        toast.success("Book Added Successfully")
        resetForm()
      }
      else {
        roat.error(res.respone)
      }
    }
    else {
      toast.warning("fill the fields completly")
    }
  }
  const getUserBooks = async () => {
    const res = await userBookAPI()
    // console.log(res);
    if (res.status == 200) {
      setuserBooks(res.data)
    }



  }
  const getUserpurchasedBooks = async () => {
    const res = await userBoughtrBookAPI()
    console.log(res);
    if (res.status == 200) {
      setpurchasedBooks(res.data)
    }



  }
  const removeBook = async (id) => {
    const res = await deleteuserBookAPI(id)
    if (res.status == 200) {
      getUserBooks()
    }

  }
  return (
    <>
      <UserHeader />
      <div style={{ height: '200px' }} className='bg-blue-950'></div>
      <div style={{ width: '200px', height: '200px', borderRadius: '50%', marginTop: '-130px', marginLeft: '70px' }} className='bg-white p-3'>
        <img style={{ width: '170px', height: '170px', borderRadius: '50%' }} src={pic == "" ? 'https://static.vecteezy.com/system/resources/previews/036/280/651/non_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg' : pic?.startsWith("https://lh3.googleusercontent.com") ? pic : `${axiosInstance.defaults.baseURL}/uploads/${pic}`} alt="" />

      </div>
      <div className='md:flex justify-between px-20 mt-5'>
        <div className='flex items-center'>
          <h1 className='font-bold md:text-3xl text-2xl'>{name}</h1>
          <FontAwesomeIcon className='text-blue-400 ms-3' icon={faCircleCheck} />
        </div>
        <div>
          {/* Edit */}
          <Edit />
        </div>
      </div>
      <div className='md:px-20 px-5 my-5 text-justify'>
        {bio}
      </div>
      <div className='md:px-40'>
        <div className='flex justify-center items-center my-15'>
          <p onClick={() => setActiveTab(1)} className={activeTab == 1 ? 'text-blue-700 p-4 cursor-pointer border-l border-t border-r border-gray-500' : 'p-4 cursor-pointer border-b border-gray-500'}>Sell books</p>

          <p onClick={() => setActiveTab(2)} className={activeTab == 2 ? 'text-blue-700 p-4 cursor-pointer border-l border-t border-r border-gray-500' : 'p-4 cursor-pointer border-b border-gray-500'}>Book Status</p>

          <p onClick={() => setActiveTab(3)} className={activeTab == 3 ? 'text-blue-700 p-4 cursor-pointer border-l border-t border-r border-gray-500' : 'p-4 cursor-pointer border-b border-gray-500'}>Purchase History</p>
        </div>
      </div>

      {/* contents */}

      {
        activeTab == 1 &&
        <div className='p-10 my-20 mx-15 bg-gray-200'>
          <div className='text-center text-3xl font-medium'>Book Details</div>
          <div className='md:grid grid-cols-2 mt-10 w-full'>
            <div className='mb-3 px-3'>
              <input value={bookDetails?.title} onChange={(e) => setBookDetails({ ...bookDetails, title: e.target.value })} type="text" placeholder='Title' className=' w-full p-2 rounded placeholder-gray-400  bg-white' />
            </div>
            <div className='mb-3 px-3'>
              <input value={bookDetails?.publisher} onChange={(e) => setBookDetails({ ...bookDetails, publisher: e.target.value })} type="text" placeholder='Publisher' className=' w-full p-2 rounded placeholder-gray-400  bg-white' />
            </div>
            <div className='mb-3 px-3'>
              <input value={bookDetails?.author} onChange={(e) => setBookDetails({ ...bookDetails, author: e.target.value })} type="text" placeholder='Author' className=' w-full p-2 rounded placeholder-gray-400  bg-white' />
            </div>
            <div className='mb-3 px-3'>
              <input value={bookDetails?.language} onChange={(e) => setBookDetails({ ...bookDetails, language: e.target.value })} type="text" placeholder='Language' className=' w-full p-2 rounded placeholder-gray-400  bg-white' />
            </div>
            <div className='mb-3 px-3'>
              <input value={bookDetails?.pages} onChange={(e) => setBookDetails({ ...bookDetails, pages: e.target.value })} type="text" placeholder='No:of Pages' className=' w-full p-2 rounded placeholder-gray-400  bg-white' />
            </div>
            <div className='mb-3 px-3'>
              <input value={bookDetails?.isbn} onChange={(e) => setBookDetails({ ...bookDetails, isbn: e.target.value })} type="text" placeholder='ISBN' className=' w-full p-2 rounded placeholder-gray-400  bg-white' />
            </div>
            <div className='mb-3 px-3'>
              <input value={bookDetails?.imgUrl} onChange={(e) => setBookDetails({ ...bookDetails, imgUrl: e.target.value })} type="text" placeholder='Image URL' className=' w-full p-2 rounded placeholder-gray-400  bg-white' />
            </div>
            <div className='mb-3 px-3'>
              <input value={bookDetails?.category} onChange={(e) => setBookDetails({ ...bookDetails, category: e.target.value })} type="text" placeholder='Category' className=' w-full p-2 rounded placeholder-gray-400  bg-white' />
            </div>
            <div className='mb-3 px-3'>
              <textarea value={bookDetails?.abstract} onChange={(e) => setBookDetails({ ...bookDetails, abstract: e.target.value })} placeholder='Abstract' className=' w-full p-2 rounded placeholder-gray-400  bg-white' name="" id=""></textarea>

            </div>
            <div className='mb-3 px-3'>
              <input value={bookDetails?.price} onChange={(e) => setBookDetails({ ...bookDetails, price: e.target.value })} type="text" placeholder='Price' className=' w-full p-2 rounded placeholder-gray-400  bg-white' />
            </div>
            <div className='mb-3 px-3'>
              <input value={bookDetails?.discountPrice} onChange={(e) => setBookDetails({ ...bookDetails, discountPrice: e.target.value })} type="text" placeholder='Discount Price' className=' w-full p-2 rounded placeholder-gray-400  bg-white' />
            </div>
            <div className='flex flex-col justify-center items-center  mb-3'>
              <div>
                <label htmlFor="bkimg">
                  <input onChange={(e) => handleFileUpload(e)} id='bkimg' type="file" className='hidden' />
                  <img src={preview ? preview : "https://cdn.pixabay.com/photo/2017/02/07/02/16/cloud-2044823_1280.png"} alt="" width={100} />
                </label>
              </div>
              {
                preview &&
                <div className='mt-5 flex'>
                  {
                    previewList?.map(imgUrl => (
                      <img src={imgUrl} alt="" width={70} height={70} className='mx-2' />

                    ))
                  }
                  {
                    previewList?.length < 3 &&
                    <label htmlFor="bkimg" className='mt-5 flex'>
                      <input onChange={(e) => handleFileUpload(e)} id='bkimg' type="file" className='hidden' />
                      <FontAwesomeIcon icon={faCirclePlus} className='text-3xl ms-2' />
                    </label>
                  }

                </div>
              }
              <div className='mt-5'>
                <button className='p-2 bg-yellow-500 mx-5 rounded text-white' onClick={handleAddBook}>UPLOAD</button>
                <button className='p-2 bg-gray-600 mx-5 rounded text-white' onClick={resetForm}>RESET</button>
              </div>




            </div>





          </div>


        </div>
      }
      {
        activeTab == 2 &&

        <div>
          {
            userBooks?.length > 0 ?

              userBooks?.map(bk => (
                <div className='p-5 rounded  mt-4 bg-gray-100'>
                  <div className='md:grid grid-cols-[3fr_1fr] items-center'>
                    <div className='px-4'>
                      <h1 className='text-2xl'>{bk?.title}</h1>
                      <h2 className='text-xl'>{bk?.author}</h2>
                      <h3 className='text-lg text-blue-600 '> {bk?.price}</h3>
                      <p className='text-justify mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore nam animi aut quos magni temporibus voluptas at, est fuga magnam facilis nihil itaque, recusandae iusto culpa rem sunt iste quisquam.</p>
                      <div className='flex mt-3'>
                        {
                          bk?.status == 'Pending' ?
                            <img width={'170px'} src="https://png.pngtree.com/png-clipart/20230806/original/pngtree-decision-pending-pending-award-order-vector-picture-image_9913728.png" alt="pending Icon" />
                            :
                            bk?.status == 'Approved' ?
                              <img width={'170px'} src="https://static.vecteezy.com/system/resources/previews/024/382/936/non_2x/approved-sign-with-checkmark-symbol-icon-label-stamp-green-round-design-transparent-background-free-png.png" alt="pending Icon" />
                              :
                              <img width={'170px'} src="https://png.pngtree.com/png-vector/20240331/ourmid/pngtree-sold-icon-design-vector-png-image_12250866.png" alt="pending Icon" />


                        }
                      </div>

                    </div>
                    <div className='px-4 mt-4 md:mt-0'>
                      <img src={bk?.imgUrl} height={'300px'} />
                      <div className='mt-4 flex justify-end'>
                        <button onClick={() => removeBook(bk?._id)} className='bg-red-700 text-white rounded p-2'>Delete</button>
                      </div>

                    </div>

                  </div>

                </div>

              ))

              :
              <p>No Book Uploaded Yet</p>
          }
        </div>
      }
      {
        activeTab == 3 &&
        <div>
          {
            purchasedBooks?.length > 0 ?

              purchasedBooks?.map(bk => (
                <div className='p-5 rounded  mt-4 bg-gray-100'>
                  <div className='md:grid grid-cols-[3fr_1fr] items-center'>
                    <div className='px-4'>
                      <h1 className='text-2xl'>{bk?.title}</h1>
                      <h2 className='text-xl'>{bk?.author}</h2>
                      <h3 className='text-lg text-blue-600 '> {bk?.price}</h3>
                      <p className='text-justify mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore nam animi aut quos magni temporibus voluptas at, est fuga magnam facilis nihil itaque, recusandae iusto culpa rem sunt iste quisquam.</p>
                      <div className='flex mt-3'>
                        {
                          bk?.status == 'Sold' &&

                          <img width={'170px'} src="https://png.pngtree.com/png-vector/20240331/ourmid/pngtree-sold-icon-design-vector-png-image_12250866.png" alt="pending Icon" />


                        }
                      </div>

                    </div>
                    <div className='px-4 mt-4 md:mt-0'>
                      <img src={bk?.imgUrl} height={'300px'} />

                    </div>

                  </div>

                </div>

              ))

              :
              <p className='text-center text-red-700 font-bold my-5'>No Book Purchased Yet</p>
          }
        </div>
      }
      <Footer />

    </>
  )
}

export default Profile