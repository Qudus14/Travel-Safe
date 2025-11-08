import { Skeleton } from '@/components/ui/skeleton'
import React from 'react'

function HomeLoading() {
  return (
    <div className='container mx-auto px-3 md:px-0 flex flex-col md:flex-row pt-5 md:pt-10 gap-x-4'>
       <div className='flex-col hidden md:block w-1/4'>
       <Skeleton className='md:h-[300px] h-[205px] md:w-[300px] mb-5 w-full rounded-xl'/>
       <Skeleton className='md:h-[300px] h-[205px] md:w-[300px] mb-5 w-full rounded-xl'/>
       <Skeleton className='md:h-[300px] h-[205px] md:w-[300px] mb-5 w-full rounded-xl'/>
       <Skeleton className='md:h-[300px] h-[205px] md:w-[300px] mb-5 w-full rounded-xl'/>
       </div>
       <div className='w-full md:w-3/4'>
        <Skeleton className='h-[70px] w-full mb-2 rounded-xl'/>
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

export default HomeLoading
