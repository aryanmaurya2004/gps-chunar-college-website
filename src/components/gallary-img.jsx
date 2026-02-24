import React from "react";

const cards = [
  {
    id: 1,
    img: "/src/assets/image_1 (1).png",
  },
  {
    id: 2,
    img: "/src/assets/image_2.png",
  },
  {
    id: 3,
    img: "/src/assets/image_3.png",
  },
  {
    id: 4,
    img: "/src/assets/image_4.png",
  },
  {
    id: 5,
    img: "/src/assets/image_5 (1).png",
  },
  {
    id: 6,
    img: "/src/assets/image_6.png",
  },
];

function Cards() {
  return (
    <div className="bg-gray-100 min-h-screen py-16 px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {cards.map((card) => (
          <div
            key={card.id}
            className="relative h-72 rounded-3xl overflow-hidden 
            
            shadow-xl hover:scale-105 transition duration-500"
          >
            {/* Image */}
            <img
              src={card.img}
              alt="card"
              className="w-full h-full object-cover opacity-80 hover:opacity-100 transition duration-500"
            />

            {/* Optional Overlay */}
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cards;
