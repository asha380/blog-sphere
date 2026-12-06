// home 
// blog 
//blog detial
// create blog 

import apiconfig from "../../../core/config/apiConfig";

export async function createBlog(data){
    let response =await apiconfig.post('/post',data)
    return response.data
}



export async function getBlog(){
    let response =await apiconfig.get('/post')
    return response.data
}
export async function getBlogDetial(id){
    let response =await apiconfig.get(`/post/${id}`)
    return response.data
}


export async function likeBlog(blogId){
    let response =await apiconfig.post(`/post/like/${blogId}`)
    return response.data
}

// post
export async function createComment(id,comment){
    let response=await apiconfig.post(`/post/comment/${id}`,{comment})
    return response.data
}

// get
export async function getComment(id){
    console.log(id)
    let response=await apiconfig.get(`/post/comment/${id}`)
    return response.data
}


//search
export async function blogsSearch(title,category){
    let response =await apiconfig.post('/post/search',{title,category})
    return response.data
}


export async function chatbot(query){
    let response =await apiconfig.post('/chatbot',{query})
    return response.data
}