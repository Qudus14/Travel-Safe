"use client";

import React, { useState } from 'react'
import { Input } from '../ui/input'
import { PopularFilter } from '../filter-ui/popular-filter';
import { Activites } from '../filter-ui/activities';
import { FilterBy } from '../filter-ui/filter-by';

function SearchFilter() {
	const [searchTerm, setSearchTerm] = useState("");
  return (
    <div className='flex-col hidden md:block w-1/4'>
      	<div className="flex-col border bg-gray-100 rounded-md p-3 items-center space-y-2">
				<p className="text-gray-500 font-semibold text-sm">
					Search by property name
				</p>
				<Input
					type="text"
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
					placeholder="Where are you going ?"
					className="w-full px-4 py-1 border border-gray-300 rounded-md outline-none placeholder:text-sm"
				/>
			</div>
            <div>

			<div className="flex-col items-center py-2">
				<p className='p-1 text-base ml-3 font-semibold text-gray-600'>Filter by</p>
				<div className='border flex-col rounded-md'>
					<p className='bg-gray-100 text-gray-500 p-2 border-b text-sm font-semibold'>Your budget by day</p>
					<div className='p-2'>
						<FilterBy />
					</div>
				</div>
			</div>


			<div className="flex-col items-center py-2">
				<div className='border flex-col rounded-md'>
					<p className='bg-gray-100 text-gray-500 p-2 border-b text-sm font-semibold'>Ratings</p>
					<p className='p-2 text-sm font-meduim text-gray-500'>Show only ratings more than</p>
					<div className='flex border rounded-md items-start mx-2 mb-2'>
					<p className='p-2 border-r'>1 star</p>
					<p className='p-2 border-r'>2 star</p>
					<p className='p-2 border-r'>3 star</p>
					<p className='p-2 border-r'>4 star</p>
					<p className='p-2'>5 star</p>
					</div>
				</div>
			</div>


			<div className="flex-col items-center py-2">
				<div className='border flex-col rounded-md'>
					<p className='bg-gray-100 text-gray-500 p-2 border-b text-sm font-semibold'>Popular Filters</p>
					<div className='p-2'>
						<PopularFilter/>
					</div>
				</div>
			</div>

			<div className="flex-col items-center py-2">
				<div className='border flex-col rounded-md'>
					<p className='bg-gray-100 text-gray-500 p-2 border-b text-sm font-semibold'>Activites</p>
					<div className='p-2'>
						<Activites />
					</div>
				</div>
			</div>


			
		</div>
    </div>
  )
}

export default SearchFilter
