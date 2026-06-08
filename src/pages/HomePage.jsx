import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

import Hero from '../components/Hero'
import About from '../components/About'
import WhatIDo from '../components/WhatIDo'
import Skills from '../components/Skills'
import LearningJourney from '../components/LearningJourney'

const Portfolio = () => {

    return (
        <div className='bg-[#1E1E1E] text-[#B3B3B3] ubuntu-font overflow-hidden! m-0! scroll-smooth p-[10px] md:p-[25px] pb-[50px]! md:pb-[100px]!'>
         
                {/* hero-section */}
                <Hero />
                {/* about-section */}
                <About />
                {/* what i do-section */}
                <WhatIDo />
                {/* skills-section */}
                <Skills />

                {/* My-learning-jouney */}
                <LearningJourney />
           
        </div>
    )
}

export default Portfolio
