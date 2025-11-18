import React from 'react';
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';

/* --- Lightweight SVG Components --- */
const SvgLeaf = ({ className = "w-5 h-5", title = "veg" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    role="img"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>{title}</title>
    <path d="M3 21c6-1.5 9.5-6 17-17-4.5 7.5-15.5 11-17 17z" />
    <path d="M21 3c-4.2 4.2-9.3 6.3-14 7 2.7 1.2 6.6 1.7 11-1 4.4-2.7 5.9-5.7 3-6z" opacity="0.9"/>
  </svg>
);

const SvgChicken = ({ className = "w-5 h-5", title = "non-veg" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    role="img"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>{title}</title>
    <path d="M4 12c0 4 4 8 8 8s8-4 8-8-4-6-8-6-8 2-8 6z" />
    <path d="M14 7c-1 0-2 .5-3 1 2 0 4 1 5 2 1-1 1-3-2-3z" opacity="0.9"/>
  </svg>
);

function Card({ name, image, id, price, type }) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    // Push minimal object — keep it consistent with your cartSlice shape
    dispatch(AddItem({ id, name, price, image, qty: 1 }));
    toast.success("Item added");
  };

  return (
    <div
      className="w-[220px] h-[280px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-green-300
                 transition-all duration-200 ease-in-out hover:scale-[1.02]"
    >
      {/* IMAGE */}
      <div className="w-full h-[60%] overflow-hidden rounded-lg">
        <img
          src={image}
          loading="lazy"
          alt={name}
          width={220}
          height={160}
          className="object-cover h-40 w-full transition-all duration-200 ease-in-out"
        />
      </div>

      {/* NAME */}
      <div className="text-1xl pb-2 font-semibold line-clamp-1">{name}</div>

      {/* PRICE + TYPE */}
      <div className="w-full flex justify-between items-center">
        <div className="text-lg font-bold text-green-500">Rs {price}</div>

        <div className="flex justify-center items-center gap-2 text-green-500 text-lg font-semibold">
          {type === "veg" ? <SvgLeaf className="w-5 h-5 text-green-500" /> : <SvgChicken className="w-5 h-5 text-green-500" />}
          <span className="capitalize">{type}</span>
        </div>
      </div>

      {/* BUTTON */}
      <button
        className="w-full p-2 bg-green-500 rounded-lg text-white hover:bg-green-400 transition-all duration-200 ease-in-out active:scale-95"
        onClick={handleAdd}
      >
        Add to dish
      </button>
    </div>
  );
}



export default Card;
