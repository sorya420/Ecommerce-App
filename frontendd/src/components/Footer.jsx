import React from "react";
import { assets } from "../assets/frontend_assets/assets";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          <img src={assets.logo} className="mb-5 w-32" alt="" />
          <p className="w-full md:w-2/3 text-gray-600">
            Forever is more than just an eCommerce platform—it’s a destination
            built on trust, quality, and timeless value. Since our beginning,
            we’ve been dedicated to making online shopping simple, stylish, and
            affordable for everyone. We carefully curate our collections to
            ensure every product reflects our promise of durability, comfort,
            and modern trends. Our commitment goes beyond products—we focus on
            customer satisfaction, fast delivery, and secure shopping at every
            step. At Forever, we believe great shopping experiences never
            fade—they last forever.
          </p>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div>
          <p className="text-xl font-mediun mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+91-7061503370</li>
            <li>forevershop.com</li>
          </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className="py-5 text-sm text-center">
          Copyright 2025@forevershop.com - All Right Reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
