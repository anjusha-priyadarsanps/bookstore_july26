import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import Sidebar from '../components/Sidebar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPen } from '@fortawesome/free-solid-svg-icons'
import axiosInstance from '../../api/axiosInstance'
import {adminUpdateAPI} from '../../services/allApi'
import { toast } from 'react-toastify'


function Settings() {
  const [userDetails, setUserDetails] = useState({ id: "", username: "", password: "", cPassword: "", picture: " " })
  console.log(userDetails);
  const [imageFile, setImgFile] = useState(false)
  const [passrdMatch, setPassordMatch] = useState(true)
  const [existingDp, setExistingDp] = useState("")
  const [preview, setPreview] = useState("")
  const [updateStatus,setUpdateStatus]=useState(false)

  useEffect(() => {
    if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))
      setUserDetails({ ...userDetails, id: user._id, username: user.username })
      setExistingDp(user?.picture)
    }
  }, [updateStatus])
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
  const resetProfileForm = () => {
    const user = JSON.parse(sessionStorage.getItem("user"))
    setUserDetails({ id: user._id, username: user.username, picture: "", password: "", cPassword: "" })
    setExistingDp(user?.picture)
    setPreview("")
    setPassordMatch(true)
    setImgFile(false)


  }
  const checkPaswdMatch = (data) => {

    setUserDetails({ ...userDetails, cPassword: data })
    userDetails.password == data ? setPassordMatch(true) : setPassordMatch(false)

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
      const res = await adminUpdateAPI(id, reqBody)
      console.log(res);
      if (res.status == 200) {

        sessionStorage.setItem("user",JSON.stringify(res.data))
        setUpdateStatus(true)
        if (res.data.message) {
          sessionStorage.clear()
          setTimeout(() => {
            navigate('/login')
          }, 2500);
        }

        toast.success("Profile updated successfully")
    

      }


    }
    else {
      toast.warning("username required")
    }
  }



  return (
    <>
      <AdminHeader />
      <div className="grid grid-cols-5">
        <div className="col-span-1">
          <Sidebar updateStatus={updateStatus} />
        </div>
        <div className="col-span-4 p-5">
          <div className='md:grid grid-cols-2 gap-x-5'>
            <div>
              <p className='text-justify'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Explicabo eligendi nisi possimus, perferendis nihil ipsam neque aspernatur rerum quam voluptatum, molestiae quibusdam. Amet itaque consequuntur dolor dignissimos accusamus, quod hic!quam voluptatum, molestiae quibusdam. Amet itaque consequuntur dolor dignissimos accusamus, quod hic!</p>
              <br />
              <p className='text-justify'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Explicabo eligendi nisi possimus, perferendis nihil ipsam neque aspernatur rerum quam voluptatum, molestiae quibusdam. Amet itaque consequuntur dolor dignissimos accusamus, quod hic!</p>
              quam voluptatum, molestiae quibusdam. Amet itaque consequuntur dolor dignissimos accusamus, quod hic!
            </div>
            <div className='rounded bg-blue-100 p-5 flex flex-col justify-center items-center'>
              <input onChange={(e) => handleFileUpload(e)} type="file" id='adminpic' className='hidden' />

              <label htmlFor="adminpic" className='relative'>
                {
                  existingDp == "" ?
                    <img src={preview ? preview : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxSMMifdPzMYfdkDZaKyT0sTbwIBY5WcFuw0NUqHkgoQ&s=10"} style={{ height: '100px', width: '100px', borderRadius: '50%' }} alt="" />
                    :

                    <img src={preview ? preview : `${axiosInstance.defaults.baseURL}/uploads/${existingDp}`} style={{ height: '100px', width: '100px', borderRadius: '50%' }} alt="" />
                }




                <FontAwesomeIcon icon={faPen} className='bg-yellow-500 p-2 absolute text-white rounded' style={{ marginLeft: '60px', marginTop: '-30px' }} />
                {
                  !imageFile && <div className='text-amber-700 mt-3 text-sm'>*Only upload Image files</div>
                }
              </label>-
              <div className="w-full my-3">
                <input value={userDetails.username} onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} className='p-2 bg-white border border-gray-200 text-blavk w-full rounded placeholder-gray-600' type="text" placeholder='User Name' />

              </div>
              <div className="w-full mb-3">
                <input value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} className='p-2 bg-white border border-gray-200 text-blavk w-full rounded placeholder-gray-600' type="password" placeholder='Password' />
              </div>
              <div className="w-full mb-3">
                <input value={userDetails.cPassword} onChange={(e) => checkPaswdMatch(e.target.value)} className='p-2 bg-white border border-gray-200 text-blavk w-full rounded placeholder-gray-600' type="password" placeholder='Confirm Password' />
                {
                  !passrdMatch &&
                  <div className='text-yellow-700'>
                    password and confirm password must be same
                  </div>
                }
              </div>
              <div>
                <button className='bg-yellow-500 font-bold text-white p-2 rounded me-2 w-50' onClick={resetProfileForm} >RESET</button>
                <button className='bg-green-700 font-bold text-white p-2 rounded me-2 w-50' onClick={handleUpdate} >UPDATE</button>
              </div>


            </div>

          </div>
        </div>

      </div>
    </>
  )
}

export default Settings