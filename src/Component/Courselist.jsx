import React, { useState } from 'react'
import Container from './layout/Container'
import Title from './ui/Title'
import CourseCard from './ui/CourseCard'
import MERNimage from '../assets/mernimg.png'
import UXUIimage from '../assets/uxui.png'
import EDITINGimage from '../assets/editing.png'
import Flex from './layout/Flex'
import Button from './layout/Button'


const Courselist = () => {
    let [courseCount, setCourseCount] = useState(3)

    let courselist = [
        {
            name: "MERN Stack Development",
            dep: "Web and Software",
            price: "1,20000 BDT",
            thm: MERNimage,
        },
        {
            name: "UI/UX Design",
            dep: "Graphics & Multimedia",
            price: "1,20000 BDT",
            thm: UXUIimage
        },
        {
            name: "Professional Video Editing",
            dep: "Films & Media",
            price: "1,20000 BDT",
            thm: EDITINGimage
        },
        {
            name: "Professional Video Editing",
            dep: "Films & Media",
            price: "1,20000 BDT",
            thm: EDITINGimage
        },
        {
            name: "UI/UX Design",
            dep: "Graphics & Multimedia",
            price: "1,20000 BDT",
            thm: UXUIimage
        },
        {
            name: "MERN Stack Development",
            dep: "Web and Software",
            price: "1,20000 BDT",
            thm: MERNimage,
        },
    ]


    let handleShowCourse = () => {
        setCourseCount(courselist.length)
    }


    // console.log(courselist.slice(0,courseCount))

    let showCourse = courselist.slice(0, courseCount)

    console.log(showCourse)

    return (
        <section>
            <Container>
                <Title main_title="আমাদের কোর্স সমুহ" sub_title="আমাদের সমস্ত কোর্স সুদক্ষ মেন্টর দ্বারা পরিচালিত  এবং সমৃদ্ধ রিসোর্স দ্বারা পরিপূর্ণ" />
                <div className=" grid md:grid-cols-3 gap-3 flex-col md:flex-row mt-[62px]">
                    {

                        showCourse.map((Citem) => (
                            <CourseCard course={Citem} />

                        ))


                    }

                </div>

                <Button onClick={handleShowCourse} className='bg-[#415a77] block mx-auto text-2xl mt-[41px] py-1 px-[50px] rounded-[10px]' title="আরও কোর্স দেখুন" />





            </Container>
        </section>
    )
}

export default Courselist