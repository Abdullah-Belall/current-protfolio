import { MdEmail, MdOutlinePhoneInTalk } from "react-icons/md";
import TitleDecoration from "../sec-one/title-decoration";
import CallMethod from "./call-method";
import { FaFacebookSquare, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative !bg-black pt-[100px]">
      <div className="flex gap-[20px] items-center justify-center overflow-hidden">
        <TitleDecoration length={50} />
        <div className="flex flex-col items-center">
          <h1 className="text-[35px] font-monoton text-nowrap">
            <span>Get</span> <span className="mx-[12px]">In</span> <span>Touch</span>
          </h1>
        </div>
        <div className="flex mr-[-10px]">
          {Array.from({ length: 50 }).map((_, index) => (
            <div
              key={index}
              style={{ clipPath: "polygon(0 0, 50% 0, 100% 100%, 50% 100%)" }}
              className="w-[20px] h-[20px] bg-main mr-[-6px]"
            ></div>
          ))}
          <div
            style={{ clipPath: "polygon(0 0, 50% 0, 50% 100%, 50% 100%)" }}
            className="w-[20px] h-[20px] bg-main"
          ></div>
        </div>
      </div>
      <p className="font-caprasimo text-main text-[18px] mx-auto w-fit">Let’s Work Together</p>
      <ul className="relative w-full mt-[100px] flex justify-center gap-[100px] px-[50px] flex-wrap">
        <li className="absolute left-0 bottom-[-20px] w-full h-[100px] bg-main"></li>
        <li className="w-[200px]">
          <CallMethod
            icon={
              <>
                <MdOutlinePhoneInTalk />
              </>
            }
            title="Mobile"
            value="+20 100 951 7926"
          />
        </li>
        <li className="w-[200px]">
          <CallMethod
            icon={
              <>
                <MdEmail />
              </>
            }
            title="Email"
            value="abdullahbelal102938@gmail.com"
          />
        </li>
        <li className="w-[200px]">
          <CallMethod
            icon={
              <>
                <FaLinkedin />
              </>
            }
            title="LinkedIn"
            value="linkedin.com/in/abdullah-belall/"
          />
        </li>
        <li className="w-[200px]">
          <CallMethod
            icon={
              <>
                <FaFacebookSquare />
              </>
            }
            title="Facebook"
            value="facebook.com/share/1CFWm2tN3B/"
          />
        </li>
      </ul>
    </footer>
  );
}
