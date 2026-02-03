import { HiOutlineTruck, HiOutlineShieldCheck, HiOutlineSupport, HiOutlineCreditCard } from "react-icons/hi";

const Features = () => {
  const features = [
    { id: 1, icon: <HiOutlineTruck className="w-8 h-8" />, title: "Free Shipping", desc: "On orders over $500" },
    { id: 2, icon: <HiOutlineShieldCheck className="w-8 h-8" />, title: "2 Year Warranty", desc: "Full coverage insurance" },
    { id: 3, icon: <HiOutlineSupport className="w-8 h-8" />, title: "24/7 Support", desc: "Expert tech assistance" },
    { id: 4, icon: <HiOutlineCreditCard className="w-8 h-8" />, title: "Secure Pay", desc: "Encrypted transactions" },
  ];

  return (
    <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {features.map((f) => (
        <div key={f.id} className="flex items-center gap-4 p-6 bg-base-100 border border-base-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
          <div className="text-primary bg-primary/10 p-4 rounded-xl">
            {f.icon}
          </div>
          <div>
            <h3 className="font-bold text-lg">{f.title}</h3>
            <p className="text-xs opacity-60 uppercase tracking-widest font-semibold">{f.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Features;