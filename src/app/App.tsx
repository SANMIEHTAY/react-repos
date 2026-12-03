import { BrowserRouter,Routes, Route } from "react-router-dom"
import About from "../pages/About"
import NotFound from "../pages/NotFound"
import { MainLayout } from "../components/layouts/MainLayout"
import { ClassRoomPage } from "../pages/ClassRoomPage"

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './App.css'

function App() {
 
  return (
    <>
      <h2>LMS Application</h2>
      <BrowserRouter>
        <Routes >
          <Route element={<MainLayout/>}>   
              <Route path="/" element={<ClassRoomPage/>}></Route>       
              <Route path="/courses" element={<ClassRoomPage/>}></Route>
              <Route path="/calendar" element={<About/>}></Route>
          </Route>
          <Route path="/about" element={<About/>}></Route>
          <Route path="*" element={<NotFound/>}></Route> 
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
