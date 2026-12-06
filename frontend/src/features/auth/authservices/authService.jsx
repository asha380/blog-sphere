import apiconfig from "../../../core/config/apiConfig";


export async function login(data){
    let response=await apiconfig.post('/user/login',data)  
    return response.data  
}

export async function register(data){
    let response=await apiconfig.post('/user/register',data)  
    return response.data 
}