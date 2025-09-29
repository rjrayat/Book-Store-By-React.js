import React from 'react'
import { createBrowserRouter } from "react-router";
import Root from '../pages/Root/Root';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import BookDetails from '../pages/Home/Book_Section/BookDetails';
import ReadList from '../pages/Readlist/ReadList';


export  const  router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        path:"/",
        loader:()=> fetch("booksData.json"),
        Component: Home
      },
      {
        path:'/about',
        Component: About,
      },
      {
        path:"/book-details/:id",
        loader: () => fetch('booksData.json'),
        Component: BookDetails
      },
      {
        path:"/readlist",
        loader: () => fetch('booksData.json'),
        Component: ReadList
      }
    ]
  },
  {
    path:"*",
    Component: ErrorPage,
  }
]);