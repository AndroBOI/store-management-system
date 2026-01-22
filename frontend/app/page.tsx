import { Button } from "@/components/ui/button";
import Link from "next/link";

const page = () => {
  return (
    <div className="min-h-screen  flex justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-y-5">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold">
          Multi Store System
        </h1>
        <Link href='/login'>
          <Button>Get Started</Button>
        </Link>
      </div>
    </div>
  );
};

export default page;
