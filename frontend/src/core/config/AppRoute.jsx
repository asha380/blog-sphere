import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from '../../features/auth/pages/Login'
import Register from '../../features/auth/pages/Register'
import Home from '../../features/user/pages/Home'
import AdminHome from '../../features/admin/pages/AdminHome'
import UserLayout from '../Layout/UserLayout'
import AdminLayout from '../Layout/AdminLayout'
import Blog from '../../features/user/pages/Blog'
import BlogDetial from '../../features/user/pages/BlogDetial'
import CreateBlog from '../../features/user/pages/CreateBlog'
import AdminPost from '../../features/admin/pages/AdminPost'
import AdminCreateBlog from '../../features/admin/pages/AdminCreateBlog'
import AdminUser from '../../features/admin/pages/AdminUser'
import Chatbot from '../../features/user/pages/Chatbot'
import ProtectedRoute from './ProtectedRoute'

function AppRoute() {
  return (
    <Routes>
      {/* auth */}
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />

      <Route path='*' element={<h1>page not found</h1>} />

      {/* user */}
      <Route element={<UserLayout />}>
        <Route path='/' element={<Home />} />
        <Route path='/blog' element={<Blog />} />
        <Route path='/chatbot' element={<Chatbot />} />
        <Route path='/blog/:id' element={<BlogDetial />} />
        <Route
          path='/create-blog'
          element={
            <ProtectedRoute>
              <CreateBlog />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* admin */}
      <Route
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path='/admin' element={<AdminHome />} />
        <Route path='/admin/posts' element={<AdminPost />} />
        <Route path='/admin/create-post' element={<AdminCreateBlog />} />
        <Route path='/admin/users' element={<AdminUser />} />
      </Route>
    </Routes>
  )
}

export default AppRoute