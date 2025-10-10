import React from "react";
import { useNavigate } from "react-router-dom";

export default function Categories() {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    if (category === "Historical") {
      navigate("/show");
    } else {
      navigate("/sho");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden">
        {/* Image */}
        <div
          className="h-64 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://berlinpeck.org/wp-content/uploads/2020/06/pile-of-books-with-library-o-54563726.jpg')",
          }}
        ></div>

        {/* Content */}
        <div className="p-6 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Book Library</h1>
          <p className="text-gray-600 mb-6">Select Your Category</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => handleCategoryClick("Historical")}
              className="px-6 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg font-semibold transition"
            >
              Historical
            </button>
            <button
              onClick={() => handleCategoryClick("Fantasy")}
              className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition"
            >
              Fictional
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
