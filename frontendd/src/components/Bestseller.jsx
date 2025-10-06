import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";

const Bestseller = () => {
  const { products } = useContext(ShopContext);
  const [bestseller, setBestseller] = useState([]);
  useEffect(() => {
    const bestProduct = products.filter((items) => items.bestseller);
    setBestseller(bestProduct.slice(0, 5));
  }, [products]);
  return (
    <div className="my-10">
      <div className="text-center text-3xl py-8">
        <Title text1={"BEST"} text2={"SELLERS"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          Discover the products our customers love the most. Forever’s Best
          Sellers are carefully chosen favorites that combine style, quality,
          and unbeatable value. From everyday essentials to trend-setting
          pieces, these items have earned their place at the top for a reason.
          Whether you’re shopping for yourself or looking for the perfect gift,
          our Best Sellers are a great place to start. Explore what’s trending
          now and see why these timeless picks remain customer favorites—only at
          Forever.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {bestseller.map((item, index) => (
          <ProductItems
            key={index}
            id={item._id}
            name={item.name}
            image={item.image}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};

export default Bestseller;
