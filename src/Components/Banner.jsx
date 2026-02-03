import { HiLightningBolt } from "react-icons/hi";
import image from '../assets/Images/photo-1511707171634-5f897ff02aa9.avif';
const Banner = () => {
  return (
    <div className="hero min-h-[70vh] bg-base-200 rounded-3xl overflow-hidden mt-6">
      <div className="hero-content flex-col lg:flex-row-reverse gap-10">
        <img 
          src={image}
          className="max-w-sm rounded-lg shadow-2xl" 
          alt="Featured Tech" 
        />
        <div className="max-w-xl">
          <div className="badge badge-primary gap-2 mb-4">
            <HiLightningBolt /> New Tech Arriving Daily
          </div>
          <h1 className="text-5xl font-bold leading-tight">
            Upgrade Your Life with <span className="text-primary text-6xl">Next-Gen</span> Gadgets
          </h1>
          <p className="py-6 text-lg opacity-80">
            Explore the latest in mobile technology, high-performance laptops, and essential accessories. Your future starts here.
          </p>
          <button className="btn btn-primary btn-lg px-10">Shop Collection</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;