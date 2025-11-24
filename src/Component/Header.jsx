import React, { useState } from 'react'
import Container from './layout/Container'
import Button from './layout/Button'
import Flex from './layout/Flex'
import { FaBarsStaggered } from "react-icons/fa6";


const Header = () => {
  let[menuShow, setMenuShow]=useState(false)
  let handeToggleMenu = ()=>{
    setMenuShow(!menuShow)

  }
  return (
    <header className=' text-white '>
      <nav>
        <Container>
          <Flex className="justify-between items-center py-5 ">
            <img className='w-[100px] md:w-auto' src="logo.png" alt="logo" />
            <ul className={`${menuShow ? "block duration-500 w-full bg-Primary absolute top-[70px] left-0 p-2.5" :'hidden'}  md:text-white md:flex gap-7`}>
              <li>হোম</li>
              <li>আমাদের কোর্সসমহ</li>
              <li>যোগাযোগ</li>
              <li>ক্যারিয়ার গাইডলাইন</li>
            </ul>

            <Button className='bg-[#415a77] py-1 px-2 md:px-[58px] text-lg md:text-2xl rounded-[10px]' title="কোর্স দেখুন" />
            <FaBarsStaggered onClick={handeToggleMenu} className='md:hidden' />

          </Flex>






        </Container>

      </nav>
    </header>
  )
}

export default Header