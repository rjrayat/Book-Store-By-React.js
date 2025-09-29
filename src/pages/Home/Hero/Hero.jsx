import React from 'react'

const Hero = () => {
  return (
    <div className="hero bg-gray-100 min-h-96 rounded-2xl">
        <div className="hero-content flex-col lg:flex-row-reverse">
            <img
            src="hero.webp"
            className=" h-120 rounded-lg "
            />
            <div>
            <h1 className="text-5xl font-bold py-6 capitalize">Books to Freshen up <br /> your bookshelf</h1>
            
            <button className="btn btn-primary">View the List</button>
            </div>
        </div>
    </div>
  )
}

export default Hero