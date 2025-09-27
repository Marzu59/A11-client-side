import React from 'react';
import * as motion from "motion/react-client"
const ExtraTwo = () => {
    return (
        <div className='mx-4 mt-6'>

            <motion.div  className="  rounded-xl p-5 bg-center  bg-cover min-h-screen flex  justify-center   bg-[url('https://i.postimg.cc/3NJ49yW7/2212386573.jpg')] "  
            >

                  <div className='  flex flex-col       justify-center items-center  p-3  gap-3'>
                        <motion.h1 initial={{ opacity: 0, scale: 0, y:-100, }}  whileInView={

                            {
                            
                            y: 0,
                            opacity: 1,
                            scale: 1,
                            transition: {duration: 1},
                        }} viewport={{once: true}}
                          className='text-center md:w-max    border-white border-1  text-white text-2xl font-bold'> "To contribute one's own for Gaza" </motion.h1>

                                 {/* <motion.button  initial={{ opacity: 0, scale: 0 }}
                                 whileInView={{opacity: 1, scale: 1}}
                                 transition={{duration: 2}}
                                 viewport={{once: true}}
             className='btn w-max border-1  border-red-500'> Donate Us </motion.button> */}

             <motion.a  initial={{ opacity: 0, scale: 0 }}
                                 whileInView={{opacity: 1, scale: 1}}
                                 transition={{duration: 1}}
                                 viewport={{once: true}}  href="#_" className="box-border relative z-30 inline-flex items-center justify-center w-auto px-8 py-3 overflow-hidden font-bold text-white transition-all duration-300 bg-indigo-600 rounded-md cursor-pointer group ring-offset-2 ring-1 ring-indigo-300 ring-offset-indigo-200 hover:ring-offset-indigo-500 ease focus:outline-none">
    <span className="absolute bottom-0 right-0 w-8 h-20 -mb-8 -mr-5 transition-all duration-300 ease-out transform rotate-45 translate-x-1 bg-white opacity-10 group-hover:translate-x-0"></span>
    <span className="absolute top-0 left-0 w-20 h-8 -mt-1 -ml-12 transition-all duration-300 ease-out transform -rotate-45 -translate-x-1 bg-white opacity-10 group-hover:translate-x-0"></span>
    <span className="relative z-20 flex items-center text-sm">
        <svg className="relative w-5 h-5 mr-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
        Donate Us
    </span>
</motion.a>
                                 
                  </div>
                 
        

            </motion.div>


            
        </div>
    );
};

export default ExtraTwo;