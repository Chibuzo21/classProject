import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers";

export default function Form() {
  const { register, reset, handleSubmit, formState: errors } = useForm();
  return (
    <section className='flex justify-center items-center p-20 gap-10 '>
      <div className='text-center w-[30%] '>
        <h1 className='font-medium text-5xl mb-3'>Get In Touch</h1>
        <p className='text-[17px] font-medium '>
          Feel free to contact us and we'll get back to you as soon as we can.
          We're here to help you with any questions or support you need.
        </p>
      </div>

      <div className=''>
        <form
          action=''
          className='bg-[#979B98] flex-1 w-full px-6 py-8 rounded-sm space-y-5'>
          <div>
            <label htmlFor=''>Name</label>
            <input
              type='text'
              placeholder='Enter your Name'
              {...register("name")}
            />
          </div>
          <div>
            <label htmlFor=''>Email Address</label>
            <input
              type='email'
              placeholder='Enter your email'
              {...register("email")}
            />
          </div>
          <div>
            <label htmlFor=''>Leave a Message</label>
            <textarea
              name=''
              id=''
              placeholder='Message'
              rows='5'
              {...register("feedback")}></textarea>
          </div>
          <div className='flex justify-end'>
            <button className='bg-[#16A362] text-white px-4 py-2 rounded-md'>
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
