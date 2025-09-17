import { GiDandelionFlower } from "react-icons/gi";
import SecTitle from "../../common/sec-title";

export default function SecTwo() {
  return (
    <section className="relative sm:h-[500px] overflow-hidden bg-black">
      {/* <div className="absolute top-0 left-0 w-full h-full bg-[#8888]">
        <img className="w-full h-full object-stritch" src="/sec-two-bg.png" alt="non-image" />
      </div> */}
      <div className="container relative z-10 pt-[20px] mx-auto px-[40px] h-full flex gap-[140px] flex">
        <div className="w-[20%] h-full relative hidden xl:block">
          <div
            className="w-full h-full bg-main"
            style={{ clipPath: "polygon(0 20%, 100% 0, 100% 100%, 0% 100%)" }}
          ></div>
          <div
            className="w-full h-[calc(100%-35px)] bg-main absolute bottom-0 left-[40px]"
            style={{ clipPath: "polygon(0 20%, 100% 0, 100% 100%, 0% 100%)" }}
          ></div>
        </div>
        <div className="flex flex-col">
          <SecTitle title={"About Me"} />
          <p className="font-sans text-white max-w-[600px] leading-[1.8] mt-[90px]">
            Full stack Developer (React.js | Node.js) with 2+ years of experience in building
            scalable web applications, developing APIs, and optimizing performance. Proficient in
            React.js, Node.js, and database management. Skilled in delivering high- quality code and
            ensuring seamless frontend-backend integration.
          </p>
          <div className="flex flex-col mt-[30px] gap-[10px]">
            <h2 className="font-caprasimo text-[20px]">Skill & Interest</h2>
            <ul className="flex gap-[20px] ml-[15px] flex-wrap">
              <li className="flex items-center gap-[10px] font-caprasimo">
                <GiDandelionFlower className="text-main text-[18px]" />
                <p>Frontend</p>
              </li>
              <li className="flex items-center gap-[10px] font-caprasimo">
                <GiDandelionFlower className="text-main text-[18px]" />
                <p>Backend</p>
              </li>
              <li className="flex items-center gap-[10px] font-caprasimo">
                <GiDandelionFlower className="text-main text-[18px]" />
                <p>Database</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
