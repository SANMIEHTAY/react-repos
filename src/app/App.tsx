import { BrowserRouter,Routes, Route, Form } from "react-router-dom"
import About from "../pages/About"
import Home from "../pages/Home"
import NotFound from "../pages/NotFound"
import { MainLayout } from "../components/layouts/MainLayout"
import { CoursePage } from "../pages/CoursePage"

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
              <Route path="/" element={<Home/>}></Route>       
              <Route path="/courses" element={<CoursePage/>}></Route>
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
