import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Cart from './components/Cart'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import TaskApp from './TaskManagement/TaskApp';
import Album from './components/Album';
import AlbumQuery from './components/UsersQuery';
import Success from './components/Success';
import Orders from './components/Orders';
import { useGetPostApi } from './tanstack/usePostApi';
import CounterRtk from './components/CounterRtk';
function App() {
  const { data, isLoading, error } = useGetPostApi("users")

  console.log(data)

  if (isLoading) {
    return <>
      Loading...
    </>
  }

  if (error) {
    return <div>
      Something gonna wrong {error}
    </div>
  }



  return (
    <div>
      {/* <div className="text-center"> */}
      <ToastContainer position='top-center' autoClose='600' />
      {/* </div> */}
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/album' element={<Album />} />
        <Route path='/users' element={<AlbumQuery />} />
        <Route path='/setting' element={<TaskApp />} />
        <Route path='/success' element={<Success />} />
        <Route path='/error' element={<TaskApp />} />
        <Route path='/order' element={<Orders />} />
        <Route path='/counter' element={<CounterRtk />} />
      </Routes>
      <div style={{ height: '200px', width: "200px" }} className='bg-red'></div>

    </div>
  )
}

export default App
