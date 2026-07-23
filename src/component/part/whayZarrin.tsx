import Title from "../title";

import {
  IconArrowBackUp,
  IconRosetteDiscountCheck,
  IconLayoutGrid,
  IconShieldCheck,
  IconAward,
  IconTruckDelivery,
} from "@tabler/icons-react";
const WhayZarrin = () => {
  return (
    <div className="bg-[url('/src/assets/img/other/whayZarrin.png')] mt-12 relative bg-fixed w-full h-150 lg:h-95">
      <Title title="چرا باید زرین نقش را انتخاب کنیم؟" yellow={true} />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 w-full lg:h-3/4  z-10 text-white absolute left-0 top-20 p-6">
        <div className=" flex flex-col gap-1 items-center">
          <div className="w-16 h-16 rounded-full border-2 border-yellow-500 flex items-center justify-center">
            <IconAward
              className="text-yellow-400"
              size={30}
              stroke={1.6}
            />
          </div>
          <h3 className="text-amber-500 text-md font-bold">تجربه</h3>
          <p className="text-[12px] text-white"> بیش از 15 سال تجربه </p>
        </div>
        <div className=" flex flex-col gap-1 items-center ">
          <div className="w-16 h-16 rounded-full border-2 border-yellow-500 flex items-center justify-center">
            <IconLayoutGrid
              className="text-yellow-400"
              size={30}
              stroke={1.6}
            />
          </div>
          <h3 className="text-amber-500 text-md font-bold">تنوع</h3>
          <p className="text-[12px] text-white">
            {" "}
            بیش از 200 طرح اصیل و خوش نقش و نگار
          </p>
        </div>
        <div className=" flex flex-col gap-1 items-center">
          <div className="w-16 h-16 rounded-full border-2 border-yellow-500 flex items-center justify-center">
            <IconTruckDelivery
              className="text-yellow-400"
              size={30}
              stroke={1.6}
            />
          </div>
          <h3 className="text-amber-500 text-md font-bold">بیمه ارسال</h3>
          <p className="text-[12px] text-white">
            {" "}
            تمام سفارشات به طور کامل به ارزش خرده فروشی خود بیمه شده و از طریق
            پیک{" "}
          </p>
        </div>
        <div className=" flex flex-col gap-1 items-center ">
          <div className="w-16 h-16 rounded-full border-2 border-yellow-500 flex items-center justify-center">
            <IconRosetteDiscountCheck
              className="text-yellow-400"
              size={30}
              stroke={1.6}
            />
          </div>
          <h3 className="text-amber-500 text-md font-bold">اصالت کالا</h3>
          <p className="text-[12px] text-white">
            {" "}
            نقش و نگاری از جنس هنر اصیل ایرانی
          </p>
        </div>
        <div className=" flex flex-col gap-1 items-center ">
          <div className="w-16 h-16 rounded-full border-2 border-yellow-500 flex items-center justify-center">
            <IconShieldCheck
              className="text-yellow-400"
              size={30}
              stroke={1.6}
            />
          </div>
          <h3 className="text-amber-500 text-md font-bold">ضمانت</h3>
          <p className="text-[12px] text-white">
            {" "}
            تضمنی قیمت ، تضمین اصالت ، تضمین کیفیت
          </p>
        </div>
        <div className=" flex flex-col gap-1 items-center ">
          <div className="w-16 h-16 rounded-full border-2 border-yellow-500 flex items-center justify-center">
            <IconArrowBackUp
              className="text-yellow-400"
              size={30}
              stroke={1.6}
            />
          </div>
          <h3 className="text-amber-500 text-md font-bold">امکان مرجوعی</h3>
          <p className="text-[12px] text-white">
            {" "}
            راضی نیستید؟ هر فرشی را ظرف 30 روز برای بازپرداخت کامل - بدون هیچ
            سوالی{" "}
          </p>
        </div>
      </div>
      <div className="w-full h-full inset-0 absolute  bg-green-800/50 backdrop-blur-[3px]"></div>
    </div>
  );
};

export default WhayZarrin;
