import React from 'react'
import Container from './layout/Container'
import Category_item from './ui/Category_item'
import Gdicon from "../assets/gd.png"
import networkicon from "../assets/network.png"
import softwareicon from "../assets/software.png"
import filmstripicon from "../assets/filmstrip.png"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import { GrPrevious } from "react-icons/gr";
import { GrNext } from "react-icons/gr";

const Category = () => {

    let items = [
        {
            name: "গ্রাফিকস",
            icon: Gdicon
        },
        {
            name: "নেটওয়ার্কিং",
            icon: networkicon
        },
        {
            name: "সফটওয়্যার",
            icon: softwareicon
        },
        {
            name: "ফিল্ম মিডিয়া",
            icon: filmstripicon
        },
        {
            name: "নেটওয়ার্কিং",
            icon: networkicon
        },
        {
            name: "সাইবার সিকিউরিটি",
            icon: Gdicon
        },

    ]


    function NextArrow(props) {
        const { className, style, onClick } = props;
        return (
            <div
                className={className}
                style={{ ...style, display: "inline-block", fontSize: "30px", position: "absolute", top: "40%", right: "0px", background: "gray", borderRadius: "12px" }}
                onClick={onClick}
            >
                <GrNext />
            </div>
        );
    }

    function PrevArrow(props) {
        const { className, style, onClick } = props;
        return (
            <div
                className={className}
                style={{ ...style, display: "inline-block", fontSize: "30px", position: "absolute", top: "40%", left: "-100px", zIndex: "999", background: "gray", borderRadius: "12px" }}
                onClick={onClick}
            >
                <GrPrevious />

            </div>
        );
    }




    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    arrows: false,
                    // nextArrow: false,
                    // prevArrow:false,
                    // autoplay:true

                }
            },
        ]

    };



    return (
        <section>
            <div className='absolute w-full top-[-140px]'>
                <Container>

                    <Slider{...settings}>

                        {items.map((cItem) => (
                            <Category_item item={cItem} />


                        ))}




                    </Slider>





                </Container>
            </div>


        </section>
    )
}

export default Category