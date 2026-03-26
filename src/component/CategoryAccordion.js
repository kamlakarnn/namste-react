import { useState } from "react";

const CategoryAccordion = ({ categories }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-4">
      {categories.map((category, index) => (
        <div key={index} className="border border-gray-300 rounded mb-2">
          <button
            className="w-full bg-gray-100 hover:bg-gray-200 px-4 py-3 text-left font-semibold flex justify-between items-center"
            onClick={() => toggleAccordion(index)}
          >
            <span>
              {category.title} ({category.items?.length || 0})
            </span>
            <span className="text-lg">
              {activeIndex === index ? "−" : "+"}
            </span>
          </button>
          {activeIndex === index && (
            <div className="bg-white px-4 py-3">
              {category.items && category.items.length > 0 ? (
                <ul className="space-y-3">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="border-b pb-2 last:border-b-0">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-600">
                        {item.description}
                      </p>
                      <p className="text-sm font-semibold text-green-600">
                        ₹{item.price}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No items available</p>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CategoryAccordion;
