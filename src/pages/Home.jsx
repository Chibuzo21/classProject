import ShortBio from "@/components/home/ShortBio";
import Hero from "@/components/ui/hero";
import React from "react";

export default function Home() {
  return (
    <div>
      <Hero img={"/hero.png"} opacity={"bg-black/80"}>
        <h1 className='text-[#16A362] font-bold text-3xl sm:text-4xl md:text-6xl leading-tight tracking-wide max-w-4xl text-center'>
          Book Healthcare Appointments
          <span className='text-white'> with Ease</span>
        </h1>
        <p className='md:text-2xl sm:text-xl   max-w-3xl leading-relaxed text-center'>
          Connecting you with the right healthcare professionals quickly and
          conveniently
        </p>
        <button className='bg-[#16A362] px-8 py-2 text-lg font-medium rounded-sm'>
          Book an appointment
        </button>
      </Hero>
      <ShortBio />
    </div>
  );
}
