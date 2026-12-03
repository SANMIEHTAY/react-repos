
import { useState } from "react";
import NotificationToast from "../NotificationToast";
export function Sidebar() {
    const [toast, setToast] = useState({
        show: false,
        title: "",
        message: ""
    });
    const notify = (title: string, message: string) => {
        setToast({ show: true, title, message });
    };

    return (<>
        <aside className="sidebar" id="sidebar">
            <a id="navHomeBtn" className="nav-pill-custom active" >
                <i className="bi bi-house-door-fill"></i>
                <span>Home (Classes)</span>
            </a>
            <a className="nav-pill-custom" >
                <i className="bi bi-calendar-event"></i>
                <span>Calendar</span>
            </a>

            <div className="sidebar-divider"></div>
            {/*  TEACHING Section */}
            <div>
                <button className="section-header-btn" data-bs-toggle="collapse" data-bs-target="#teachingCollapse" aria-expanded="true">
                    <span>TEACHING <span className="count-badge" id="teachingCount">2</span></span>
                    <i className="bi bi-chevron-up chevron-icon"></i>
                </button>
                <div className="collapse show mt-1" id="teachingCollapse">
                    <a className="nav-pill-custom" onClick={() => notify("Calendar", "Show Calendar is not implemented yet!")}>
                        <i className="bi bi-file-earmark-text"></i>
                        <span>To review</span>
                    </a>
                    <div id="sidebarTeachingList">
                        <a className="nav-pill-custom" data-sidebar-card="card-oop" onClick={() => notify("OOP", "Show OOP is not implemented yet!")}>
                            <span className="class-dot" style={{ backgroundColor: '#1d4ed8' }}>OO</span>
                            <span>oop</span>
                        </a>
                        <a className="nav-pill-custom" data-sidebar-card="card-english" onClick={() => notify("English", "Show English is not implemented yet!")}  >
                            <span className="class-dot" style={{ backgroundColor: '#065f46' }}>EN</span>
                            <span>English</span>
                        </a>
                    </div>
                </div>
            </div>

            <div className="sidebar-divider"></div>
            {/*  ENROLLED Section */}
            <div>
                <button className="section-header-btn" data-bs-toggle="collapse" data-bs-target="#enrolledCollapse" aria-expanded="true">
                    <span>ENROLLED <span className="count-badge" id="enrolledCount">1</span></span>
                    <i className="bi bi-chevron-up chevron-icon"></i>
                </button>
                <div className="collapse show mt-1" id="enrolledCollapse">
                    <a className="nav-pill-custom" onClick={() => notify("To-do", "Show To-do is not implemented yet!")}>
                        <i className="bi bi-check2-square"></i>
                        <span>To-do</span>
                    </a>
                    <div id="sidebarEnrolledList">
                        <a className="nav-pill-custom" data-sidebar-card="card-myanmar" onClick={() => notify("Myanmar", "Show Myanmar is not implemented yet!")}>
                            <span className="class-dot" style={{ backgroundColor: '#be123c' }}>MY</span>
                            <span>Myanmar</span>
                        </a>
                    </div>
                </div>
            </div>

            <div className="sidebar-divider"></div>

            {/* Archived Classes Link with Counter  */}
            <a id="navArchivedBtn" className="nav-pill-custom justify-content-between" onClick={() => notify("Archived Classes", "Show Archived Classes is not implemented yet!")}>
                <div className="d-flex align-items-center gap-3">
                    <i className="bi bi-archive"></i>
                    <span>Archived classes</span>
                </div>
                <span className="count-badge" id="archivedCount">0</span>
            </a>

            <div className="mt-auto pt-3 border-top">
                <a className="nav-pill-custom mb-0" onClick={() => notify("Settings", "Show Settings is not implemented yet!")}>
                    <i className="bi bi-gear"></i>
                    <span>Settings & Preferences</span>
                </a>
            </div>
            <NotificationToast
                show={toast.show}
                title={toast.title}
                message={toast.message}
                onClose={() =>
                    setToast(prev => ({ ...prev, show: false }))
            }
            />
        </aside>
    </>)
}