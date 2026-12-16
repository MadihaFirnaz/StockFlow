import React, { useState, useEffect } from 'react'
import PageHeader from '../../components/common/Pageheader'
import SearchBar from '../../components/common/SearchBar'
import DeleteModal from "../../components/DeleteModal";
import ProductForm from '../../components/ProductForm';

const Products = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        fetchProducts();
    }, [])

    const fetchProducts = async () => {
        try {
            setError("");
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/products`,
                {
                    credentials: "include"
                }
            );
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || "Failed to fetch products")
            }

            setProducts(result.products);
            // console.log(result.products);


        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false)
        }

    }

    const deleteProduct = async (selectedProduct) => {
        try {
            const url = `${import.meta.env.VITE_API_BASE_URL}/api/products/${selectedProduct.id}`
            const response = await fetch(url,
                {
                    method: "DELETE",
                    credentials: "include",
                },
            )
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || "Failed to delete product")
            }

            setShowDeleteModal(false);
            setSelectedProduct(null);

            await fetchProducts();


        } catch (error) {
            console.error("Delete category error:", error);
            alert(error.message);
        }
    };

    const filteredProducts = products.filter(product => product.product_name.toLowerCase().includes(searchQuery.toLowerCase()) || product.category_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchQuery.toLowerCase()))

    return (
        <div className="p-6 max-w-6xl mx-auto bg-white rounded-xl shadow-sm border border-slate-100">
            <PageHeader title="Products" description="Manage your products" />

            {/*Action bar:search and add button*/}

            <div className='flex flex-col sm:flex-row gap-4 justify-between items-center my-6'>

                <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search Products" />


                {/* add button */}
                <button
                    onClick={() => { setSelectedProduct(null); setShowModal(true) }}
                    className="w-full sm:w-auto px-4 h-10 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium
            rounded-lg flex items-center justify-center gap-2 shadow-sm transition active:scale-95 ">Add Product</button>
            </div>
            {/* displaying all products */}
            {loading ? (<p className="py-6 text-center">Loading categories...</p>) : error ? (<p className="py-6 text-center text-red-500">{error}</p>) : (
                <div className="overflow-x-auto rounded-lg border border-gray-200">
                    <table className="w-full text-left border-collapse bg-white text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 font-medium border-b border-gray-200">
                            <tr>
                                <th className='px-6 py-3'>Product Name</th>
                                <th className='px-6 py-3'>SKU</th>
                                <th className='px-6 py-3'>Category</th>
                                <th className='px-6 py-3'>Price</th>
                                <th className='px-6 py-3'>Stock</th>
                                <th className='px-6 py-3'>Status</th>
                                <th className='px-6 py-3 '>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredProducts.length > 0 ? filteredProducts.map((product => (
                                <tr key={product.id} className='hover:bg-slate-50/70 transition'>
                                    <td className='px-6 py-4 text-slate-900'>{product.product_name}</td>
                                    <td className='px-6 py-4 text-slate-600 '>{product.sku}</td>
                                    <td className='px-6 py-4 text-slate-900'>{product.category_name}</td>
                                    <td className='px-6 py-4 text-slate-600'>{product.unit_price}</td>
                                    <td className='px-6 py-4 text-slate-900'>{product.current_stock}</td>
                                    <td className='px-6 py-4'>
                                        <span
                                            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ring-1 ring-inset
                                            ${product.stock_status === "In Stock"
                                                    ? "bg-green-50 text-green-700 ring-green-600/20"
                                                    : product.stock_status === "Low Stock"
                                                        ? "bg-yellow-50 text-yellow-700 ring-yellow-600/20"
                                                        : "bg-red-50 text-red-700 ring-red-600/20"
                                                }`}
                                        >{product.stock_status}</span></td>

                                    <td className='px-6 py-4 '>
                                        <button
                                            onClick={() => {
                                                setSelectedProduct(product);
                                                setShowModal(true);
                                            }}
                                            className='text-indigo-600 hover:text-indigo-900 font-medium mr-4'>Edit</button>
                                        <button
                                            onClick={() => {
                                                setSelectedProduct(product);
                                                setShowDeleteModal(true);
                                            }}
                                            className="text-red-400 hover:text-red-600 font-medium">Delete</button>
                                    </td>
                                </tr>
                            ))) : <tr> <td colSpan="5" className="px-6 py-10 text-center text-gray-400">
                                No products match your search filters.
                            </td>
                            </tr>}
                        </tbody>
                    </table>

                </div>
            )}


            {/* adding or editing form */}
            {showModal && (
                <ProductForm
                    product={selectedProduct}
                    onClose={() => setShowModal(false)}
                    onSuccess={fetchProducts}
                />
            )}

            {/* delete confirm modal */}
            {showDeleteModal && (
                <DeleteModal
                    item={selectedProduct}
                    type="Product"
                    onClose={() => setShowDeleteModal(false)}
                    onConfirm={async () => {
                        await deleteProduct(selectedProduct)
                    }}
                />
            )}
        </div >

    )
}

export default Products