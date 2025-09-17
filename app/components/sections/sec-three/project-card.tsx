"use client";
import { useRouter } from "next/navigation";

export default function ProjectCard({
  id,
  imgPath,
  year,
  title,
  client,
  desc,
}: {
  id: string;
  imgPath: string;
  year: string;
  title: string;
  client: any;
  desc: string;
}) {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-[10px] w-[300px]">
      <div className="relative w-full h-[190px]">
        <img className="w-full h-full" src={imgPath} alt="" />
        <div
          style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
          className="absolute right-0 top-0 w-[25px] h-[25px] bg-black"
        ></div>
        <div
          style={{ clipPath: "polygon(0 0, 0 100%, 100% 100%)" }}
          className="absolute right-0 top-0 w-[25px] h-[25px] bg-main"
        ></div>
        <div
          onClick={() => router.push(`/${id}`)}
          className="absolute left-0 top-0 w-full h-full bg-black opacity-[.1] cursor-pointer hover:opacity-[0] duration-[.3s]"
        ></div>
      </div>
      <div className="flex gap-[12px] cursor-pointer" onClick={() => router.push(`/${id}`)}>
        <h3 className="text-[25px] font-caprasimo">{year}</h3>
        <div className="flex flex-col">
          <h1 className="font-sans text-[14px] text-nowrap">{title}</h1>
          <h2 className="text-[12px] text-main font-sans text-nowrap flex items-center">
            {client}
          </h2>
        </div>
      </div>
      <p className="text-[12px] mt-[10px] leading-[1.3]">{desc}</p>
    </div>
  );
}
