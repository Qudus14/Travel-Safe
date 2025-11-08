import { Skeleton } from '@/components/ui/skeleton'
import React from 'react'

function TaxiLoading() {
  return (
    <div className='flex flex-col md:flex-row gap-4 flex-1 mt-8 mb-5 px-5 md:px-14'>
       <div className='w-full md:w-1/4'>
       <Skeleton className='md:h-[300px] h-[205px] md:w-[300px] w-full rounded-xl'/>       
       </div>
       <div className='flex-1'>
        <Skeleton className='h-[300px] w-full mb-5 rounded-xl'/>
        <Skeleton className='h-[300px] w-full mb-5 rounded-xl'/>
        <Skeleton className='h-[300px] w-full mb-5 rounded-xl'/>
        <Skeleton className='h-[300px] w-full mb-5 rounded-xl'/>
        <Skeleton className='h-[300px] w-full mb-5 rounded-xl'/>
        <Skeleton className='h-[300px] w-full mb-5 rounded-xl'/>
       </div>
    </div>
  )
}

export default TaxiLoading
