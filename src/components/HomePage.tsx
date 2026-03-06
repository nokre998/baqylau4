import iconimage from "../assets/icon.svg"
import iconimage2 from "../assets/icon2.svg"
import {ArrowRightIcon} from "@heroicons/react/16/solid"

export const HomePage = () => {
    return(
        <div className="min-h-screen">
            <div className="flex flex-row items-center justify-center">             
                <div className="flex py-10">
                    <button className=" flex px-140 py-2 bg-[#FF9500] rounded-sm text-white">
                        Free Courses 🌟 Sale Ends Soon, Get It Now       
                        <ArrowRightIcon className="w-5 h-5"/>
                    </button>
                </div>
            </div>
            <div className="flex flex-row items-center justify-between px-30">
                <div className="flex justify-between items-center gap-7 px-30">
                    <img src = {iconimage}/>
                    <div className="flex">Home</div>
                    <div className="flex">Courses</div>
                    <div className="flex">About Us</div>
                    <div className="flex">Pricing</div>
                    <div className="flex">Contact</div>
                </div>
                <div className="flex gap-3">
                    <button className="">Sign Up</button>
                    <button className="bg-[#FF9500] text-white px-4 py-2 rounded-sm">Login</button>
            </div>
        </div>
            <div className="flex flex-col py-30 gap-2 items-center justify-center">
                    <div className="flex items-center gap-3"> </div>
                    <div className="text-[#FF9500] text-4xl font-[600]"> <img src ={iconimage2}></img>Unlock</div>
                    <div className="text-4xl font-[600] ">Your Potential Creative</div>
                <div className="flex text-2xl"> with Online Design and Development Courses.</div>
                <div className="flex text-lg">Learn from Industry Experts and Enhance Your Skills</div>
            </div>
            <div className="flex flex-row items-center justify-center">
                <div className="flex gap-3">
                    <button className="text-white rounded-sm px-5 py-3 shadow-sm bg-[#FF9500]">Explore Courses</button>
                    <button className="rounded-sm px-5 py-3 shadow-sm bg-gray">View Pricing</button>
                </div>
            </div>

            <div className="flex flex-row"></div>
            
        </div>
    )
}