import { faEye, faEyeSlash, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { googleloginAPI, loginAPI, registerAPI } from '../services/allApi'
import { toast } from 'react-toastify'
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { routerContext } from '../contextAPI/RouterGuardContext'

function Auth({ insideRegister }) {
  const [showPassword, setShowPassword] = useState(false)
  const { role, setRole, isAuthorized, setIsAuthorized } = useContext(routerContext)

  const naviagate = useNavigate()
  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: ""
    },
    validationSchema: Yup.object({
      username: insideRegister ? Yup.string().min(3, "must be atleast 3 characters").required("required") : Yup.string(),
      email: Yup.string().email("Invalid Email").required("required"),
      password: Yup.string().required("required")
    }),
    onSubmit: (values, { resetForm }) => {
      // console.log(values);
      if (insideRegister) {
        console.log("register api");
        handleRegister(values)

      }
      else {
        console.log("login api");
        handleLogin(values)

      }
      resetForm()
    }

  })

  const handleRegister = async (userData) => {

    const res = await registerAPI(userData)
    console.log(res);
    if (res.status == 200) {
      toast.success("Registration successfull..please login")

    }
    else if (res.status == 409) {
      toast.warning(res.response)
    }
    naviagate('/login')


  }
  const handleLogin = async (userData) => {
    const res = await loginAPI(userData)
    console.log(res);
    if (res.status == 200) {
      toast.success("login successfull")
      sessionStorage.setItem("user", JSON.stringify(res.data.user))
      sessionStorage.setItem("token", res.data.token)
      setIsAuthorized(true)
      setTimeout(() => {
       if(res.data.user.role=='admin'){
        setRole('admin')
         naviagate('/dashboard')
       }
       else{
        setRole('user')
         naviagate('/')
       }
      }, 3000);

    }
    else {
      toast.error(res.response)
    }
  }
  const handleGoogleLogin=async(credentialResponse)=>{

    const {name,email,picture}=jwtDecode(credentialResponse.credential)
    // console.log(name,email,picture);
    const res=await googleloginAPI({name,email,password:'GooglePassword',picture})
    // console.log(res);
        if (res.status == 200) {
      toast.success("login successfull")
      sessionStorage.setItem("user", JSON.stringify(res.data.user))
      sessionStorage.setItem("token", res.data.token)
      setTimeout(() => {
       if(res.data.user.role=='admin'){
         naviagate('/dashboard')
       }
       else{
         naviagate('/')
       }
      }, 3000);

    }
    

  }

  return (
    <div className='w-full min-h-screen flex justify-center items-center flex-col bg-[url(/bkwal.jpg)] bg-cover bg-center text-white'>

      <div className='p-10  w-150'>
        <h1 className='text-3xl font-black text-center'>BOOKSTORE</h1>
        <div className='bg-black flex justify-center items-center flex-col text-white p-5 my-5 w-full'>
          <div style={{ height: '100px', width: '100px', borderRadius: '50%' }} className='border border-white mb-5 flex justify-center items-center  '>
            <FontAwesomeIcon icon={faUser} className='text-3xl' />

          </div>

          <h1 className='text-2xl'>
            {
              insideRegister ? 'Register' : 'Login'
            }
          </h1>
          <form onSubmit={formik.handleSubmit} action="" className='my-5'>
            {
              insideRegister &&
              <>
                <input name='username' value={formik.values.username} onChange={formik.handleChange} className='bg-white p-2 w-full rounded text-black placeholder:gray-500 my-2' type="text" placeholder='User Name' />
                <div className='mb-3 text-yellow-400'>{formik.errors.username}</div>
              </>
            }
            <input name='email' value={formik.values.email} className='bg-white p-2 w-full rounded text-black placeholder:gray-500 my-2' type="text" placeholder='Email' onChange={formik.handleChange} />
            <div className='mb-3 text-yellow-400'>{formik.errors.email}</div>

            <div className=' w-100 relative'>
              <input name='password' value={formik.values.password} className='bg-white p-2 w-full rounded text-black placeholder:gray-500 my-2' type={showPassword ? 'text' : 'password'} placeholder='Password' onChange={formik.handleChange} />
              {
                !showPassword ?
                  <FontAwesomeIcon onClick={() => setShowPassword(true)} icon={faEye} className='absolute right-3 top-5 text-gray-500' />
                  :
                  <FontAwesomeIcon onClick={() => setShowPassword(false)} icon={faEyeSlash} className='absolute right-3 top-5 text-gray-500' />
              }
            </div>
            <div className='mb-3 text-yellow-400'>{formik.errors.password}</div>

            {
              insideRegister ?
                <button type='submit' className='bg-green-700 text-white font-bold rounded p-2 w-full mt-5'>Register</button>
                :
                <button type='submit' className='bg-green-700 text-white font-bold rounded p-2 w-full mt-5'>Login</button>




            }

            <p>----------------------------or---------------------------------</p>
            <GoogleLogin
              onSuccess={credentialResponse => {
                console.log(credentialResponse);
                handleGoogleLogin(credentialResponse)
              }}
              onError={() => {
                console.log('Login Failed');
              }}
            />
          </form>
          {insideRegister ?
            <p>Are you already a user? <Link className='text-blue-700' to={'/login'}>Login</Link></p>
            :
            <p>Don't have an account yet?? <Link className='text-blue-700' to={'/register'}>Register</Link></p>

          }
        </div>

      </div>
    </div>
  )
}

export default Auth