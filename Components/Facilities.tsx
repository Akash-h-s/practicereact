import React from 'react'
import type { IconType } from "react-icons";
import {
    FaVideo,
    FaLaptop,
    FaRobot,
    FaComments,
    FaBasketballBall,
    FaSnowflake,
    FaMobileAlt,
    FaVideo as FaCctv,
    FaBus,
    FaBook
} from "react-icons/fa";

function Facilities() {
    const facilities1 = [
        {
            id: 1,
            name: "Smart Class",
            message: "Digital classrooms with projectors and interactive boards for enhanced learning.",
            Icon: FaVideo
        },
        {
            id: 2,
            name: "Robotics & STEM Programs",
            message: "Hands-on robotics and STEM activities that promote innovation and problem-solving.",
            Icon:FaRobot
        },
        {
            id: 3,
            name: "Professional Sports Coaching",
            message: "Cricket, football, basketball, karate, and more trained by certified coaches.",
            Icon:FaBasketballBall
        },
        {
            id:4,
            name:"Advanced Computer Labs",
            message:"Modern computer labs with the latest systems for programming and technology learning.",
            Icon:FaLaptop,
        },
        {
            id:5,
            name:"Spoken English & Personality Development",
            message:"Training to improve communication, confidence, and leadership skills.",
            Icon:FaComments

        }
    ]
    return (
        <div className='bg-[green]/50'>
            <div className='flex justify-center items-center'>
                <div className='relative'>
                    <h1 className='text-4xl text-bold text-bold text-center'>Facilities for Students</h1>
                    <h1 className='text-bold text-2xl'>Supporting education through benefits and resources</h1>
                </div>
            </div>
            <div className='grid grid-cols-2 flex justify-center items-center text-left ml-[10rem]'>
                <div className='w-[30rem]'>
                    {facilities1.map((item) => (
                        <div key={item.id} className="mt-[2rem] flex gap-4 items-start">

                            {/* Icon */}
                            {item.Icon && <item.Icon size={30} className="text-black bg-white h-[3rem] w-[4rem] px-2 rounded-2xl" />}

                            <div>
                                <h1 className="font-bold text-xl">{item.name}</h1>
                                <p>{item.message}</p>
                            </div>

                        </div>
                    ))}

                </div>
                <div className='w-[30rem]'>
                   {facilities1.map((item) => (
                        <div key={item.id} className="mt-[2rem] flex gap-4 items-start">

                            {/* Icon */}
                            {item.Icon && <item.Icon size={30} className="text-black bg-white h-[3rem] w-[4rem] px-2 rounded-2xl" />}

                            <div>
                                <h1 className="font-bold text-xl">{item.name}</h1>
                                <p>{item.message}</p>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </div>

    )
}

export default Facilities
