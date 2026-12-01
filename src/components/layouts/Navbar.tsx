import { Link } from "react-router-dom";

interface NavbarProps{
    userName:string;
    onLogout:()=>void
}
export function Navbar({userName,onLogout}:NavbarProps){
    return (<>
    <header className="h-16 border-b bg-white px-6 flex item-center">
        <Link to="/courses" className="text-lg font-bold text-blue-600">
            Classroom LMS
        </Link>
        <div className="flex item-center gap-4">
            <span className="text-sm text-gray-700">Hello {userName}!!!</span>
            <button className="px-3 py-1.5 text-sm bg-gray-100 rounded hover:bg-gray-200" 
                    onClick={onLogout}>
                Layout
            </button>
        </div>
    </header>
    </>)
}