import React, { useRef } from 'react'
import GradientButton from '../components/GradientButton'
import { gsap } from "gsap";
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from "gsap/SplitText";
import photo1 from "../assets/images/photo1.png"

gsap.registerPlugin(useGSAP,ScrollTrigger,SplitText);

const Hero = () => {

  const heroRef = useRef(null);

  useGSAP(() => {

   
    ScrollTrigger.create({
      trigger: heroRef.current,        
      start: "top top",
      end: "bottom top",
      pin: true,
      pinSpacing: false,
      scrub: 1
    });

  
    SplitText.create("h1", {
      type: "lines, words",
      mask: "lines",
      autoSplit: true,
      onSplit(self) {
        gsap.from(self.words, {
          y: 100,
          opacity: 0,
          delay: 0.2,
          stagger: 0.1,
        });
      }
    });


    SplitText.create("h2", {
      type: "lines, words",
      mask: "lines",
      autoSplit: true,
      onSplit(self) {
        gsap.from(self.words, {
          y: 100,
          opacity: 0,
          stagger: 0.15,
          delay: 0.4,
        });
      }
    });


    gsap.from(".gradient-btn", {
      opacity: 0,
      y: 40,
      duration: 0.5,
      ease: "power2.out",
      delay: 1.3, 
    });

  
  

  }, { scope: heroRef });

  return (
    <>
      <div ref={heroRef} className='relative overflow-hidden z-0'>

   
        <div className="main-container h-screen flex flex-col lg:justify-center items-start lg:py-12 max-lg:pt-40">
          <h1 className="text-3xl lg:text-[2.5vw] uppercase font-heading font-semibold">Tushar Vashishtha</h1>
          <h2 className="text-6xl lg:text-[8vw] font-heading font-bold leading-[1] tracking-tight mt-3 mb-6">Frontend web <span className='text-stroke'> Devloper </span></h2>
          <GradientButton text="Let's Talk" link="mailto:john@gmail.com" className="gradient-btn" />
        </div>

        {/* shape */}
        <div className="star absolute -z-1 hidden md:block top-1/4 right-4 md:right-10 lg:top-1/7 lg:right-[6%] opacity-50 lg:opacity-80">
         <img src={photo1} alt="photo" className="w-32 md:w-60 lg:w-auto max-w-lg" />
        </div>
        
      </div>
    </>
  )
}

export default Hero