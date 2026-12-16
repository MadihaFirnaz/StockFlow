import React from "react";

const InventoryTable = ({ transactions, limit }) => {

    const displayedTransactions = limit
        ? transactions.slice(0, limit)
        : transactions;

    return (
        <div className="overflow-x-auto rounded-lg border border-gray-200">

            <table className="w-full text-left border-collapse bg-white text-sm text-gray-600">

                <thead className="bg-gray-50 text-gray-700 font-medium border-b border-gray-200">
                    <tr>
                        <th className="px-6 py-3">Date</th>
                        <th className="px-6 py-3">Type</th>
                        <th className="px-6 py-3">Reference</th>
                        <th className="px-6 py-3">Product</th>
                        <th className="px-6 py-3">SKU</th>
                        <th className="px-6 py-3">Stock Change</th>
                        <th className="px-6 py-3">Amount</th>
                        {/* <th className="px-6 py-3">Payment Status</th> */}
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">

                    {displayedTransactions.length > 0 ? (

                        displayedTransactions.map((item) => (

                            <tr
                                key={item.id}
                                className="hover:bg-slate-50/70 transition"
                            >

                                <td className="px-6 py-4 text-slate-900">
                                    {item.date}
                                </td>

                                <td className="px-6 py-4">
                                    <span
                                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset
                                        ${item.type === "Purchase"
                                                ? "bg-green-50 text-green-700 ring-green-600/20"
                                                : "bg-red-50 text-red-700 ring-red-600/20"
                                            }`}
                                    >
                                        {item.type}
                                    </span>
                                </td>

                                <td className="px-6 py-4 text-slate-600">
                                    {item.reference}
                                </td>

                                <td className="px-6 py-4 text-slate-900">
                                    {item.product}
                                </td>

                                <td className="px-6 py-4 text-slate-600">
                                    {item.sku}
                                </td>

                                <td className="px-6 py-4">
                                    <span
                                        className={`font-semibold ${item.stockChange > 0
                                            ? "text-green-600"
                                            : "text-red-600"
                                            }`}
                                    >
                                        {item.stockChange > 0 ? "+" : ""}
                                        {item.stockChange}
                                    </span>
                                </td>

                                <td className="px-6 py-4 font-medium text-slate-900">
                                    ₹{item.amount.toFixed(2)}
                                </td>

                                {/* <td className="px-6 py-4">
                                    <span
                                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset
                                        ${item.paymentStatus === "Paid"
                                                ? "bg-green-50 text-green-700 ring-green-600/20"
                                                : "bg-yellow-50 text-yellow-700 ring-yellow-600/20"
                                            }`}
                                    >
                                        {item.paymentStatus}
                                    </span>
                                </td> */}

                            </tr>

                        ))

                    ) : (

                        <tr>
                            <td
                                colSpan="7"
                                className="px-6 py-10 text-center text-gray-400"
                            >
                                No transactions found.
                            </td>
                        </tr>

                    )}

                </tbody>

            </table>

        </div>
    );
};

export default InventoryTable;