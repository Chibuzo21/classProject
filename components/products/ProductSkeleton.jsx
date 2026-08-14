import React from "react";
import {
  Card,
  CardTitle,
  CardContent,
  CardHeader,
  CardFooter,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
export default function ProductSkeleton() {
  return (
    <Card>
      <div className='p-4'>
        <Skeleton className='h-40 w-full rounded-md' />
      </div>
      <CardContent className='space-y-2'>
        <Skeleton className='h-4 w-3/4' />
        <Skeleton className='h-4 w-1/2' />
        <Skeleton className='h-4  w-1/4' />
      </CardContent>
    </Card>
  );
}
