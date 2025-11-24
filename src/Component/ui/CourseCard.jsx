import React from 'react'
import Button from '../layout/Button'


const CourseCard = ({ course }) => {
  return (
    <div className='bg-[#415A77] text-white rounded-[25px]'>
      <div className='p-4'>
        <img src={course.thm} alt="" />
        <h4 className='text-[15px] font-medium'>{course.dep}</h4>
        <h2 className='font-bold text-2xl'>{course.name}</h2>
        <flex className=' justify-between'>
          <div>
            <h3>
              Rating | 450 Reviews
            </h3>
            <h3 className='text-2xl font-extrabold'>1,20000 BDT</h3>
            <Button className='bg-Primary text-xl px-[19px] rounded-[15px]' title='ডিসকাউন্ট'></Button>
          </div>
        </flex>
      </div>
    </div>
  )
}

export default CourseCard