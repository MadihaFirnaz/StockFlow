import React from "react";
import PageHeader from '../../components/common/Pageheader'
import InventoryTable from "../../components/common/InventoryTable";
import { history } from "../../data/inventoryData";
import { Box, Layers, CircleAlert, CircleMinus, TriangleAlert } from 'lucide-react';
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate();
    const lowStock = [
        {
            id: 1,
            name: "Wireless Mouse",
            sku: "WM-001",
            category: "Electronics",
            price: 799,
            stock: 25,
            status: "In Stock"
        },
        {
            id: 2,
            name: "Keyboard",
            sku: "KB-002",
            category: "Accessories",
            price: 1299,
            stock: 5,
            status: "Low Stock"
        },
        {
            id: 3,
            name: "Monitor",
            sku: "MN-003",
            category: "Electronics",
            price: 12000,
            stock: 0,
            status: "Out of Stock"
        }
    ];

    const outOfStock = [
        {
            id: 1,
            name: "Wireless Mouse",
            sku: "WM-001",
            category: "Electronics",
            price: 799,
            stock: 25,
            status: "In Stock"
        },
        {
            id: 2,
            name: "Keyboard",
            sku: "KB-002",
            category: "Accessories",
            price: 1299,
            stock: 5,
            status: "Low Stock"
        },
        {
            id: 3,
            name: "Monitor",
            sku: "MN-003",
            category: "Electronics",
            price: 12000,
            stock: 0,
            status: "Out of Stock"
        }
    ];

    return (
        <>
            <PageHeader title="Dashboard" description="Overview of your inventory, purchases and sales" />

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-6" >

                {/* card1 Total Products */}
                <div className="flex gap-3 bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                    <div className="bg-blue-200 p-1 h-10 rounded-xl">
                        <Box color="blue" size={30} />
                    </div>
                    <div>
                        <h3 className="font-medium text-sm">Total Products</h3>
                        <p className="font-bold text-xl mt-1">120</p>
                        <p className="font-medium text-xs text-slate-500 mt-1">All products in inventory</p>
                    </div>
                </div>

                {/* card2 Total Stock */}
                <div className="flex gap-3 bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                    <div className="bg-green-200 p-1 h-10 rounded-xl">
                        <Layers color="green" size={30} />
                    </div>
                    <div>
                        <h3 className="font-medium text-sm">Total Stock</h3>
                        <p className="font-bold text-xl text-green-700 mt-1">1,245</p>
                        <p className="font-medium text-xs text-slate-500 mt-1">Total quantity in stock</p>
                    </div>
                </div>

                {/* card3 low stock products */}
                <div className="flex gap-3 bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                    <div className="bg-orange-200 p-1 h-10 rounded-xl">
                        <CircleAlert color="orange" size={30} />
                    </div>
                    <div>
                        <h3 className="font-medium text-sm">Low Stock Products</h3>
                        <p className="font-bold text-xl text-amber-600 mt-1">8</p>
                        <p className="font-medium text-xs text-slate-500 mt-1">Products running low</p>
                    </div>
                </div>

                {/* card 4 Out of stock */}
                <div className="flex gap-3 bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                    <div className="bg-red-200 p-1 h-10 rounded-xl">
                        <CircleMinus color="red" size={30} />
                    </div>
                    <div>
                        <h3 className="font-medium text-sm">Out of Stock Products</h3>
                        <p className="font-bold text-xl text-red-700 mt-1">3</p>
                        <p className="font-medium text-xs text-slate-500 mt-1">Products out of stock</p>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mt-6">
                {/* Low stock products */}
                <div className="gap-3 bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                    <div className="flex gap-3">
                        <TriangleAlert color="orange" size={30} />
                        <h2 className="font-bold text-xl">Low Stock Products</h2>
                    </div>
                    <table className="w-full text-left border-collapse bg-white text-sm  m-0 mt-6">
                        <thead className="bg-gray-50 text-gray-700 font-medium border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4">Product</th>
                                <th className="px-6 py-4">Sku</th>
                                <th className="px-6 py-4">Stock</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {lowStock.map((item => (
                                <tr key={item.id}>
                                    <td className="px-6 py-4">{item.name}</td>
                                    <td className="px-6 py-4">{item.sku}</td>
                                    <td className="px-6 py-4">{item.stock}</td>


                                </tr>
                            )))}
                        </tbody>
                    </table>
                </div>
                {/* Out of stock products */}
                <div className="gap-3 bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                    <div className="flex gap-3">
                        <CircleMinus color="red" size={30} />
                        <h2 className="font-bold text-xl">Out of Stock Products</h2>
                    </div>
                    <table className="w-full text-left border-collapse  bg-white text-sm  m-0 mt-6">
                        <thead className="bg-gray-50 text-gray-700 font-medium border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4">Product</th>
                                <th className="px-6 py-4">Sku</th>
                                <th className="px-6 py-4">Stock</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {outOfStock.map((item => (
                                <tr key={item.id}>
                                    <td className="px-6 py-4">{item.name}</td>
                                    <td className="px-6 py-4">{item.sku}</td>
                                    <td className="px-6 py-4">{item.stock}</td>


                                </tr>
                            )))}
                        </tbody>
                    </table>

                </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm mt-6">

                <div className="p-5 flex justify-between items-center">

                    <div>
                        <h2 className="text-lg font-semibold text-gray-800">
                            Recent Inventory Activity
                        </h2>

                        <p className="text-sm text-gray-500">
                            Latest purchases and sales
                        </p>
                    </div>

                    <button onClick={() => navigate("/admin/inventory")}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                        View All
                    </button>

                </div>

                <InventoryTable
                    transactions={history}
                    limit={3}
                />

            </div>

        </>
    );
};


export default Dashboard;
