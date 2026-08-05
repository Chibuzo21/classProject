import { React, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/components/ui/toast";

const schema = z.object({
  name: z
    .string()
    .min(3, "Name must be atleast 3 characters")
    .max(8, "Name must not be more than 8 characters"),
  email: z.email("Invalid email"),
  feedback: z.string().min(10, "Message must contain atleast 10 characters"),
  phone: z.string().optional(),
});

export default function Form() {
  useEffect(() => {
    console.log("Hello world");
  }, []);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });
  const SubmitFn = (data) => {
    console.log(data);
    toast.add({
      title: "Success !!",
      description: `Hello ${data.name}, your message has been sent successfully`,
    });
    reset();
  };

  return (
    <section className='flex justify-center items-center p-20 gap-10  bg-white'>
      <div className='text-center w-[30%] '>
        <h1 className='font-medium text-5xl mb-3'>Get In Touch</h1>
        <p className='text-[17px] font-medium '>
          Feel free to contact us and we'll get back to you as soon as we can.
          We're here to help you with any questions or support you need.
        </p>
      </div>

      <div className=''>
        <form
          onSubmit={handleSubmit(SubmitFn)}
          action=''
          className='bg-[#979B98] flex-1 w-full px-6 py-8 rounded-sm space-y-5'>
          <div>
            <label htmlFor=''>Name</label>
            <input
              type='text'
              placeholder='Enter your Name'
              {...register("name")}
            />
            {errors.name && <p className='errorMsg'>{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor=''>Email Address</label>
            <input
              type='email'
              placeholder='Enter your email'
              {...register("email")}
            />
            {errors.email && <p className='errorMsg'>{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor=''>Phone No</label>
            <input type='text' placeholder='+234' {...register("phone")} />
          </div>
          <div>
            <label htmlFor=''>Leave a Message</label>
            <textarea
              name=''
              id=''
              placeholder='Message'
              rows='5'
              {...register("feedback")}></textarea>
            {errors.feedback && (
              <p className='errorMsg'>{errors.feedback.message}</p>
            )}
          </div>
          <div className='flex justify-end'>
            <button
              type='submit'
              className='bg-[#16A362] text-white px-4 py-2 rounded-md'>
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
