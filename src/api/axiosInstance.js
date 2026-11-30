import axios from "axios";

const axiosInstance = axios.create({
    baseURL: 'https://bookstore-server-july26.onrender.com',
    // timeout: 10000
})

// req interceptors:Handling Token append to headers
axiosInstance.interceptors.request.use(
    (config)=>{

        const token=sessionStorage.getItem("token")
        if(token){
            config.headers.Authorization=`Bearer ${token}`
        }
        return config

    },
    (error)=>{
        return Promise.reject(error)

    }
)

// response interceptors: Handling Global/Common Error

axiosInstance.interceptors.response.use(
    (response) => {
        return response

    },
    (error) => {
        if (error.response) {

            const status = error.response.status

            if (status == 401) {
                console.log("Un-authorized access...please Login");

            }
            else if (status == 404) {
                console.log("API Not found");


            }
            else if (status == 500) {
                console.log("Server Error!!!");

            }
            else if (error.request) {
                return error.request

            }
            else {
                console.log("Error:" + error.message);

            }
            return Promise.reject(error)

        }

    }
)

export default axiosInstance