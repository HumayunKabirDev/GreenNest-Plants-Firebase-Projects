import React, { useRef } from 'react'
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import banner1 from '/public/banner1.webp'
import banner2 from '/public/banner2.webp'
import banner3 from '/public/banner3.webp'
import Container from './Container';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { FaCircleArrowRight, FaCircleArrowLeft  } from "react-icons/fa6";
import { Link } from 'react-router';

const Banner = () => {

    const swiperBtn = useRef(null)

    const slider = [
        {
            id: 1,
            image: banner1,
            title: 'Beautyful Plants & Flowers',
            subtitle: 'Plants are photosynthetic and contain a green pigment called chlorophyll, which enables plants to convert energy from the sun into food.'
        },
        {
            id: 2,
            image: banner2,
            title: 'Cultivating Sustainable Futures',
            subtitle: 'Plants are photosynthetic and contain a green pigment called chlorophyll, which enables plants to convert energy from the sun into food.'
        },
        {
            id: 3,
            image: banner3,
            title: 'Avenue Trees  Best Collections',
            subtitle: 'Plants are photosynthetic and contain a green pigment called chlorophyll, which enables plants to convert energy from the sun into food.'
        },
    ]

    return (
        <div className='relative my-3'>
            <Swiper
                modules={[Autoplay, Navigation, Pagination]}
                spaceBetween={50}
                slidesPerView={1}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                loop={true}
                effect="fade"
                speed={2500}
                onSwiper={(swiper) => (swiperBtn.current = swiper)}
            >
                {
                    slider.map(slide => (
                        <SwiperSlide key={slide.id}>
                            <div className='bg-no-repeat bg-center bg-cover py-10 md:py-40 w-full  object-cover relative'
                                style={{ backgroundImage: `url(${slide.image})` }}
                            >
                                <div className="absolute inset-0 bg-black/30"></div>
                                <Container>
                                    <div className=" md:ml-20  relative ">
                                        <h2 className='text-[30px] md:w-[550px] text-center md:text-left md:text-[55px] font-semibold font-marcel text-[#00D100] md:text-[#006400]'>{slide.title}</h2>
                                        <p className='md:w-[550px] text-[14px] md:text-[16px] text-center md:text-left text-indigo-700 md:text-gray-600 py-5 font-sora'>{slide.subtitle}</p>
                                        <Link to="/plants" className='py-3 px-7 bg-gradient-to-r from-[#006400] block mx-auto md:mx-0 w-fit to-[#3CB371] rounded-[5px] shadow-md text-white'>Shop Now</Link>
                                    </div>
                                </Container>
                                <button onClick={() => swiperBtn.current?.slideNext()} className='text-[#3CB371] md:text-[#006400] text-[30px] md:text-[50px] absolute top-[33%] md:top-[50%] transform -translate-y-[50%] right-3 '><FaCircleArrowRight/></button>

                                <button onClick={() => swiperBtn.current?.slidePrev()} className='text-[#3CB371] md:text-[#006400] text-[30px] md:text-[50px] absolute top-[33%] md:top-[50%] transform -translate-y-[50%] left-3 '><FaCircleArrowLeft/></button>
                            </div>
                        </SwiperSlide>
                    ))
                }
            </Swiper>
        </div>
    )
}

export default Banner
