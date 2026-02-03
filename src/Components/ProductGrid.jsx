// Changed from "hi" to "hi2" for better Vite compatibility
import { HiOutlineDevicePhoneMobile, HiOutlineCpuChip, HiOutlineArrowRight } from "react-icons/hi2";

const ProductGrid = ({ products }) => {
  return (
    <div className="py-12" id="products">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-4xl font-bold mb-2">Featured Products</h2>
          <div className="h-1.5 w-20 bg-primary rounded-full"></div>
        </div>
        <button className="btn btn-ghost text-primary gap-2">
          View All <HiOutlineArrowRight />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products?.map((product) => (
          <div key={product.id} className="card bg-base-100 border border-base-200 group hover:border-primary transition-colors">
            <figure className="bg-base-200 p-8 m-4 rounded-2xl relative">
              <span className="absolute top-3 right-3 badge badge-outline opacity-50 text-[10px]">{product.brand_name}</span>
              <img 
                src={product.image} 
                alt={product.product_name} 
                className="group-hover:scale-110 transition-transform duration-300 h-40 object-contain"
              />
            </figure>
            
            <div className="card-body pt-0">
              <h2 className="card-title text-xl font-bold">{product.product_name}</h2>
              
              <div className="flex flex-col gap-1 my-3">
                <div className="flex items-center gap-2 text-sm opacity-70">
                  {/* Updated icon name to HiOutlineCpuChip for Hi2 set */}
                  <HiOutlineCpuChip className="text-secondary w-5 h-5" />
                  <span>{product.device_info.processor || product.device_info.display}</span>
                </div>
                <p className="text-xs italic opacity-50 line-clamp-1">{product.image_description}</p>
              </div>

              <div className="card-actions justify-between items-center mt-4">
                <span className="text-2xl font-black text-primary">{product.price_estimate}</span>
                <button className="btn btn-square btn-primary">
                  {/* Updated icon name to HiOutlineDevicePhoneMobile for Hi2 set */}
                  <HiOutlineDevicePhoneMobile className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;