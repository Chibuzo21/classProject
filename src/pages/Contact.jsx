import Hero from "@/components/ui/hero";
import ContactForm from "@/components/contact/Form";
import React from "react";

export default function Contact() {
  return (
    <div>
      <Hero img={"/contact.png"} opacity={"bg-black/40"}>
        <h1 className='font-extrabold text-5xl'>CONTACT US</h1>
      </Hero>
      <ContactForm />
    </div>
  );
}
