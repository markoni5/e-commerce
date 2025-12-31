import new_collections from "../assets/new_collections";

export default function NewCollections() {
  return (
    <div className="mt-20">
      {/* Section Title */}
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl font-medium">NEW COLLECTIONS</h1>
        <div className="mx-auto mt-2 h-1 rounded w-20 md:w-28 bg-orange-500"></div>
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-[80%] max-w-6xl mx-auto py-6 mt-10 px-4">
        {new_collections.map((item, id) => (
          <div
            category={item.category}
            key={id}
            className="bg-white shadow-md rounded-lg p-4 text-center hover:shadow-lg transition-shadow"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover rounded-md"
            />
            <h2 className="mt-2 font-semibold text-sm md:text-base">
              {item.name}
            </h2>
            <p className="text-gray-400 line-through text-xs md:text-sm">
              Old Price: ${item.old_price}
            </p>
            <p className="text-gray-600 text-sm md:text-base">
              Now: ${item.new_price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
