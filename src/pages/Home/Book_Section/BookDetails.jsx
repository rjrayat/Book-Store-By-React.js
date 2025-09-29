import React from 'react'
import { Link } from 'react-router'
import { useLoaderData, useNavigate, useParams } from 'react-router'
import { addToStorage } from '../../../Utility/storage'

const BookDetails = () => {
  const navigate = useNavigate()
  const {id} = useParams()
  const intId = parseInt(id)
  const data = useLoaderData()
  const singleData = data.find(item => item.bookId === intId);
  const {image, author, bookName, category, review, rating, yearOfPublishing, tags, totalPages, publisher, bookId} = singleData;

  const readHandler = id =>{
    addToStorage(id)
  }

  return (
    <>
    <div className='h-auto w-full grid grid-cols-1 md:grid-cols-2'>

      <div className='h-auto w-12/12 p-8'>
        <div className='bg-gray-100 p-8 rounded-2xl'>
          <img className='h-100 w-auto mx-auto' src={image} alt="" />
        </div>
      </div>
      <div className='h-auto w-12/12 px-2 py-2'>
        <div className=' p-8 rounded-2xl'>

          <div>
            <h1 className='text-2xl font-bold'>{bookName}</h1>
            <p className='text-md text-gray-500 font-medium'>By: {author} </p>
          </div>

          <div className='my-2'> <hr className=' text-gray-200' /></div>

          <div>
            <p>{category} </p>
          </div>

          <div className='my-2'> <hr className=' text-gray-200' /></div>

          <div>
            <p className='text-xs font-light text-gray-500'><b>Review </b> : {review}</p>
          </div>

          <div className='py-4  w-full'>
                {
                    tags.map((tag , index)=> <button key={index} className='btn btn-sm shadow-none border-none rounded-full mr-4 bg-gray-100 text-green-400'>{tag}</button>)
                }                
          </div>

          <div className='my-2'> <hr className=' text-gray-200' /></div>

          <div>
            <table>
              <tbody>
                <tr>
                  <td className='text-xs text-gray-500 w-40'>Number of Pages</td>
                  <td  className='text-xs'>{totalPages}</td>
                </tr>
                <tr>
                  <td className='text-xs text-gray-500 w-40'>Publisher</td>
                  <td className='text-xs'>{publisher}</td>
                </tr>
                <tr>
                  <td className='text-xs text-gray-500 w-40'>Year of Publishing</td>
                  <td className='text-xs'>{yearOfPublishing}</td>
                </tr>
                <tr>
                  <td className='text-xs text-gray-500 w-40'>Rating</td>
                  <td className='text-xs'>{rating}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='flex gap-x-4 pt-6'>
            <button onClick={()=> readHandler(bookId)} className="btn btn-outline btn-accent">Add to Booklist</button>
            <button className="btn btn-outline btn-info">Add to Wishlist</button>
          </div>

        </div>
        
      </div>

      
    </div>

    <div className='flex justify-center pb-10'>
      <Link>
      <button onClick={() => navigate(-1)} className='btn'>Go Back</button>
      </Link>
    </div>
    </>
    
  )
}

export default BookDetails