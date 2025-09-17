import Image from "next/image";
import LeftDecoration from "./left-decoration";
import TitleDecoration from "./title-decoration";
import abdullahBelalAvatar from "@/public/me2.png";
import LiquidEther from "../sec-two/LiquidEther";

export default function SecOne() {
  return (
    <section className="relative h-dvh overflow-hidden bg-black">
      {/* <LiquidEther
        mouseForce={20}
        cursorSize={100}
        isViscous={false}
        viscous={30}
        iterationsViscous={32}
        iterationsPoisson={32}
        resolution={0.5}
        isBounce={false}
        autoDemo={true}
        autoSpeed={0.5}
        autoIntensity={2.2}
        takeoverDuration={0.25}
        autoResumeDelay={3000}
        autoRampDuration={0.6}
      /> */}
      {/* <div
        style={{ clipPath: "polygon(78% 0, 100% 0, 100% 100%, 62% 100%)" }}
        className="absolute bg-main right-0 top-0 w-full h-full z-10"
      ></div> */}
      {/*  */}
      <div className="absolute left-0 top-0 container mx-auto px-[10px] md:px-[40px] h-full flex gap-[35px] flex items-center">
        <LeftDecoration />
        <div className="flex flex-col gap-[10px]">
          <TitleDecoration length={13} />
          <h2
            style={{
              textShadow: "0px 0px 4px rgba(255, 255, 255, 1)",
            }}
            className="font-caprasimo text-[20px]"
          >
            Online Portfolio
          </h2>
          <h1 className="text-[45px] md:text-[70px] font-monoton flex flex-col">
            <span>Abdullah</span>
            <span>Belal</span>
          </h1>
        </div>
      </div>
      {/*  */}
      <div className="hidden xl:block absolute bottom-[-10px] right-[100px] z-20">
        <Image width={550} height={600} src={abdullahBelalAvatar} alt="abdullah belal avatar" />
      </div>
    </section>
  );
}
