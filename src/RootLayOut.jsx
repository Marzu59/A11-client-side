import React from 'react';
import Navbar from './Navbar/Navbar';
import Footer from './Footer/Footer';
import { Outlet } from 'react-router';

const RootLayOut = () => {
    return (
        <div>
            <Navbar></Navbar>

            <div className='min-h-screen'>
                <Outlet></Outlet>
            </div>
            

              
            <Footer></Footer>


            
        </div>
    );
};

export default RootLayOut;