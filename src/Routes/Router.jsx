import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root/Root';
import Home from '../Pages/Home/Home';
import Error from '../Pages/ErrorPage/Error';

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
        }
    ]
  },
]);