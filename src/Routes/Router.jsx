import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root/Root';
import Home from '../Pages/Home/Home';
import Error from '../Pages/ErrorPage/Error';
import BookDetails from '../components/BookDetails/BookDetails';
import ListedBook from '../Pages/ListedBook/ListedBook';
import Chart from '../Pages/Graph/Chart';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement:<Error></Error>,
    children:[
        {
            index:true,
            path:'/',
            loader:() => fetch('booksData.json'),
            Component: Home
        },
        {
          path:'/books/:id',
          loader: () => fetch('booksData.json'),
          Component: BookDetails
        },
        {
          path:'list_book',
          loader: () => fetch('booksData.json'),
          Component:ListedBook
        },
        {
           path: 'pages_to_read',
           loader: () => fetch('booksData.json'),
           Component: Chart
        }
    ]
  },
]);