import React from "react";
import { introContent, sermonSections } from "../data/ghadirContent";
import HighlightedText from "../components/HighlightedText";
import { BookOpen, Quote, Users } from "lucide-react";

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const toPersianNumber = (num: number): string => {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return num
    .toString()
    .replace(/\d/g, (digit) => persianDigits[parseInt(digit, 10)]);
};

export const ScholarlyEditorial: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#faf8f4] px-4 pb-32 pt-12 font-serif text-[#2c332e]">
      <header className="mx-auto mb-10 max-w-6xl border-b-4 border-double border-[#2c332e] pb-6 text-center animate-fade-in">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#2c332e]/10 px-4 pb-2 font-sans text-xs font-bold text-[#5c6e5e]">
          <span>خطبه غدیر خم</span>
          <span className="text-base font-bold text-[#1c3322]">
            باسمه تعالی
          </span>
          <span>۱۸ ذی الحجه سال ۱۰ هجری</span>
        </div>

        <h1 className="mb-2 mt-0 text-3xl font-black leading-[1.1] text-[#1c3322] sm:text-[3.5rem]">
          خطبه مبارک غدیر خم
        </h1>
        <p className="mx-auto max-w-xl font-sans text-lg text-[#5c6e5e]">
          خوانش فرازهای تکان‌دهنده خطبه مبارک غدیر
        </p>
        <p className="mx-auto max-w-xl font-sans italic text-[#5c6e5e] text-sm">
          به همراه بررسی اسناد و فهرست تفصیلی راویان صحابه و تابعین
        </p>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(18rem,4fr)]">
        <article className="relative rounded-xl border border-[#2c332e]/20 bg-white/60 p-8 shadow-[0_1px_3px_rgba(0,0,0,0.02)] lg:col-start-1 lg:row-start-1">
          <div className="absolute -top-3 right-6 bg-[#2c332e] px-3 py-[0.15rem] font-sans text-[0.65rem] font-bold text-white">
            مقدمه
          </div>

          <h2 className="mb-6 mt-0 border-b border-[#2c332e]/15 pb-2 text-[1.75rem] font-bold text-[#1c3322]">
            بستر تاریخی و اهمیت واقعه غدیر در متون روایی اسلام
          </h2>

          <div className="text-justify text-[1.05rem] leading-[2.15] text-[#3c453e]">
            <p className="border-r-4 border-[#2c332e] pr-4 text-[1.2rem] font-bold leading-[2.3] text-[#122818]">
              {introContent.paragraphs[2].text}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#2c332e]/10 pt-6 text-[0.85rem] sm:grid-cols-2">
              <p>{introContent.paragraphs[0].text}</p>
              <p>{introContent.paragraphs[1].text}</p>
            </div>

            <p className="mt-4 rounded bg-[#f2efe8] border-r-4 border-[#2c332e]/60 p-4 font-sans text-[0.85rem] italic">
              {introContent.paragraphs[3].text}
            </p>
          </div>
        </article>

        <aside className="flex flex-col gap-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-r lg:border-[#2c332e]/20 lg:pr-6">
          <div className="border-4 border-double border-[#2c332e] p-5 text-center">
            <span className="block font-sans text-[0.65rem] font-bold uppercase text-[#5c6e5e] ">
              اسناد روایت حدیث غدیر
            </span>
            <div className="my-2 text-3xl font-black text-[#1c3322]">
              ۳۶۰ نفر
            </div>
            <p className="m-0 text-xs text-[#3c453e]">
              تعداد علمای طراز اول اهل سنت که در طول قرن دوم تا چهاردهم هجری این
              روایت متواتر را به طور رسمی نقل کرده‌اند.
            </p>
          </div>

          <div className="rounded-xl border border-[#2c332e]/20 bg-[#fcfbf9] p-5">
            <h3 className="mb-3 mt-0 flex items-center gap-2 border-b border-[#2c332e]/20 pb-2 text-[0.85rem] font-black text-[#1c3322]">
              <Users className="h-4 w-4" />
              <span>راویان از میان صحابه</span>
            </h3>
            <p className="mb-4 mt-0 text-sm text-[#5c6e5e]">
              بر اساس کتب تراجم، <span className="font-bold text-lg">۱۱۰</span>{" "}
              نفر از صحابه پیامبر گرامی اسلام این واقعه را مستقیم نقل کرده‌اند
              که مهم‌ترین آن‌ها عبارتند از:
            </p>

            <div className="flex flex-wrap gap-1.5">
              {introContent.narrators[0].list.map((name, i) => (
                <span
                  key={i}
                  className="rounded border border-[#2c332e]/15 bg-white px-2 py-[0.15rem] font-sans text-xs text-[#2c332e] transition-colors duration-200 hover:bg-[#2c332e] hover:text-white"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#2c332e]/20 bg-[#fcfbf9] p-5">
            <h3 className="mb-3 mt-0 flex items-center gap-2 border-b border-[#2c332e]/20 pb-2 text-[0.85rem] font-black text-[#1c3322]">
              <BookOpen className="h-4 w-4" />
              <span>کتب دست اول و منابع روایی</span>
            </h3>
            <p className="mb-4 mt-0 text-sm text-[#5c6e5e]">
              متن کامل خطبه غدیر با اختلاف اندکی در تعابیر، در منابع متعددی ثبت
              شده که طبق تحقیق علامه طباطبایی، این اسناد متواترند:
            </p>
            <ul className="m-0 list-disc pr-5 text-sm text-[#3c453e]">
              {introContent.sources.map((src, i) => (
                <li key={i} className="mb-2 hover:text-[#1c3322]">
                  {src}
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-[#2c332e]/10 pt-3 text-sm font-bold italic text-[#5c6e5e]">
              * علامه امینی در کتاب الغدیر خود با آوردن نام تک‌تک صحابیون و
              راویان، تواتر حدیث را در تمام اعصار اثبات کرده است.
            </div>
          </div>

          <div className="border-r-2 border-[#2c332e]/60 p-4 text-l italic text-[#5c6e5e]">
            «خوانش دقیق و تحلیلی این خطبه نشان می‌دهد که رسالت دینی بدون تبیین
            ولایت ناقص و ناتمام می‌ماند. فرازهای صریح این بیعت نشانگر جامعیت دین
            اسلام در ترسیم آینده امت است.»
          </div>
        </aside>

        <section className="flex flex-col gap-12 lg:col-start-1 lg:row-start-2">
          <div className="flex items-center justify-between border-t-2 border-[#2c332e]/30 pt-4">
            <h3 className="m-0 text-[1.6rem] font-black text-[#1c3322]">
              بخش‌های تکان‌دهنده خطبه
            </h3>
            <span className="font-sans text-xs text-[#5c6e5e]">
              ۲۷ بخش تفصیلی
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {sermonSections.map((sec, index) => {
              const isHighlighted = index % 4 === 0;

              return (
                <div
                  key={sec.id}
                  className={cx(
                    "border-b border-[#2c332e]/20 py-5",
                    isHighlighted &&
                      "rounded-xl border-t border-b-2 border-[#2c332e]/20 bg-[#f6f3eb] p-6",
                  )}
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2c332e] font-sans text-[0.65rem] font-bold text-white">
                      {toPersianNumber(sec.id)}
                    </span>
                    <h4 className="m-0 text-[1.15rem] font-bold text-[#1c3322]">
                      {sec.title}
                    </h4>
                  </div>

                  {isHighlighted && (
                    <div className="mb-3 flex items-center gap-1 font-sans text-[0.7rem] font-bold text-[#7c581e]">
                      <Quote className="h-3 w-3 rotate-180" />
                      <span>فراز کلیدی و حائز اهمیت:</span>
                    </div>
                  )}

                  <div className="text-justify text-[0.95rem] leading-[2.15] text-[#3c453e]">
                    <HighlightedText
                      text={sec.text}
                      phrases={sec.highlightedPhrases}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="mx-auto mt-16 max-w-6xl border-t border-[#2c332e]/20 pt-6 text-center font-sans text-sm text-[#5c6e5e]">
        اگر این روایت برایتان روشنگر بود، آن را با دیگران به اشتراک بگذارید تا
        پیام غدیر زنده‌تر و گسترده‌تر شنیده شود.
      </footer>
    </div>
  );
};

export default ScholarlyEditorial;
