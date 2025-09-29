import React from 'react'
import Book from './Book'

const Books = ({data}) => {
  return (
    <div className='py-12'>
        <h1 className='text-2xl text-center font-bold'>READ BOOKS</h1>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-10'>
        {
           data.map((item, index) => <Book key={index} item={item}></Book>) 
        }
        </div>
    </div>
  )
}

export default Books