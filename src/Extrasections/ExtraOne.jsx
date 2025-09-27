import React from 'react';
import { FaFacebook } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";

const ExtraOne = () => {
    return (
        <div className='mx-4'>
               <h1 className='text-center font-bold text-2xl mb-3'>Meet Our Volunteers</h1>
            <div className='  grid grid-cols-1    gap-3 lg:flex lg:justify-center'>

                <div className='bg-[#f5f5f5] rounded-md p-2 '>

                    <img className='lg:w-[305px] lg:h-[298px] rounded-md' src="https://images.unsplash.com/photo-1485206412256-701ccc5b93ca?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHJhbmRvbSUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D" alt="" />
                     <h2 className='font-bold text-xl text-center'> Ahmet Sharif </h2>
                     <div className='flex gap-2  justify-center'>
                        <FaFacebook></FaFacebook>
                        <IoLogoInstagram></IoLogoInstagram>
                     </div>

                    </div>           
                <div className='bg-[#f5f5f5] rounded-md p-3'>

                    <img className='lg:w-[305px] lg:h-[298px] rounded-md lg:object-cover overflow-hidden'  src="https://plus.unsplash.com/premium_photo-1689629870780-5d0e655383e6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fG1hbnxlbnwwfHwwfHx8MA%3D%3D" alt="" />
                      <h2 className='font-bold text-xl text-center'>Alis Al Islam</h2>
                       <div className='flex gap-2  justify-center'>
                        <FaFacebook></FaFacebook>
                        <IoLogoInstagram></IoLogoInstagram>
                     </div>

                    </div>           
                <div className='bg-[#f5f5f5] rounded-md p-3'>

                    <img className='lg:w-[305px] lg:h-[298px] rounded-md lg:object-cover overflow-hidden' src="https://images.unsplash.com/photo-1583195763986-0231686dcd43?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                       <h2 className='font-bold text-xl text-center'> Hasib Islam </h2>    
                        <div className='flex gap-2  justify-center'>
                        <FaFacebook></FaFacebook>
                        <IoLogoInstagram></IoLogoInstagram>
                     </div>
                       
                    </div>           
                  
            </div>



            
        </div>
    );
};

export default ExtraOne;