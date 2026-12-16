import React, { useState } from 'react'
import PageHeader from '../../components/common/Pageheader'
import SearchBar from '../../components/common/SearchBar'
import { history } from '../../data/inventoryData'
import InventoryTable from "../../components/common/InventoryTable";

const Inventory = () => {


    const [searchQuery, setSearchQuery] = useState('');
    const [transactionType, setTransactionType] = useState("All");

    const filteredTransactions = history.filter(item => {

        const matchesSearch =
            item.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.sku.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesType =
            transactionType === "All" ||
            item.type === transactionType;

        return matchesSearch && matchesType;
    });


    return (
        <div className="p-3">
            <PageHeader title="Inventory History" description="Track all stock movements from purchases and sales" />
            <div className='bg-white my-6 p-4 rounded-lg flex gap-3'>
                <select
                    value={transactionType}
                    onChange={(e) => setTransactionType(e.target.value)}
                    className="w-1/3 h-10 rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
                >
                    <option value="All">All Transactions</option>
                    <option value="Purchase">Purchases</option>
                    <option value="Sale">Sales</option>
                </select>
                <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search Transaction" />
            </div>
            <InventoryTable transactions={filteredTransactions} />

        </div >
    )
}

export default Inventory