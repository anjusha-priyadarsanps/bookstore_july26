import apiservice from "../api/apiService"
// register api

export const registerAPI=async(reqBoy)=>{

   return await apiservice("POST",`/register`,reqBoy)
}
// login api

export const loginAPI=async(reqBoy)=>{

   return await apiservice("POST",`/login`,reqBoy)
}
// login api

export const googleloginAPI=async(reqBoy)=>{

   return await apiservice("POST",`/google-login`,reqBoy)
}
// user edit api

export const userUpdateAPI=async(id,reqBoy)=>{

   return await apiservice("PUT",`/user/${id}`,reqBoy)
}
// add book api

export const addBookAPI=async(reqBoy)=>{

   return await apiservice("POST",`/book`,reqBoy)
}
// get home book api

export const homeBookAPI=async()=>{

   return await apiservice("GET",`/home-books`,{})
}
// get all books api

export const allBookAPI=async(searchKey)=>{

   return await apiservice("GET",`/books?search=${searchKey}`,{})
}
// get all user books api

export const userBookAPI=async()=>{

   return await apiservice("GET",`/user-books`,{})
}
// get all user books api

export const userBoughtrBookAPI=async()=>{

   return await apiservice("GET",`/purchased-books`,{})
}

export const deleteuserBookAPI=async(id)=>{

   return await apiservice("DELETE",`/books/${id}`,{})
}
export const viewBookAPI=async(id)=>{

   return await apiservice("GET",`/book/${id}`,{})
}
// payment api
export const paymentAPI=async(id)=>{

   return await apiservice("GET",`/make-payment/${id}`,{})
}
// vrify payment api
export const verifypaymentAPI=async(reqBody)=>{

   return await apiservice("POST",`/verify-payment`,reqBody)
}
// all user api
export const alluserAPI=async()=>{

   return await apiservice("GET",`/users`,{})
}
// admin book api
export const adminBookAPI=async()=>{

   return await apiservice("GET",`/admin-books`,{})
}
export const editBookStatusAPI=async(id)=>{

   return await apiservice("PUT",`/book-status/${id}`,{})
}

// admin profile update
// user edit api

export const adminUpdateAPI=async(id,reqbody)=>{

   return await apiservice("PUT",`/admin-edit/${id}`,reqbody)
}

// get abstract api
export const getAbstractAPI=async(reqBody)=>{

   return await apiservice("POST",`/books-ai`,reqBody)
}