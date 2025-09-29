import React from 'react'

const ReadListDetails = ({single}) => {
    const {image, bookName, author,tags, totalPages, rating} = single
  return (
    <div className='flex flex-wrap p-2 shadow-sm my-4 border border-gray-200'>
        <div className='w-40 bg-gray-100 p-4 flex justify-center'>
            <img className='h-30 w-auto' src={image} alt="" />
        </div>
        <div className='w-120 px-4'>
            <div>
                <h1 className='text-lg font-bold'>{bookName}</h1>
                <p className='text-sm text-gray-500 font-medium'>By: {author} </p>
            </div>

            <div className='py-4  w-full'>
                {
                    tags.map((tag , index)=> <button key={index} className='btn btn-sm shadow-none border-none rounded-full mr-4 bg-gray-100 text-green-400'>{tag}</button>)
                }                
            </div>

            <div>
                <ul>
                    <li>Total Page : {totalPages}</li>
                    <li>Rating : {rating}</li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default ReadListDetails