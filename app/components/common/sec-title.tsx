import TitleDecoration from "../sections/sec-one/title-decoration";

export default function SecTitle({ title }: { title: string }) {
  return (
    <div className="flex flex-col gap-[6px]">
      <TitleDecoration length={6} />
      <h1 className="font-monoton text-[40px] text-white">
        {title.split(" ").map((word, index) => (
          <span key={index} className="inline-block mr-[15px]">
            {word}
          </span>
        ))}
      </h1>
    </div>
  );
}
