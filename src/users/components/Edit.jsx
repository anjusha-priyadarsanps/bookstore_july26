import { faPen, faPenToSquare, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { useEffect } from 'react'
import axiosInstance from '../../api/axiosInstance'
import { toast } from 'react-toastify'
import { userUpdateAPI } from '../../services/allApi'
import { useNavigate } from 'react-router-dom'


function Edit() {
  const [modalStatus, setModalStatus] = useState(false)
  const [userDetails, setUserDetails] = useState({ id: "", username: "", password: "", cPassword: "", bio: ",picture:" })
  const [existingDp, setExistingDp] = useState("")
  const [preview, setPreview] = useState("")
  const [passrdMatch, setPassordMatch] = useState(true)
  const [imageFile, setImgFile] = useState(false)
  // console.log(preview);
  // console.log(userDetails);
  const navigate = useNavigate()



  useEffect(() => {
    if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))
      setUserDetails({ ...userDetails, id: user._id, username: user.username, bio: user.bio })
      setExistingDp(user?.picture)
    }
  }, [])

  const handleFileUpload = (e) => {
    const imageFile = e.target.files[0]
    if (imageFile.type.startsWith("image/")) {
      setUserDetails({ ...userDetails, picture: e.target.files[0] })
      setPreview(URL.createObjectURL(e.target.files[0]))
      setImgFile(true)

    }
    else {
      setImgFile(false)

    }





  }
  const checkPaswdMatch = (data) => {

    setUserDetails({ ...userDetails, cPassword: data })
    userDetails.password == data ? setPassordMatch(true) : setPassordMatch(false)

  }
  const resetProfileForm = () => {
    const user = JSON.parse(sessionStorage.getItem("user"))
    setUserDetails({ id: user._id, username: user.username, bio: user.bio, picture: "", password: "", cPassword: "" })
    setExistingDp(user?.picture)
    setPreview("")
    setPassordMatch(true)
    setImgFile(false)


  }
  const handleUpdate = async () => {
    const { id, username, password, cPassword, bio, picture } = userDetails
    if (username) {

      // api call
      const reqBody = new FormData()
      for (let key in userDetails) {
        if (key != 'picture') {
          reqBody.append(key, userDetails[key])
        }
        else {

          preview ? reqBody.append("picture", picture) : reqBody.append("picture", existingDp)

        }


      }
      const res = await userUpdateAPI(id, reqBody)
      console.log(res);
      if (res.status == 200) {
        if (res.data.message) {
          sessionStorage.clear()
          setTimeout(() => {
            navigate('/login')
          }, 2500);
        }

        toast.success("Profile updated successfully")
        setModalStatus(false)

      }


    }
    else {
      toast.warning("username required")
    }
  }

  return (
    <>

      <button onClick={() => setModalStatus(true)} className='text-xl rounded bg-blue-900 text-white p-2'><FontAwesomeIcon icon={faPenToSquare} /> EDIT</button>
      {/* modal */}
      {
        modalStatus &&
        <div className='relative z-10'>
          <div className='bg-gray-500/75 fixed inset-0'>

            <div className='flex items-center justify-center min-h-screen'>
              <div style={{ height: '450px', width: '600px' }} className='bg-white rounded-2xl '>
                {/* modal header */}
                <div className='bg-black fixes -10 text-white flex items-center justify-between p-2'>
                  <h1>User Details</h1>
                  <button onClick={() => setModalStatus(false)}><FontAwesomeIcon icon={faXmark} /></button>

                </div>
                {/* modal body */}
                <div className='rounded bg-blue-200  p-5 flex justify-center items-center flex-col'>
                  <input onChange={(e) => handleFileUpload(e)} type="file" id='userpic' className='hidden' />
                  <label htmlFor="userpic">
                    {
                      existingDp == "" ?
                        <img src={preview ? preview : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxSMMifdPzMYfdkDZaKyT0sTbwIBY5WcFuw0NUqHkgoQ&s=10"} style={{ height: '100px', width: '100px', borderRadius: '50%' }} alt="" />
                        :
                        existingDp?.startsWith("https://lh3.googleusercontent.com") ?
                          <img src={preview ? preview : existingDp} style={{ height: '100px', width: '100px', borderRadius: '50%' }} alt="" />
                          :
                          <img src={preview ? preview : `${axiosInstance.defaults.baseURL}/uploads/${existingDp}`} style={{ height: '100px', width: '100px', borderRadius: '50%' }} alt="" />
                    }
                  </label>
                  <FontAwesomeIcon icon={faPen} className='bg-yellow-400 p-1 text-white' style={{ marginLeft: '50px', marginTop: '-25px' }} />
                  {
                    !imageFile && <div className='text-amber-700 mt-3 text-sm'>*Only upload Image files</div>
                  }
                  <div className='w-full mt-3'>
                    <input value={userDetails.username} onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} type="text" placeholder='username' className='bg-white p-2 w-full rounded' />

                  </div>
                  <div className='w-full mt-3'>
                    <input value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} type="password" placeholder='New password' className='bg-white p-2 w-full rounded' />

                  </div>
                  <div className='w-full mt-3'>
                    <input value={userDetails.cPassword} onChange={(e) => checkPaswdMatch(e.target.value)} type="password" placeholder='confirm password' className='bg-white p-2 w-full rounded' />

                  </div>
                  {
                    !passrdMatch &&
                    <div className='text-yellow-700'>
                      password and confirm password must be same
                    </div>
                  }
                  <div className='w-full mt-3'>
                    <input value={userDetails.bio} onChange={(e) => setUserDetails({ ...userDetails, bio: e.target.value })} type="text" placeholder='bio' className='bg-white p-2 w-full rounded' />

                  </div>

                </div>
                {/* modal footer */}
                <div className='bg-gray-200 p-3 w-full flex justify-end'>
                  <button type='button' className='bg-yellow-600 text-white rounded py-2 px-3' onClick={resetProfileForm}>RESET</button>
                  <button type='button' className='bg-green-600 text-white rounded py-2 px-3 ms-3' onClick={handleUpdate}>UPDATE</button>

                </div>

              </div>

            </div>

          </div>


        </div>
      }



    </>
  )
}

export default Edit