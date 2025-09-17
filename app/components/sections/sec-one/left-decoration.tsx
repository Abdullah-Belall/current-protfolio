export default function LeftDecoration() {
  return (
    <div className="flex flex-col w-fit items-center gap-3">
      <div className="flex flex-col items-center">
        <div className="flex justify-between w-[30px]">
          <div className="w-[10px] h-[10px] bg-main"></div>
          <div className="w-[10px] h-[10px] bg-main"></div>
        </div>
        <div className="w-[10px] h-[10px] bg-main"></div>
      </div>
      <div className="w-[30px] h-[150px] bg-white rounded-full"></div>
      <div className="flex flex-col items-center">
        <div className="w-[10px] h-[10px] bg-main"></div>
        <div className="flex justify-between w-[30px]">
          <div className="w-[10px] h-[10px] bg-main"></div>
          <div className="w-[10px] h-[10px] bg-main"></div>
        </div>
      </div>
    </div>
  );
}
