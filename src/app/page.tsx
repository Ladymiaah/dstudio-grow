import { ArrowBigDown, ArrowUpCircleIcon, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function Home() {

  return(
    <main className="flex bg-[#fef9ed] min-h-screen flex-col px-6 sm:px-8 md:px-12 lg:px-24 py-12 ">
   
     <div className="flex flex-col lg:flex-row justify-between lg:items-center w-full gap-4">
      <h1 className="text-[#12683d] text-left  text-4xl sm:text-6xl font-semibold ">Saas <br/> Based Design <br/>Services</h1>
      <span className="flex justify-center items-center  ">
        <Image src="/img1.png" alt="hero" width={100} height={400}  />
        <p className="text-lg text-[#8f8b82]">Design Subscriptions <br/>
        For - Everyone. `Pause <br/>
        Cancel Anytime.  </p>
      </span>
      <span className="bg-[#0e6d3f] flex justify-center mx-auto lg:mx-0 items-center text-white rounded-full px-4 py-2 space-x-2 w-28 h-12">
        <button className="text-xl">work</button>
        <ArrowUpRight size={20} />
      </span> 
     </div>
   <div className="relative w-full h-[300px] md:h-[700px] mx-auto sm:my-12">
  {/* Desktop Image */}
  <Image
    src="/desktop img2.png"
    alt="hero desktop"
    fill
    className="object-contain hidden sm:block md:block"
    sizes="(min-width: 768px) 100vw" 
  />

  {/* Mobile Image */}
  <Image
    src="/mobile img2.png"
    alt="hero mobile"
    fill
    className="object-contain block sm:hidden"
    sizes="100vw"
  />
</div>

<h1 className="hidden sm:block text-6xl text-[#0e6d3f] text-center ">Get Monthly Subscription <br/>
Design Solution 
</h1>
<h1 className="block sm:hidden text-4xl text-[#0e6d3f] text-center ">Get Monthly <br/> Subscription Plan <br/>
Design  
</h1>

   <div className="relative w-full h-[300px] md:h-[700px] mx-auto sm:my-12">
  {/* Desktop Image */}
  <Image
    src="/desktop img3.png"
    alt="avatar desktop image "
    width={700} height={700}
    className="object-contain mx-auto hidden sm:block md:block"
    sizes="(min-width: 768px) 100vw" 
  />

  {/* Mobile Image */}
  <Image
    src="/mobile img3.png"
    alt="avatar mobile image"
    fill
    className="object-contain block sm:hidden"
    sizes="100vw"
  />
</div>
    </main>
  )
}