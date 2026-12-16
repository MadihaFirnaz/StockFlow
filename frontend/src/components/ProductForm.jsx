import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const ProductForm = ({ product, onClose, onSuccess }) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm({
        defaultValues: {
            name: product?.product_name || "",
            sku: product?.sku || "",
            category_id: product?.category_id || "",
            unit_price: product?.unit_price || "",

        }

    });

    const [categories, setCategories] = useState([]);
    const [loadingCategories, setLoadingCategories] = useState(true);
    const [serverError, setServerError] = useState("");

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        // if (categories.length === 0) return;
        if (product) {
            reset({
                name: product.product_name || "",
                sku: product.sku || "",
                category_id: product.category_id || "",
                unit_price: product.unit_price || "",
            });
        }


    }, [product, categories, reset])

    const fetchCategories = async () => {
        try {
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



        } catch (error) {
            console.error("Fetch categories error:", error);
        } finally {
            setLoadingCategories(false)
        }
    };

    const onSubmit = async (data) => {
        try {
            setServerError("");
            const url = product ? `${import.meta.env.VITE_API_BASE_URL}/api/products/${product.id}`
                : `${import.meta.env.VITE_API_BASE_URL}/api/products`;

            const response = await fetch(url, {
                method: product ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({

                    category_id: data.category_id,
                    product_name: data.name,
                    sku: data.sku,
                    unit_price: data.unit_price

                }),
            });
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to save category")
            }

            await onSuccess();
            reset();
            onClose();
        } catch (error) {
            setServerError(error.message)
        }
    };
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

                <h2 className="text-xl font-bold text-slate-900">
                    {product ? "Edit Product" : "Add Product"}
                </h2>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="mt-6 space-y-4"
                >
                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            Product Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter product name"
                            {...register("name", {
                                required: "Product name is required"
                            })}
                            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
                        />

                        {errors.name && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            SKU
                        </label>

                        <input
                            type="text"
                            placeholder="Enter SKU"
                            {...register("sku", {
                                required: "SKU is required"
                            })}
                            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
                        />

                        {errors.sku && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.sku.message}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            Category
                        </label>

                        <select
                            {...register("category_id", {
                                required: "Category is required"
                            })}
                            disabled={loadingCategories}
                            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
                        >
                            <option value="">
                                {loadingCategories ? "Loading categories..." : "Select category"}
                            </option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.category_name}
                                </option>
                            ))}
                        </select>

                        {errors.category_id && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.category_id.message}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            Unit_price
                        </label>

                        <input
                            type="number"
                            placeholder="Enter product price"
                            {...register("unit_price", {
                                required: "Price is required",
                                min: {
                                    value: 0,
                                    message: "Price cannot be negative"
                                }
                            })}
                            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
                        />

                        {errors.unit_price && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.unit_price.message}
                            </p>
                        )}
                    </div>
                    {serverError && (
                        <p className="text-sm text-red-500">
                            {serverError}
                        </p>
                    )}

                    <div className="flex justify-end gap-3 pt-4">

                        <button
                            type="button"
                            onClick={() => {
                                reset();
                                onClose();
                            }}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm"
                        >
                            Cancel
                        </button>

                        <button disabled={isSubmitting}
                            type="submit"
                            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white"
                        >
                            {isSubmitting
                                ? "Saving..."
                                : product
                                    ? "Save Changes"
                                    : "Add Product"
                            }
                        </button>

                    </div>

                    {/* form fields */}

                </form>

            </div>

        </div>
    )
}

export default ProductForm;