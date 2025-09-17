"use client";
import { useState } from "react";

export default function CallMethod({
  icon,
  title,
  value,
}: {
  icon: any;
  title: string;
  value: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // reset after 2s
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="w-full relative h-[200px]">
      <div
        className="w-full h-[150px] bg-[#303030] absolute left-0 top-0"
        style={{ clipPath: "polygon(65% 0, 100% 45%, 100% 100%, 0 100%, 0 0)" }}
      ></div>
      <div
        style={{
          clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        }}
        className="bg-main flex justify-center items-center text-black text-[35px] w-[70px] h-[70px] absolute left-[50%] top-0 translate-x-[-50%] translate-y-[-50%]"
      >
        {icon}
      </div>
      <h1 className="font-caprasimo text-[20px] absolute left-[50%] top-[25%] translate-x-[-50%] text-white">
        {title}
      </h1>
      <h2
        onClick={handleCopy}
        className="font-caprasimo cursor-pointer text-white min-[1215px]:text-black max-w-[250px] truncate text-[18px] absolute bottom-0 w-fit left-[50%] translate-x-[-50%] text-nowrap hover:underline"
        title="Click to copy"
      >
        {copied ? "Copied!" : value}
      </h2>
    </div>
  );
}
