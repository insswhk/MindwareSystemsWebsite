const TrustSection = () => {
  return (
    <section className="bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-600 tracking-wide uppercase">TRUSTED BY LEADING INSURANCE COMPANIES</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-6 lg:grid-cols-5">
          <div className="flex justify-center items-center col-span-1 md:col-span-2 lg:col-span-1">
            <span className="text-gray-400 font-semibold">COMPANY 1</span>
          </div>
          <div className="flex justify-center items-center col-span-1 md:col-span-2 lg:col-span-1">
            <span className="text-gray-400 font-semibold">COMPANY 2</span>
          </div>
          <div className="flex justify-center items-center col-span-1 md:col-span-2 lg:col-span-1">
            <span className="text-gray-400 font-semibold">COMPANY 3</span>
          </div>
          <div className="flex justify-center items-center col-span-1 md:col-span-2 lg:col-span-1">
            <span className="text-gray-400 font-semibold">COMPANY 4</span>
          </div>
          <div className="flex justify-center items-center col-span-1 md:col-span-2 lg:col-span-1">
            <span className="text-gray-400 font-semibold">COMPANY 5</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
