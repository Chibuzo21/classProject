import React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardTitle,
  CardContent,
  CardHeader,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import ProductSkeleton from "@/components/products/ProductSkeleton";

// the fetch function, async is short for asynchronous. await means javascript will have to be patient for an operation to run complete
const handleProducts = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  if (!response.ok) return "Network issues";
  return response.json();
};
console.log(handleProducts());
export default function Products() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products"],
    queryFn: handleProducts,
  });
  if (isLoading)
    return (
      <>
        <h1 className='text-3xl text-center mt-4'>OUR PRODUCTS</h1>
        <div className='mt-10 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5'>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}>
              <ProductSkeleton />
            </div>
          ))}
        </div>
      </>
    );

  if (isError)
    return (
      <div className='text-destructive text-3xl text-center p-20'>
        Error: {error.message}
      </div>
    );

  return (
    <main className='p-10'>
      <h1 className='text-3xl text-center'>OUR PRODUCTS</h1>
      <section className='mt-10 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5'>
        {data.map((product) => (
          <Card key={product.id} className=''>
            <div className='p-4 flex justify-center items-center h-48'>
              <img
                src={product.image}
                alt={product.title}
                className='object-cover h-full'
              />
            </div>
            <CardHeader className='pb-2'>
              <Badge variant='secondary'>{product.category}</Badge>
              <CardTitle>{product.title}</CardTitle>
            </CardHeader>
            <CardContent className='flex-1'>
              <p className='text-xs text-muted-foreground'>
                {product.description}
              </p>
            </CardContent>
            <CardFooter className='flex justify-between items-center'>
              <span className='font-bold text-lg'>{product.price}</span>
              <span className='text-xs text-muted-foreground'>
                {product.rating.count} {product.rating.rate}
              </span>
            </CardFooter>
          </Card>
        ))}
      </section>
    </main>
  );
}
