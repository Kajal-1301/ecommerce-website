import React from 'react'
import AdminSidebar from './Sidebar'
import AdminHeader from './Header'
import { Outlet } from 'react-router-dom'
import { useState } from 'react'

const AdminLayout = () => {

    const [openSidebar, setOpenSidebar] = useState(false);

    return (

        <div className="flex min-h-screen w-full">
            <AdminSidebar open={openSidebar} setOpen={setOpenSidebar} />

            <div className="flex min-w-0 flex-1 flex-col">
                <AdminHeader setOpen={setOpenSidebar} />

                <main className="flex min-w-0 flex-1 flex-col bg-muted/40 p-4 md:p-6">
                    <Outlet />
                </main>
            </div>
        </div>

    )
}

export default AdminLayout