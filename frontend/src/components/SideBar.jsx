import { React, useState } from 'react'
import {
    User, Boxes, Menu,
    X, LayoutDashboard, Package, FolderTree, Truck, ShoppingCart, PackagePlus, Warehouse, LogOut,
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import Logout from "./Logout";

const SideBar = () => {
    const [open, setOpen] = useState(false);

    const menuItems = [
        { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
        { name: "Products", path: "/admin/products", icon: Package },
        { name: "Categories", path: "/admin/categories", icon: FolderTree },
        { name: "Purchases", path: "/admin/purchases", icon: PackagePlus },
        { name: "Sales", path: "/admin/sales", icon: ShoppingCart },
        { name: "Inventory", path: "/admin/inventory", icon: Warehouse },
        { name: "Profile", path: "/admin/profile", icon: User },
    ];
    return (
        < >
            {/*=============Mobile=================*/}
            <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-slate-800  text-white shadow-md z-50">

                <div className="flex items-center justify-between px-5 h-16">
                    <div className='flex items-center gap-3'>
                        <Boxes />
                        <h1 className="text-xl font-bold text-blue-400">StockFlow</h1>
                    </div>

                    <button onClick={() => setOpen(!open)}>
                        {
                            open ? <X /> : <Menu />
                        }
                    </button>
                </div>
                {open && (
                    <nav className='border-t border-slate-700 bg-slate-800'>
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <NavLink key={item.name} to={item.path} onClick={() =>
                                    setOpen(false)
                                }
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-5 py-4 transition
                ${isActive
                                            ? "bg-blue-600 text-white"
                                            : "text-slate-300 hover:bg-slate-800"
                                        }`
                                    }
                                >
                                    <Icon size={20} />
                                    {item.name}
                                </NavLink>
                            );
                        })}
                        <Logout />

                    </nav>
                )}


            </div>

            {/*=============Desktop=================*/}
            <aside className='hidden lg:flex  fixed left-0 top-0 h-screen w-64 flex-col bg-slate-900 text-white'>
                <div className="flex items-center justify-center h-16 border-b border-slate-700 gap-3">
                    <Boxes />
                    <h1 className="text-2xl font-bold text-blue-400">
                        StockFlow
                    </h1>
                </div>
                <nav className='flex-1 p-4'>

                    {menuItems.map((item) => {
                        const Icon = item.icon
                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => `flex items-center gap-3 rounded-lg px-4 py-3 mb-2 transition
                                 ${isActive
                                        ? "bg-blue-600"
                                        : "hover:bg-slate-800 text-slate-300"
                                    }`
                                }
                            >
                                <Icon size={20} /> {item.name}
                            </NavLink>
                        )
                    })}

                </nav>
                <div className='p-4 border-t border-slate-700 mt-auto'>
                    <Logout />

                </div>

            </aside>
        </>
    )
}

export default SideBar