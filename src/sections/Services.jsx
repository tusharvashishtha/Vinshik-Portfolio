import React from 'react'

const Services = () => {
  return (
    <>
      <div className="bg-white text-black">
        <div className='main-container pb-8 lg:pb-12'>
          <h3>Services in Detail</h3>
        </div>
      </div>

      <div className='relative'>
        <div className="bg-black text-white pt-16 lg:pt-20 pb-[40rem] sticky top-4">
          <div className="main-container grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-start">
            <div className='flex gap-6 lg:gap-8'>
              <span className="text-gray-400 text-lg lg:text-2xl font-heading tracking-wide block mb-4">01</span>
              <h2 className="text-[8vw] md:text-6xl font-heading font-bold leading-[1]">
                Education
              </h2>
            </div>

            <div className="flex items-end">
              <div className="text-xl lg:text-2xl leading-relaxed">
                <p className="font-light">JECRC University</p>
                <p>B.Tech in Computer Science</p>
                <p>Graduated: 2021</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#E9E9F0] text-black pt-16 lg:pt-20 pb-[40rem] sticky top-4">
          <div className="main-container grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-start">
            <div className='flex gap-6 lg:gap-8'>
              <span className="text-gray-400 text-lg lg:text-2xl font-heading tracking-wide block mb-4">02</span>
              <h2 className="text-[8vw] md:text-6xl font-heading font-bold leading-[1]">
                Skills
              </h2>
            </div>

            <div className="flex items-center">
              <p className="text-lg lg:text-xl leading-relaxed">
                HTML, CSS, JavaScript, React, Node.js, Express.js, MongoDB, Three.js, Git, Tailwind CSS, GSAP, Responsive Web Design
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white text-black py-16 lg:py-20 sticky top-4">
          <div className="main-container grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-start">
            <div className='flex gap-6 lg:gap-8'>
              <span className="text-gray-400 text-lg lg:text-2xl font-heading tracking-wide block mb-4">03</span>
              <h2 className="text-[8vw] md:text-6xl font-heading font-bold leading-[1]">
                Work <br /> Experience
              </h2>
            </div>

            <div className="flex flex-col gap-6">
              <div className="mt-6">
                <div className="p-4 border rounded-md shadow-sm mb-4">
                  <h3 className="text-xl font-medium">Frontend Developer @ VinShik Technologies</h3>
                  <p className="text-sm text-gray-500">2023 - Present</p>
                  <p className="mt-2">Worked on React-based applications with API integration.</p>
                </div>

                <div className="p-4 border rounded-md shadow-sm">
                  <h3 className="text-xl font-medium">Web Developer @ TechCorp</h3>
                  <p className="text-sm text-gray-500">2021 - 2023</p>
                  <p className="mt-2">Developed responsive websites using HTML, CSS, JS.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Services
