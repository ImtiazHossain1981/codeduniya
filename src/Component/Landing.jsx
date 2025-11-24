import React from 'react'
import Button from './layout/Button'
import Container from './layout/Container'
import image from '../assets/img.png'

const Landing = () => {
  return (
    <div>
        <Container>
          <div className='flex flex-col md:flex-row gap-y-3 md:gap-y-0 justify-end mt-24 mb-12 pb-48 '>
              <div className='text-white w-full md:w-1/2'>
            <h2 className=' text-2xl md:text-[50px] font-bold leading-24'>দেশের সর্ব বৃহৎ আইটি ট্রেনিং প্লাটফর্ম </h2>
            <p className='mt-5  md:text-[20px] leading-10'>আইটি ট্রেনিং এর মাধ্যমে নিজেকে স্বাবলম্বী করুন। নিজেকে <br /> আইটি এক্সপার্ট হিসেবে গড়ে তুলুন</p>
              <Button className='bg-[#415a77] py-1 px-3 md:px-[58px] rounded-[10px] md-4 md:mt-10' title="কোর্স দেখুন" />
            </div>

            <div className=' w-full md:w-1/2 flex justify-end'>
                <img className='rounded-2xl' src={image} alt="" />
            </div>

          </div>
        </Container>
    </div>
  )
}

export default Landing