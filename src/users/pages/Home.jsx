import React, { useContext, useEffect, useState } from 'react'
import UserHeader from '../components/UserHeader'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router-dom'
import { homeBookAPI } from '../../services/allApi'
import { searchContext } from '../../contextAPI/ShreContext'
import { toast } from 'react-toastify'


function Home() {

    const [homeBooks, setHomeBooks] = useState([])
    const { searchKey, setSearchKey } = useContext(searchContext)
    const navigate = useNavigate()
    useEffect(() => {
        homeBook()
    }, [])


    const homeBook = async () => {
        const res = await homeBookAPI()
        console.log(res);
        if (res.status == 200) {
            setHomeBooks(res.data)

        }
    }

    const handleSearch = () => {
        if (!searchKey) {
            toast.warning("enter book title ")

        }
        else if (!sessionStorage.getItem("token")) {
            toast.warning("please login")
            setTimeout(() => {
                navigate("/login")

            }, 2000);

        }
        else if(searchKey&& sessionStorage.getItem("token")){
             navigate("/all-books")

        }
        else{
            toast.error("something went wrong")
        }

    }
    return (
        <>
            <UserHeader />

            {/* landing */}
            <div style={{ height: '470px' }} className='flex justify-center items-center flex-col bg-[url(/bk.avif)] bg-cover bg-center text-white'>
                <div style={{ height: '470px', backgroundColor: 'rgba(0,0,0,0.5)' }} className='w-full flex justify-center items-center flex-col'>
                    <h1 className='text-6xl font-bold' style={{ fontFamily: 'Dancing Script' }}>Wonderful Gifts</h1>
                    <p className='text-xl mt-5'>Give your family and friends a book</p>
                    <div className='mt-8'>
                        <input onChange={(e) => setSearchKey(e.target.value)} type="text" placeholder='Search Book' className='bg-white rounded-2xl w-80 py-2 text-gray-600 placeholder:text-gray-500 placeholder:p-3' />
                        <FontAwesomeIcon onClick={handleSearch} icon={faMagnifyingGlass} className='text-gray-500' style={{ marginLeft: '-40px' }} />
                    </div>
                </div>

            </div>
            {/* arrivals */}

            <div className='p-5 flex flex-col items-center justify-center'>
                <h1 className='text-4xl font-bold'>NEW ARRIVALS</h1>
                <h1 className='mt-5 text-4xl' style={{ fontFamily: 'Dancing Script' }}>Explore Our Latest Collection</h1>
                <div className="md:grid grid-cols-4 gap-10 mt-5 w-full">

                    {
                        homeBooks?.length > 0 ?
                            homeBooks?.map(bk => (

                                <div className='border rounded shadow p-3 text-center' >
                                    <img src={bk?.imgUrl} alt="" style={{ height: '300px' }} className='w-full' />
                                    <h3 className='text-blue-900 font-bold mt-3'>{bk?.author}</h3>
                                    <h3>{bk?.title}</h3>
                                    <h5>{bk?.price}</h5>


                                </div>
                            ))
                            :
                            <p className='text-center font-bold my-5'>Loading...</p>
                    }

                </div>
                <Link to={'/all-books'} className='bg-blue-800 text-white rounded my-5 p-2'>EXPLORE MORE...</Link>
            </div>
            {/* testimony */}
            <section className='md:px-20 flex flex-col justify-center items-center my-5'>
                <h1 className='text-4xl font-bold'>TESTIMONIALS</h1>
                <h1 className='mt-5 text-4xl' style={{ fontFamily: 'Dancing Script' }}>See What Others Are Saying</h1>
                <div className='flex items-center justify-center flex-col my-5'>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn9zilY2Yu2hc19pDZFxgWDTUDy5DId7ITqA&s" alt="" width={'100px'} style={{ borderRadius: '50%' }} />
                    <h4 className='font-bold my-2'>Theresa Joseph</h4>
                    <p className='text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi odio ipsum cumque magnam aliquam exercitationem corrupti sed, vitae, quisquam labore quos voluptas dolorem unde inventore dolore nihil numquam alias maxime.
                        Culpa earum molestias obcaecati quis magnam vero illo animi repudiandae et, distinctio dignissimos quam perferendis eveniet commodi, aliquid, eum voluptas fuga atque aperiam corporis iste eligendi consequuntur at. Dignissimos, nostrum!
                        Quos, commodi maiores! Nemo, sapiente. Dolor eligendi dignissimos aspernatur quasi quos facere quod molestias. Reiciendis eos, voluptate quae, ullam dolorem consequatur modi sed cupiditate, deserunt commodi quos maiores laborum nobis?</p>

                </div>

            </section>

            <Footer />
        </>

    )
}

export default Home