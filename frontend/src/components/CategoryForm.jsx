import React, { useState } from "react";
import { useForm } from "react-hook-form";

const CategoryForm = ({ category, onClose, onSuccess }) => {

    const [serverError, setServerError] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm({
        defaultValues: {
            name: category?.category_name || "",
            description: category?.description || "",
        }
    }

    );


    const onSubmit = async (data) => {
        try {
            setServerError("");
            const url = category ? `${import.meta.env.VITE_API_BASE_URL}/api/categories/${category.id}`
                : `${import.meta.env.VITE_API_BASE_URL}/api/categories`;

            const response = await fetch(url, {
                method: category ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    category_name: data.name,
                    description: data.description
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
                    {category ? "Edit Category" : "Add Category"}
                </h2>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="mt-6 space-y-4"
                >
                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            Category Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter category name"
                            {...register("name", {
                                required: "Category name is required"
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
                            Description
                        </label>

                        <textarea
                            rows="3"
                            placeholder="Enter category description"
                            {...register("description", {
                                required: "Description is required"
                            })}
                            className="w-full resize-none rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
                        />

                        {errors.description && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.description.message}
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
                                : category
                                    ? "Save Changes"
                                    : "Add Category"
                            }
                        </button>

                    </div>

                    {/* form fields */}

                </form>


            </div>
        </div>
    );
};

export default CategoryForm;