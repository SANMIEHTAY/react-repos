import {  NavLink, Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

export function MainLayout(){
    const handleLayout=()=>{

    }
    return (<>
        <div className="min-h-screen flex flex-col bg-gray-50" >
            <Navbar userName="Aye Aye" onLogout={handleLayout}></Navbar>
            <div className="flex flex-1">
                <aside className="w-60 border-r bg-white p-4">
                    <nav className="flex flex-1">
                        <NavLink to="/courses" 
                            className={({ isActive }) =>
                                `px-3 py-2 rounded text-sm font-medium ${
                                isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                                }`
                            }>
                            Courses
                        </NavLink>
                        <NavLink to="/calendar"
                            className={({ isActive }) =>
                                `px-3 py-2 rounded text-sm font-medium ${
                                 isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                                }`
                            }
                        >
                            Calender
                        </NavLink>
                    </nav>
                </aside>
                <main className="flex-1 p-6">
                    <Outlet/>
                </main>
            </div>
        </div>
    </>)
}