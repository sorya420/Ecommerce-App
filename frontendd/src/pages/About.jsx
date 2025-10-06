import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/frontend_assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_img}
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Welcome to Forever, your one-stop destination for quality products
            at unbeatable prices. We are passionate about delivering the best
            shopping experience, offering a wide range of items to suit every
            lifestyle. Our mission is simple: to make online shopping easy,
            affordable, and enjoyable. With a focus on customer satisfaction, we
            bring you carefully curated products, secure payment options, and
            fast delivery. At Forever, we believe shopping should be more than
            just a purchase—it should be an experience you love.
          </p>
          <p>
            Forever started with a simple idea—shopping should be timeless,
            effortless, and meaningful. Founded in 2025, Forever was built with
            the vision of creating a marketplace where customers could discover
            products that last, both in quality and style. What began as a small
            passion project has grown into a trusted online destination for
            thousands of shoppers.
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            At Forever, our mission is to make shopping timeless, simple, and
            reliable. We strive to bring customers high-quality products that
            blend style, durability, and affordability—all in one place. By
            focusing on trust, innovation, and customer satisfaction, we aim to
            create a shopping experience that lasts a lifetime.
          </p>
        </div>
      </div>
      <div className="text-xl py-4">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance :</b>
          <p className="text-gray-600">
            At Forever, we ensure every product meets the highest standards of
            quality, durability, and value. Our commitment is simple—deliver
            only the best, so your shopping experience remains trustworthy and
            lasting.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p className="text-gray-600">
            Forever is designed to make shopping effortless and stress-free.
            With easy navigation, secure checkout, and fast delivery, we bring
            everything you need right to your fingertips.
          </p>
        </div>
         <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service:</b>
          <p className="text-gray-600">
            At Forever, we put our customers first. Our support team is always ready to help, ensuring quick responses, smooth resolutions, and a shopping experience you can truly rely on.
          </p>
        </div>
      </div>
      <NewsletterBox />
    </div>
  );
};

export default About;
