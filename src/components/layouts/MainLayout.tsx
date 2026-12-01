import {   Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

export function MainLayout(){
    const handleLayout=()=>{

    }
    return (<>
      <div>
        <Navbar userName="John Doe" onLogout={() => handleLayout()} />
        <Sidebar />
        <div className="main-wrapper">
            <main className="content-area">
                <Outlet/>
            </main>
        </div>
      </div>
    </>)
}