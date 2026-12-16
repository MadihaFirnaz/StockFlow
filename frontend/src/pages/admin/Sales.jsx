import React from 'react'
import PageHeader from '../../components/common/Pageheader'
import { ReceiptText } from 'lucide-react';
import { useForm, useFieldArray } from "react-hook-form";

const Sales = () => {
    const {
        register,
        handleSubmit,
        reset,
        control,
        watch,
        formState: { errors, isSubmitting }
    } = useForm(
        {
            defaultValues: {
                customer: "",
                saleDate: "",
                paymentStatus: "",
                items: [
                    {
                        product: "",
                        quantity: 1,
                        unitPrice: 0
                    }
                ],
                notes: ""
            }
        }
    );
    const { fields, append, remove } = useFieldArray({
        control,
        name: "items"
    });
    const items = watch("items")

    const subtotal = items.reduce((total, item) => {
        const quantity = Number(item.quantity) || 0;
        const unitPrice = Number(item.unitPrice) || 0;

        return total + quantity * unitPrice;
    }, 0);
    const taxRate = 18;
    const tax = subtotal * (taxRate / 100)
    const grandTotal = subtotal + tax;

    const onSubmit = (data) => {
        const saleData = {
            ...data,
            subtotal,
            tax,
            grandTotal
        };

        console.log(saleData);

        reset();
    }


    return (
        <div className="mb-6" >
            <PageHeader title="Sales" description="Create sales invoices and reduce stock from your inventory" />

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm mt-6" >
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div className='flex gap-3 '>
                        <ReceiptText />
                        <h1 className="text-xl font-bold text-indigo-600">Sales Invoice</h1>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-slate-500">Invoice #</p>
                        <p className="font-semibold text-slate-800">SAL-001</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6">

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1"> Customer</label>
                            <input type="text" placeholder='Enter Name' {...register("customer", { required: "Customer name is required" })} className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" />
                            {errors.customer && (
                                <p className='mt-1 text-xs text-red-500'>
                                    {errors.customer.message}
                                </p>)}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Sale Date</label>
                            <input type="date" {...register("saleDate", { required: "Sale date is required" })} className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" />
                            {errors.saleDate && (
                                <p className='mt-1 text-xs text-red-500'>
                                    {errors.saleDate.message}
                                </p>)}

                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Payment status</label>
                            <select {...register("paymentStatus", { required: "Payment status is required" })} className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" >
                                <option value="">Select Payment </option>
                                <option value="Paid">Paid </option>
                                <option value="Pending">Pending </option>
                            </select>
                            {errors.paymentStatus && (<p className='mt-1 text-xs text-red-500'>
                                {errors.paymentStatus.message}
                            </p>)}
                        </div>
                    </div>
                    {/* Items Section */}
                    <div className='mt-8'>
                        <h2 className="text-lg font-semibold text-slate-900 mb-4">Sales Items</h2>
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

                                        return (
                                            <tr key={item.id}>
                                                <td className="px-4 py-4">

                                                    <select {...register(`items.${index}.product`, {
                                                        required: "Product is required"
                                                    })}
                                                        className="w-full min-w-40 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500">

                                                        <option value="">
                                                            Select product
                                                        </option>

                                                        <option value="Wireless Mouse">
                                                            Wireless Mouse
                                                        </option>

                                                        <option value="Keyboard">
                                                            Keyboard
                                                        </option>

                                                        <option value="Monitor">
                                                            Monitor
                                                        </option>

                                                    </select>
                                                    {errors.items?.[index]?.product && (
                                                        <p className="mt-1 text-xs text-red-500">
                                                            {errors.items[index].product.message}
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
                                                            value: 0.01,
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
                        <button type="button" onClick={() => reset()}
                            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                            Clear
                        </button>
                        <button type="submit" disabled={isSubmitting}
                            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50">
                            {isSubmitting
                                ? "Saving..."
                                : "Save Sale"
                            }
                        </button>
                    </div>
                </form>
            </div >



        </div >
    )
}

export default Sales