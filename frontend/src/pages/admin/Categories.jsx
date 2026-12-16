import React, { useState, useEffect } from 'react';
// import { SearchIcon } from 'lucide-react';
import CategoryForm from "../../components/CategoryForm";
import DeleteModal from "../../components/DeleteModal";
import PageHeader from '../../components/common/Pageheader';
import SearchBar from '../../components/common/SearchBar';


const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("")

    const [searchQuery, setSearchQuery] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);



    useEffect(() => {
        fetchCategories();

    }, [])

    const fetchCategories = async () => {
        try {
            setError("");
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/categories`,
                {
                    credentials: "include"
                }
            );
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || "Failed to fetch categories")
            }

            setCategories(result.categories);
            // console.log(result.categories);


        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false)
        }
    };


    const filteredCategories = categories.filter(category =>
        category.category_name.toLowerCase().includes(searchQuery.toLowerCase()) || category.description.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const deleteCategory = async (selectedCategory) => {
        try {
            const url = `${import.meta.env.VITE_API_BASE_URL}/api/categories/${selectedCategory.id}`
            const response = await fetch(url,
                {
                    method: "DELETE",
                    credentials: "include",
                },
            )
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || "Failed to delete category")
            }

            setShowDeleteModal(false);
            setSelectedCategory(null);

            await fetchCategories();


        } catch (error) {
            console.error("Delete category error:", error);
            alert(error.message);
        }
    };


    return (

        <div className="p-6 max-w-6xl mx-auto bg-white rounded-xl shadow-sm border border-slate-100">
            {/*header section*/}

            <PageHeader title="Categories" description="Manage your product categories" />

            {/*Action bar:search and add button*/}

            <div className='flex flex-col sm:flex-row gap-4 justify-between items-center my-6'>

                <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search Categories..." />

                {/* add button */}
                <button
                    onClick={() => { setSelectedCategory(null); setShowModal(true) }}
                    className="w-full sm:w-auto px-4 h-10 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium
            rounded-lg flex items-center justify-center gap-2 shadow-sm transition active:scale-95 ">Add Category</button>
            </div>

            {/* displaying all categories */}
            {loading ? (<p className="py-6 text-center">Loading categories...</p>) : error ? (<p className="py-6 text-center text-red-500">{error}</p>) : (
                <div className="overflow-x-auto rounded-lg border border-gray-200">
                    <table className="w-full text-left border-collapse bg-white text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 font-medium border-b border-gray-200">
                            <tr>
                                <th className='px-6 py-3'>Category Name</th>
                                <th className='px-6 py-3'>Description</th>
                                <th className='px-6 py-3'>Products</th>
                                {/* <th className='px-6 py-3'>Status</th> */}
                                <th className='px-6 py-3 '>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredCategories.length > 0 ? filteredCategories.map((category => (
                                <tr key={category.id} className='hover:bg-slate-50/70 transition'>
                                    <td className='px-6 py-4 text-slate-900'>{category.category_name}</td>
                                    <td className='px-6 py-4 text-slate-500 max-w-xs truncate'>{category.description}</td>
                                    <td className='px-6 py-4 text-slate-600'>{category.product_count}</td>
                                    {/* <td className='px-6 py-4'>
                                    <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-xs font-semibold text-green-700 ring-1 ring-inset ring-green-600/20">{category.status} </span></td> */}
                                    <td className='px-6 py-4 '>
                                        <button
                                            onClick={() => {
                                                setSelectedCategory(category);
                                                setShowModal(true);
                                            }}
                                            className='text-indigo-600 hover:text-indigo-900 font-medium mr-4'>Edit</button>
                                        <button
                                            onClick={() => {
                                                setSelectedCategory(category);
                                                setShowDeleteModal(true);
                                            }}
                                            className="text-red-400 hover:text-red-600 font-medium">Delete</button>
                                    </td>
                                </tr>
                            ))) : <tr>
                                <td colSpan="4" className="px-6 py-10 text-center text-gray-400">
                                    No categories match your search filters.
                                </td>
                            </tr>}
                        </tbody>
                    </table>
                </div>
            )}



            {/* adding or editing form */}
            {showModal && (
                <CategoryForm
                    category={selectedCategory}
                    onClose={() => setShowModal(false)}
                    onSuccess={fetchCategories}
                />
            )}


            {/* delete confirm modal */}
            {showDeleteModal && (
                <DeleteModal
                    item={selectedCategory}
                    type="Category"
                    onClose={() => setShowDeleteModal(false)}
                    onConfirm={async () => {
                        await deleteCategory(selectedCategory)
                    }}
                />
            )}

        </div>
    )
}

export default Categories