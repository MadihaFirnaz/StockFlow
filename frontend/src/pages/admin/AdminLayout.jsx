
import { Outlet } from "react-router-dom";
import SideBar from "../../components/SideBar";

const AdminLayout = () => {
    return (
        <div className="bg-gray-100 min-h-screen w-screen" >
            <SideBar />

            <main className="pt-16 lg:ml-64 p-6">
                <Outlet />
            </main>
        </div>
    );
};



export default AdminLayout;