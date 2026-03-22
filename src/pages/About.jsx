import React from 'react'
import Title from '../components/Title';
import { assets } from '../assets/assets';

export const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={"ABOUT"} text2={"US"}/>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius quibusdam tempore aspernatur assumenda iste veritatis maiores qui, harum quo doloribus ducimus temporibus ut deserunt, quis dicta dolores obcaecati voluptate vel!</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum nostrum mollitia molestiae cumque labore nam quam porro eos veniam, quasi sit dignissimos nemo alias facere corrupti odit laboriosam omnis error!</p>
        </div>
      </div>
    </div>
  )
};

