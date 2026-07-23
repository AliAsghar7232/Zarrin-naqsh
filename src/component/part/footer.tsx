import List from "./list";
import { Button } from "../button";
import {
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineGlobeAlt,
} from "react-icons/hi2";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { RiTelegramLine, RiFacebookCircleLine } from "react-icons/ri";
const message = encodeURIComponent(
  "سلام، برای خرید فرش از سایت زرین نقش پیام می‌دهم.",
);
const Footer = () => {
  return (
    <div className="w-full lg:h-70 h-140 bg-gray-800">
      <footer className="w-full h-full grid lg:grid-cols-4 grid-cols-2">
        <div className="  h-full flex flex-col gap-3 p-3">
          <h3 className="text-white font-bold block text-center">
            فرش زرین نقش کاشان
          </h3>
          <p className="text-right text-gray-400 cursor-text">
            از سال 1391 هنر میراث ایرانی را به خانه‌های شما می‌آوریم. هر فرش،
            داستانی از نسل‌های استادان بافنده را روایت می‌کند.
          </p>
          <div className=" flex gap-3 items-center justify-center">
            <a
              target="_blank"
              href={`https://wa.me/989925298621?text=${message}`}
            >
              <FaWhatsapp className="text-2xl text-amber-400 hover:scale-115 transition-all duration-300" />
            </a>
            <a target="_blank" href="https://instagram.com/zarrinnaqsh.carpet">
              <FaInstagram className="text-2xl text-amber-400 hover:scale-115 transition-all duration-300" />
            </a>
            <a target="_blank" href="https://facebook.com/zarrinnaqsh.carpet">
              <RiFacebookCircleLine className="text-3xl text-amber-400 hover:scale-115 transition-all duration-300" />
            </a>
            <a target="_blank" href="https://t.me/zarrinnaqshCarpet">
              <RiTelegramLine className="text-3xl text-amber-400 hover:scale-115 transition-all duration-300" />
            </a>
          </div>
        </div>
        <div className="flex flex-col items-center   h-full p-3">
          <h3 className="text-white font-bold block ">پیوند های سریع</h3>
          <List mob={false} row={false} />
        </div>
        <div className="  h-full p-3">
          <h3 className="text-white font-bold block "> تماس با ما </h3>
          <div className="flex flex-col gap-4 mt-4">
            <div className="flex gap-3 items-center">
              <HiOutlineMapPin className="text-yellow-500 w-6 h-6" />
              <p className="text-sm cursor-text text-gray-400">
                <a
                  target="_blank"
                  href="https://maps.app.goo.gl/b2qbkVSk6UGM8fz97"
                >
                  آران و بیدگل شهرک صنعتی سلیمان صباحی میدان همت کارگاهی 2
                </a>
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <HiOutlinePhone className="text-yellow-500 w-5 h-5" />
              <div className="flex flex-col">
                <p className="text-sm cursor-text text-gray-400">
                  <a target="_blank" href="tel:09925298621">
                    09925298621
                  </a>
                </p>
                <p className="text-sm cursor-text text-gray-400">
                  <a target="_blank" href="tel:09125837379">
                    09125837379
                  </a>
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <HiOutlineGlobeAlt className="text-yellow-500 w-5 h-5" />
              <p className="text-sm cursor-text text-gray-400">
                شنبه تا پنجشنبه از ساعت 8 الی 16
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <HiOutlineEnvelope className="text-yellow-500 w-5 h-5" />
              <p className="text-sm cursor-text text-gray-400">
                zarinnaqsh@gmail.com
              </p>
            </div>
          </div>
        </div>
        <div className="  h-full p-3">
          <h3 className="text-white font-bold block pb-4 "> خبرنامه </h3>
          <p className="text-sm cursor-text text-gray-400">
            اطلاع از جدید ترین محصولات
          </p>
          <div className="flex flex-col gap-4 mt-4">
            <input
              type="email"
              className="w-full  h-8 p-1 border border-white rounded placeholder:text-[12px] placeholder:text-gray-400"
              placeholder="ایمل یا شماره موبایل خود را وارد کنید"
            />
            <Button  color="disable" text="عضویت" size="medium" types="submit" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
