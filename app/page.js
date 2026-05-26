import { Button } from "@/components/ui/button";
import { AlarmClockCheckIcon, ArrowBigLeftDashIcon, BirdIcon } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <p>Hello, Next.js! </p>
      <div className="">
        <Button>Click me</Button>
        <AlarmClockCheckIcon />
        <ArrowBigLeftDashIcon />
        <BirdIcon />
      </div>
    </>
  );
}
