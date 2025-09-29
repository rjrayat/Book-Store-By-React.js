import React, { Suspense } from 'react'
import Hero from './Hero/Hero'
import Books from './Book_Section/Books'
import { useLoaderData } from 'react-router'

const Home = () => {
  const data = useLoaderData()

  return (
    <Suspense>
      <Hero></Hero>
      <Books data={data}></Books>
    </Suspense>
    
  )
}

export default Home