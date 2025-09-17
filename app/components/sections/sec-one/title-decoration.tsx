export default function TitleDecoration({ length }: { length: number }) {
  return (
    <div className="flex ml-[-10px]">
      <div
        style={{ clipPath: "polygon(50% 0, 100% 0%, 50% 100%, 50% 100%)" }}
        className="w-[20px] h-[20px] bg-main"
      ></div>
      {Array.from({ length }).map((_, index) => (
        <div
          key={index}
          style={{ clipPath: "polygon(50% 0, 100% 0%, 50% 100%, 0% 100%)" }}
          className="w-[20px] h-[20px] bg-main ml-[-6px]"
        ></div>
      ))}
    </div>
  );
}
