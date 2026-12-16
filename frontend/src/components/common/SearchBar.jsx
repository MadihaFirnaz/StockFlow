import React from 'react'
import { SearchIcon } from "lucide-react";

const SearchBar = ({ value, onChange, placeholder }) => {
    return (
        <div className='relative flex items-center w-full sm:max-w-xs h-10 rounded-lg bg-slate-50 border border-slate-200 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 overflow-hidden transition'>
            <SearchIcon className="grid place-items-center h-full w-10 text-gray-400 p-2" />

            <input type='text' placeholder={placeholder} value={value} onChange={(e) =>
                onChange(e.target.value)} className='w-full h-full bg-transparent outline-none text-sm text-slate-700 pr-3 placeholder-slate-400' />
        </div>

    )
}

export default SearchBar