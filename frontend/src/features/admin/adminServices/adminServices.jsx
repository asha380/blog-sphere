import apiconfig from "../../../core/config/apiConfig"

// code  separate
export let blogService = {
    createblog: async function createBlog(data) {
        let response = await apiconfig.post('/post', data)
        return response.data
    },
    getblog: async function getBlog() {
        let response = await apiconfig.get('/post')
        return response.data
    },
    getblogdetial: async function getBlogDetial(id) {
        let response = await apiconfig.get(`/post/${id}`)
        return response.data
    },
    updateBlog:async function updateBlog(id,data) {
        let response = await apiconfig.put(`/post/${id}`,data)
        return response.data
    },

    deleteBlog: async function deleteBlog(id) {
        let response = await apiconfig.delete(`/post/${id}`)
        return response.data
    },

}

export let userService={
    getUser:  async function getUser() {
        let response = await apiconfig.get(`/user/get-user`)
        return response.data
    },
}




