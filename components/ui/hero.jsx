import React from "react";

export default function Hero({ img, children, opacity }) {
  return (
    <section className='min-h-screen relative'>
      <img
        src={img}
        alt='hero image'
        className='h-full inset-0 absolute w-full object-cover'
      />
      <div className={`absolute inset-0 ${opacity}`} />
      <div className='relative min-h-screen z-50 flex flex-col gap-4 justify-center items-center text-white'>
        {children}
      </div>
    </section>
  );
}
