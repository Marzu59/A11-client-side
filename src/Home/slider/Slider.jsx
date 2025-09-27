import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';



const Slider = () => {
    return (
        <div className='lg:mx-7'>

            <h1 className='text-center'>slider</h1>
            <div>
                <Swiper className='relative md:max-w-[900px] max-w-[370px]'
             effect={'coverflow'}
             spaceBetween={0}
             grabCursor={true}  centeredSlides={true} loop={true}   slidesPerView={'auto'}  
             coverflowEffect={{
                rotate: 0, 
                stretch: 0,
                depth: 300,
                modifier:1,
                slideShadows: false,
                
             }} pagination={{clickable: true}} navigation={true}   modules={[EffectCoverflow, Pagination, Navigation]} >

                <SwiperSlide className=' max-w-[260px]   '>
                    <img className=' h-max rounded-md  w-full object-cover' src="https://images.unsplash.com/photo-1522556189639-b150ed9c4330?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                </SwiperSlide>
                <SwiperSlide  className='  max-w-[260px]  ' >
                    <img className=' h-max rounded-md w-full object-cover' src="https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?q=80&w=766&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                </SwiperSlide>
                <SwiperSlide className='  max-w-[260px]  '>
                    <img className=' w-full  h-max rounded-md object-cover' src="https://i.postimg.cc/sgjDFfnv/photo-1507003211169-0a1dd7228f2d-q-80-w-1587-auto-format-fit-crop-ixlib-rb-4-1.jpg" alt="" />
                </SwiperSlide>
                <SwiperSlide className='   max-w-[260px] '>
                    <img className=' w-full h-max rounded-md  object-cover' src="https://images.unsplash.com/photo-1522556189639-b150ed9c4330?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                </SwiperSlide>
                <SwiperSlide  className='max-w-[260px]  ' >
                    <img className=' w-full h-max rounded-md  object-cover' src="https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?q=80&w=766&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                </SwiperSlide>
                <SwiperSlide className=' max-w-[260px] '>
                    <img className=' w-full h-max rounded-md object-cover' src="https://i.postimg.cc/sgjDFfnv/photo-1507003211169-0a1dd7228f2d-q-80-w-1587-auto-format-fit-crop-ixlib-rb-4-1.jpg" alt="" />
                </SwiperSlide>
                
                
                
                
                
                
                </Swiper>        
            </div>
                




        </div>
    );
};

export default Slider;
































// Ignore this code
// import React, { useState, useEffect } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { EffectCoverflow, Pagination, Navigation } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/effect-coverflow';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';

// const Slider = () => {
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  
//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth < 1024);
//     };
    
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-center mb-8">Coverflow Gallery</h1>
      
//       <div className="relative">
//         <Swiper
//           effect={'coverflow'}
//           grabCursor={true}
//           centeredSlides={true}
//           loop={true}
//           slidesPerView={isMobile ? 1.5 : 2.5}
//           coverflowEffect={{
//             rotate: isMobile ? 15 : 0,
//             stretch: isMobile ? 30 : 0,
//             depth: isMobile ? 150 : 200,
//             modifier: isMobile ? 1.2 : 1.5,
//             slideShadows: true,
//           }}
//           pagination={{
//             clickable: true,
//             type: isMobile ? 'fraction' : 'bullets',
//           }}
//           navigation={true}
//           modules={[EffectCoverflow, Pagination, Navigation]}
//           className="mySwiper"
//         >
//           {[
//             "https://images.unsplash.com/photo-1522556189639-b150ed9c4330?q=80&w=687&auto=format&fit=crop",
//             "https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?q=80&w=766&auto=format&fit=crop",
//             "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1587&auto=format&fit=crop",
//             "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=688&auto=format&fit=crop",
//             "https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=699&auto=format&fit=crop",
//             "https://images.unsplash.com/photo-1567532939604-b6b5b0db2004?q=80&w=687&auto=format&fit=crop"
//           ].map((src, index) => (
//             <SwiperSlide key={index}>
//               <div className="relative rounded-xl overflow-hidden shadow-lg">
//                 <img 
//                   src={src} 
//                   alt={`Slide ${index + 1}`}
//                   className="w-full h-64 object-cover"
//                 />
//                 <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
//                   <h3 className="font-semibold">Slide {index + 1}</h3>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
      
//       <div className="mt-8 text-center text-gray-600">
//         <p>Swipe or use navigation arrows to browse the gallery</p>
//       </div>
//     </div>
//   );
// };

// export default Slider;