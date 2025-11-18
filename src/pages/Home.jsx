import React, { useContext, useEffect } from "react";
import Nav from "../components/Nav";
import Categories from "../Categories";
import Card from "../components/Card";
import { food_items } from "../food";
import { dataContext } from "../context/UserContext";
import { RxCross2 } from "react-icons/rx";
import Card2 from "../components/Card2";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function Home() {
  let { cate, setCate, input, showCart, setShowCart } = useContext(dataContext);

  // ========== CATEGORY FILTER ==========
  function filter(category) {
  let selected = category.toLowerCase().trim();

  if (selected === "all") {
    setCate(food_items);
  } else {
    let newList = food_items.filter(
      item => item.food_category.toLowerCase().trim() === selected
    );
    setCate(newList);
  }
}


  // ========== SEARCH FILTER ==========
  useEffect(() => {
    if (input.trim() === "") {
      setCate(food_items);
    } else {
      const searchList = food_items.filter((item) =>
        item.food_name.toLowerCase().includes(input.toLowerCase())
      );
      setCate(searchList);
    }
  }, [input]);

  // ========= CART VALUES ==========
  let items = useSelector((state) => state.cart);

  let subtotal = items.reduce(
    (total, item) => total + item.qty * item.price,
    0
  );
  let deliveryFee = 20;
  let taxes = (subtotal * 0.5) / 100;
  let total = Math.floor(subtotal + deliveryFee + taxes);

  return (
    <div className="w-full min-h-screen bg-slate-200">
      <Nav />

      {/* Category box hide when searching */}
      {!input ? (
        <div className="w-full flex flex-wrap gap-4 p-4 pt-5 pl-30">
          {Categories.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-center items-center w-24 h-28 sm:w-28 sm:h-32 md:w-32 md:h-36 lg:w-36 lg:h-40 bg-amber-50 shadow-md rounded-xl hover:bg-green-200 cursor-pointer transition-all duration-200"
                onClick={() => filter(item.name)}
              >
                <Icon className="text-green-500 text-4xl mb-2" />
                <span className="font-semibold text-sm sm:text-base">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      ) : null}

      {/* Product Cards */}
      <div className="w-full flex flex-wrap gap-5 px-5 justify-center items-center">
        {cate.length > 0 ? (
          cate.map((item) => (
            <Card
              key={item.id}
              name={item.food_name}
              image={item.food_image}
              price={item.price}
              id={item.id}
              type={item.food_type}
            />
          ))
        ) : (
          <div className="text-2xl mt-10 font-semibold text-green-600">
            No Dish 
          </div>
        )}
      </div>

      {/* CART SLIDE WINDOW */}
      <div
        className={` w-full md:w-[40vw] h-full fixed top-0 right-0 overflow-auto bg-white shadow-xl p-6 transition-all duration-500 flex flex-col items-center ${
          showCart ? "translate-x-0" : "translate-x-full"
        } `}
      >
        <header className="w-full flex justify-between items-center">
          <span className="text-green-400 text-[18px] font-semibold">
            Order Item
          </span>
          <RxCross2
            className="text-green-400 text-[18px] font-semibold h-[30px] w-[30px] cursor-pointer hover:text-green-600 "
            onClick={() => setShowCart(false)}
          />
        </header>

        {items.length > 0 ? (
          <>
            <div className=" w-full mt-9 flex flex-col gap-8 ">
              {items.map((item) => (
                <Card2
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  id={item.id}
                  qty={item.qty}
                />
              ))}
            </div>
            <div className="w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2 p-8">
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-600 font-semibold">
                  Subtotal
                </span>
                <span className="text-green-400 font-semibold text-lg">
                  Rs {subtotal}/-
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-600 font-semibold">
                  Delivery Fee
                </span>
                <span className="text-green-400 font-semibold text-lg">
                  Rs {deliveryFee}/-
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-600 font-semibold">
                  Taxes
                </span>
                <span className="text-green-400 font-semibold text-lg">
                  Rs {taxes}/-
                </span>
              </div>
            </div>
            <div className="w-full flex justify-between items-center p-9">
              <span className="text-2xl text-gray-600 font-semibold">
                Total
              </span>
              <span className="text-green-400 font-semibold text-lg">
                Rs {total}/-
              </span>
            </div>
            <button
              className="w-[80%] p-3 bg-green-500 rounded-lg text-white hover:bg-green-400 transition-all"
              onClick={() => {
                toast.success("Order Placed..");
              }}
            >
              Place Order
            </button>
          </>
        ) : (
          <div className="text-center text-2xl text-green-500 font-semibold pt-5">
            Empty Cart
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
