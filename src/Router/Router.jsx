import React from 'react';
import { createBrowserRouter } from 'react-router';
import Home from '../Home/Home';
import Login from '../Login/Login';
import RootLayOut from '../RootLayOut';

const Router = createBrowserRouter([
    {
        path: '/',
        Component: RootLayOut,
        children:[
            {
                index: true,
                Component: Home
            },
            {
                path:'/login',
                Component: Login
            }
        ]
    }
])




export default Router;