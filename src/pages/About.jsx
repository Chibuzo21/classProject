import Hero from "@/components/ui/hero";
import React from "react";

export default function About() {
  return (
    <div>
      <Hero img={"/hero.png"} opacity={"bg-black/40"}>
        <h1 className='font-extrabold text-5xl'>ABOUT US</h1>
      </Hero>
    </div>
  );
}
