import { NavLink } from "react-router-dom";
import { Button } from "../component/button";
import NavHeader from "../component/part/navHeader";
import Collections from "../component/part/collections";
import NewProduct from "../component/part/newProduct";
import { newCarpetAdak, newCarpetBagh, newCarpetkheshtsheyda } from "../consts/newProducts";
import Title from "../component/title";
import WhayZarrin from "../component/part/whayZarrin";
import Footer from "../component/part/footer";

const Home = () => {
  return (
    <div>
      <main className=" m-0">
        <div className=" bg-cover bg-no-repeat bg-[url('/src/assets/img/other/main.png')] w-full h-200">
      <h1 className="inline-block ml-auto text-center p-2 text-amber-700 text-5xl sr-only">فرش زرین نقش کاشان</h1>
          <NavHeader />
          <div className="w-full h-30 flex items-center justify-center">
            <NavLink to="/mainPage/products">
              <Button
                text="همین حالا خرید کن"
                color="yellow"
                size="large"
                types="button"
              />
            </NavLink>
          </div>
        </div>
      </main>
      <div>
        <section className="bg-gray-50">
       <Title title="دسته بندی ها" />
          <Collections />
       <Title title={"معرفی محصولات جدید"} />
          <NewProduct
            describtion="
            نمايانگرمعمارى اصيل باغ ايرانى وهندسه وعشق وخيال است؛ ساختار مستطيل
            باغ ايرائى باجوى هاى آب ازدوران ساساني و اوج آن دردوران صفوى هويت بخش
            طرح خشتى قالى ايرانی است باغ ايرانى در عين ﻭحدت داراى تنوع وكثرت گل
            ونقشمايه است در قالى باغ ايرانى هر مربع، خشتى وهر خشتى روايتى از
            باورهاى اصيل وكهن مردم استان چهارمحال وبختيارى است وفرم مربع كه
            ،خودنماد زمين، چهارعنصر آب، خاك، آتش وهوا، چهار فصل،چهار جهت،ايستايى،
            ثبات،تجسم كامل ماده است وقلمدان هاهمان نهرهاى آب كه تقسيم كننده فضای باغ
            هستند، نقوش خشت هاى سرو،انگور، گل زنبق،دست دلير،خشت فرشته ، گل لندنى
            را نیز توان درحجارى هاى قلعه چالشتر در شهركرد ديد هرختشت داراى مفاهيم و
            معانى خاص است مثلا:
             ختشت درخت سرو؛نمادآزادى،سرافرازى ،خرمى وجاودانگي
"
            imgColl={newCarpetBagh}
            diriction={true}
            navigationId="1"
            nameNewProduct="bageirani"
          />
          <NewProduct describtion="در هنر ایران باستان ، گل ها و گیاهان به عنوان نمادهای مهمی در فرهنگ و باور مردم بودند و در دوره هخامنشیان و ساسانیان در مهماری از نقوش گل بسیار استفاده می کردند. 
گلها در فرهنگ هخامنشیان نمادهایی از صلح هماهنگی جاودانگی و ارتباط با خدایان بودند . باغ ایرانی که با نام پردیس شناخته میشود پر از گلهای زیباست . مثل همین نقشه خشت شیدا که نمیان گر گلهای زیبای ایرانیست
درباور های اساطیری ایرانی نسل بشر یا نخستین زن و مرد باستان به نام مشی و مشیانه از ریشه دوکانه گیاهی به نام مهرگیاه در دل زمین آفریده شده اند
درواقع زمین و سپندارمذ ، مادر نسل بشری دانسته میشده است. 
اهورامزدا یه مشی و مشیگانه گفت که پدر و مادر جهانیان هستید . شما را با برترین عقل سلیم آفریدم جریان کارها به عقل سلیم به انجام رسانید.
اندشه نیک اندیشید
گفتار نیک گویید
کردار نیک ورزید

" imgColl={newCarpetkheshtsheyda} navigationId="3" diriction={false}
nameNewProduct="kheshtsheyda"
 />

          <br />
          <br />
          <br />
          
          <NewProduct
            describtion="
 بعضى از سبك وطرح هابا گذر زمان همچنان زيـبا ومدرن هستندمثل همين قالى هاى سلطان آباد
قالى سلطان آباد (نام قديم اراك) بارنگهای خاص بيش از ۲۵۰ سال است كه بين كشورهاى اروپايى و آمريكايى محبوبيت دارد وموردتوجه شركت انگليسى زیگلر هم قرارگرفت، آوازه اين قالى ها همه جا پيچيده چنان كه درحراج كريستى ونمايشگاههاى خارجى باقيمت بالايى معامله مى شوند
وخواهان زيادى دارند.
قالى سلطان آباد كاخ ملكه اليزابت درانگلستان پس از سالها هنوز درخشان، با شكوه و مدرن است."
            imgColl={newCarpetAdak}
            diriction={true}
            navigationId="2"
            nameNewProduct="adak"
          
          />
        </section>
        
        <WhayZarrin />
        <Footer />
      </div>
    </div>
  );
};

export default Home;
