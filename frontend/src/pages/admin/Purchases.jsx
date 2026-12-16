import { useEffect, useState } from "react";;
import PageHeader from '../../components/common/Pageheader'
import { ReceiptText } from 'lucide-react';
import { useForm, useFieldArray, useWatch } from "react-hook-form";

const getTodayDate = () => {
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    return today.toISOString().split("T")[0];
};

const getDefaultValues = () => ({
    party_name: "",
    party_phone: "",
    transaction_date: getTodayDate(),
    // payment_status: "Pending",
    items: [
        {
            product_id: "",
            quantity: 1,
            unitPrice: "",
        },
    ],
    notes: "",
});

const Purchases = () => {

    const [products, setProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [productError, setProductError] = useState("");
    const [serverError, setServerError] = useState("");


    const {
        register,
        handleSubmit,
        reset,
        control,
        setValue,
        formState: { errors, isSubmitting }
    } = useForm(
        {
            defaultValues: getDefaultValues()
        }
    );
    const { fields, append, remove } = useFieldArray({
        control,
        name: "items"
    });
    const items = useWatch({
        control,
        name: "items",
    }) || [];

    // Fetch products from backend
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setProductError("");

                const response = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/api/products`,
                    {
                        credentials: "include",
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Failed to fetch products"
                    );
                }

                setProducts(result.products || []);
            } catch (error) {
                setProductError(error.message);
            } finally {
                setLoadingProducts(false);
            }
        };

        fetchProducts();
    }, []);

    // Invoice calculations
    const subtotal = items.reduce((total, item) => {
        const quantity = Number(item.quantity) || 0;
        const unitPrice = Number(item.unitPrice) || 0;

        return total + quantity * unitPrice;
    }, 0);
    const taxRate = 18;
    const tax = subtotal * (taxRate / 100)
    const grandTotal = subtotal + tax;

    // Submit purchase form
    const onSubmit = async (data) => {
        try {
            setServerError("");
            const purchaseData = {
                party_name: data.party_name.trim(),
                party_phone: data.party_phone.trim() || null,
                transaction_date: data.transaction_date,
                // payment_status: data.payment_status,
                notes: data.notes,
                items: data.items.map((item) => ({
                    product_id: Number(item.product_id),
                    quantity: Number(item.quantity),
                    unit_price: Number(item.unitPrice),
                })),
            };

            console.log("Purchase Data:", purchaseData);

            const url = `${import.meta.env.VITE_API_BASE_URL}/api/purchases`;

            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(
                    {
                        party_name: data.party_name.trim(),
                        party_phone: data.party_phone.trim() || null,
                        transaction_date: data.transaction_date,
                        // payment_status: data.payment_status,
                        notes: data.notes,
                        items: data.items.map((item) => ({
                            product_id: Number(item.product_id),
                            quantity: Number(item.quantity),
                            unit_price: Number(item.unitPrice),
                        })),
                    }
                ),
            });
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to save category")
            }
            alert("purchases done");
            handleClear();

        } catch (error) {
            setServerError(error.message)
            alert(serverError);
        }

    };


    const handleClear = () => {
        reset(getDefaultValues());
    };



    return (
        <div className="mb-6" >
            <PageHeader title="Purchases" description="Create purchase invoice and add stock to your inventory" />

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm mt-6" >
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div className='flex gap-3 '>
                        <ReceiptText />
                        <h1 className="text-xl font-bold text-indigo-600">Purchase Invoice</h1>
                    </div>
                    {/* <div className="text-right">
                        <p className="text-sm text-slate-500">Invoice #</p>
                        <p className="font-semibold text-slate-800">PUR-001</p>
                    </div> */}
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6">

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1"> Supplier</label>

                            <input type="text" placeholder='Enter Name' {...register("party_name", { required: "Supplier name is required" })} className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" />
                            {errors.party_name && (
                                <p className='mt-1 text-xs text-red-500'>
                                    {errors.party_name.message}
                                </p>)}
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-medium text-slate-700">
                                Supplier Phone
                            </label>

                            <input
                                type="tel"
                                placeholder="Enter phone number"
                                {...register("party_phone")}
                                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Purchase Date</label>

                            <input type="date" readOnly
                                {...register("transaction_date")}
                                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" />

                        </div>
                        {/* <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Payment status</label>
                            <select {...register("paymentStatus", { required: "Payment status is required" })} className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" >
                                <option value="">Select Payment </option>
                                <option value="Paid">Paid </option>
                                <option value="Pending">Pending </option>
                            </select>
                            {errors.paymentStatus && (<p className='mt-1 text-xs text-red-500'>
                                {errors.paymentStatus.message}
                            </p>)}
                        </div> */}
                    </div>
                    {/* Items Section */}
                    <div className='mt-8'>
                        <h2 className="text-lg font-semibold text-slate-900 mb-4">Purchase Items</h2>


                        {productError && (
                            <p className="mb-3 text-sm text-red-500">
                                {productError}
                            </p>
                        )}

                        <div className="overflow-x-auto rounded-lg border border-gray-200">
                            <table className="w-full text-sm">
                                <thead className="bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th className="px-4 py-3 text-left">
                                            Product
                                        </th>

                                        <th className="px-4 py-3 text-left">
                                            Quantity
                                        </th>

                                        <th className="px-4 py-3 text-left">
                                            Unit Price (₹)
                                        </th>

                                        <th className="px-4 py-3 text-left">
                                            Total (₹)
                                        </th>

                                        <th className="px-4 py-3 text-left">
                                            Action
                                        </th>

                                    </tr>
                                </thead>
                                <tbody>
                                    {fields.map((item, index) => {
                                        const quantity = Number(items[index]?.quantity) || 0;
                                        const unitPrice = Number(items[index]?.unitPrice) || 0;

                                        const itemTotal = quantity * unitPrice;

                                        const productRegistration = register(
                                            `items.${index}.product_id`,
                                            {
                                                required: "Product is required",
                                            }
                                        );

                                        return (
                                            <tr key={item.id}>
                                                <td className="px-4 py-4">
                                                    <select
                                                        {...productRegistration}
                                                        disabled={loadingProducts || products.length === 0}
                                                        onChange={(event) => {
                                                            productRegistration.onChange(event);

                                                            const selectedProduct = products.find(
                                                                (product) =>
                                                                    String(product.id) === event.target.value
                                                            );

                                                            setValue(
                                                                `items.${index}.unitPrice`,
                                                                selectedProduct
                                                                    ? Number(selectedProduct.unit_price)
                                                                    : "",
                                                                { shouldValidate: true }
                                                            );
                                                        }}
                                                        className="w-full min-w-48 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                                    >
                                                        <option value="">
                                                            {loadingProducts
                                                                ? "Loading products..."
                                                                : "Select product"}
                                                        </option>

                                                        {products.map((product) => (
                                                            <option
                                                                key={product.id}
                                                                value={String(product.id)}
                                                            >
                                                                {product.product_name} ({product.sku})
                                                            </option>
                                                        ))}
                                                    </select>

                                                    {errors.items?.[index]?.product_id && (
                                                        <p className="mt-1 text-xs text-red-500">
                                                            {errors.items[index].product_id.message}
                                                        </p>
                                                    )}

                                                    {items[index]?.product_id && (
                                                        <p className="mt-1 text-xs text-slate-500">
                                                            Current stock: {
                                                                products.find(
                                                                    (product) =>
                                                                        String(product.id) ===
                                                                        String(items[index].product_id)
                                                                )?.current_stock ?? "N/A"
                                                            }
                                                        </p>
                                                    )}
                                                </td>
                                                {/* Quantity */}
                                                <td className="px-4 py-4">

                                                    <input type="number" min="1" placeholder="1" {...register(`items.${index}.quantity`, {
                                                        required: "Quantity is required", valueAsNumber: true, min: {
                                                            value: 1,
                                                            message: "Minimum quantity is 1"
                                                        }
                                                    })}
                                                        className="w-24 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500" />
                                                    {errors.items?.[index]?.quantity && (
                                                        <p className="mt-1 text-xs text-red-500">
                                                            {errors.items[index].quantity.message}
                                                        </p>
                                                    )}

                                                </td>
                                                {/* Unit Price */}
                                                <td className="px-4 py-4">

                                                    <input type="number" min="0" placeholder="0.00" {...register(`items.${index}.unitPrice`, {
                                                        required: "Unit price is required",
                                                        valueAsNumber: true, min: {
                                                            value: 0,
                                                            message: "Unit price must be greater than 0"
                                                        }
                                                    })}
                                                        className="w-28 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500" />
                                                    {errors.items?.[index]?.unitPrice && (
                                                        <p className="mt-1 text-xs text-red-500">
                                                            {errors.items[index].unitPrice.message}
                                                        </p>
                                                    )}

                                                </td>
                                                {/* Total */}
                                                <td className="px-4 py-4 text-slate-700">
                                                    ₹{itemTotal.toFixed(2)}
                                                </td>


                                                {/* Delete */}
                                                <td className="px-4 py-4">

                                                    <button type="button"
                                                        disabled={fields.length === 1} onClick={() => remove(index)} className="text-red-500 hover:text-red-700 disabled:opacity-40 disabled:cursor-not-allowed" >
                                                        Delete
                                                    </button>

                                                </td>



                                            </tr>
                                        )
                                    })}
                                </tbody>

                            </table>
                        </div>
                        {/* Add Item */}
                        <button type="button" onClick={() =>
                            append({
                                product: "",
                                quantity: 1,
                                unitPrice: 0
                            })
                        } className="mt-4 text-sm font-medium text-indigo-600 hover:text-indigo-800">
                            + Add Another Item
                        </button>

                    </div>
                    {/* Bottom Section */}

                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Notes */}
                        <div>

                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Notes
                            </label>

                            <textarea rows="4" placeholder="Enter notes..." {...register("notes")}
                                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none resize-none focus:border-indigo-500" />

                        </div>
                        {/* Summary */}
                        <div className="flex justify-end">
                            <div className="w-full max-w-sm space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">
                                        Subtotal
                                    </span>

                                    <span className="font-medium">
                                        ₹{subtotal.toFixed(2)}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">
                                        Tax (18%)
                                    </span>

                                    <span className="font-medium">
                                        ₹{tax.toFixed(2)}
                                    </span>
                                </div>
                                <div className="border-t pt-3 flex justify-between">

                                    <span className="font-semibold text-slate-900">
                                        Total
                                    </span>

                                    <span className="text-lg font-bold text-indigo-600">
                                        ₹{grandTotal.toFixed(2)}
                                    </span>

                                </div>
                            </div>
                        </div>

                    </div>


                    <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
                        <button type="button" onClick={handleClear}
                            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                            Clear
                        </button>
                        <button type="submit" disabled={isSubmitting || loadingProducts || products.length === 0}
                            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50">
                            {isSubmitting
                                ? "Saving..."
                                : "Save Purchase"
                            }
                        </button>
                    </div>
                </form>
            </div >



        </div >
    )
}

export default Purchases