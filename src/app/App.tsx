import { BrowserRouter,Routes, Route } from "react-router-dom"
import About from "../pages/About"
import NotFound from "../pages/NotFound"
import { MainLayout } from "../components/layouts/MainLayout"
import { ClassRoomPage } from "../pages/ClassRoomPage"

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './App.css'
// import ClassRoomForm from "../pages/ClassRoomForm"
import AssignmentForm from "../pages/AssignmentForm"
import ClassRoomDetailsPage from "../pages/ClassRoomDetailsPage"


function App() {
 
  return (
    <>
      <BrowserRouter>
        <Routes >
          <Route element={<MainLayout/>}>   
              <Route path="/" element={<ClassRoomPage/>}></Route>       
              <Route path="/classrooms" element={<ClassRoomPage/>}></Route>
             
              <Route path="/classrooms/:id" element={<ClassRoomDetailsPage/>}></Route>
              <Route path="/calendar" element={<About/>}></Route>
          </Route>
          <Route path="/assignments" element={<AssignmentForm/>}></Route>
          <Route path="/about" element={<About/>}></Route>
          <Route path="*" element={<NotFound/>}></Route> 
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

