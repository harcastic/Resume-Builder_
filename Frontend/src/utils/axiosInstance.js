import axios from 'axios';
import { BASE_URL } from './apiPaths'; 

const axiosInsatance =  axios.create({
    baseURL : BASE_URL,
    timeout : 10000,
    headers : {
        "Content-Type" : "application/json",
        Accept : "Application/json"
    }
})

// REQUEST INTERCEPTER

axiosInsatance.interceptors.request.use(
    (config) =>{
        const accessToken = localStorage.getItem('token');
        if(accessToken){
            config.headers.Authorization    = `Bearer ${accessToken}`
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
)

// RESPONSE INTERCEPTER
axiosInsatance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if(error.response){
            if(error.response.status === 401){
                window.location.href = '/';
            } 
            else if(error.response.status === 500){
                console.log("Server Error");
            } 
        }
        else if( error.code === 'ECONNABORTED' ){
            console.log("Connection Timeout")
        }  
        return Promise.reject(error);
    }
)

export default axiosInsatance;
