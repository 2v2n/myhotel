import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import "./scss/style.scss"
import Layout from './components/Layout'
import Main from "./pages/Main"
import Rooms from "./pages/Rooms"
import RoomDetail from "./pages/RoomDetail"

const App = () => {
  return (
   <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path={"/"} element={<Main />} />
        <Route path={"/rooms"} element={<Rooms />} />
        <Route path={"/room-detail"} element={<RoomDetail />} />
      </Route>
    </Routes>
   </BrowserRouter>
  )
}

export default App