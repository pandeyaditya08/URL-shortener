import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#d2e823] h-[100vh]">
      <div className="bg-white w-[90vw] p-4 mx-auto rounded-full mt-12 flex justify-between items-center">
        <div className="flex ">
          <h1 className="font-bold text-2xl ml-6 mr-15">Linktree</h1>
          <ul className="flex gap-6 items-center">
            <li>Products</li>
            <li>Templates</li>
            <li>Marketplace</li>
            <li>Learn</li>
            <li>pricing</li>
          </ul>
        </div>
        <div className="flex gap-2 mr-2">
          <button className="bg-gray-200 rounded-xl p-4 px-5 font-bold">LogIn</button>
          <button className="bg-gray-800 rounded-full p-4 px-5 text-white font-bold ">Sign Up Free</button>
        </div>
      </div>

      <div className="grid grid-cols-2 h-[80vh]">
        <div className=" flex flex-col justify-center items-start gap-6 p-25 ">
          <p className=" font-bold text-7xl">A link in bio</p>
          <p className="font-bold text-7xl">built for you.</p>
          <p>Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.</p>
          <div className="flex gap-2 justify-center items-center">
            <input type="text" placeholder="Bittree" className="bg-white p-5 rounded-2xl"/>
            <button className="bg-gray-800 text-white font-bold p-5 px-10 rounded-full">
              Get Started For Free
            </button>
          </div>
        </div>
        <div className="bg-amber-200">
          hjkk
        </div>
      </div>

    </div>
  );
}
