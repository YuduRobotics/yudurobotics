import Link from "next/link";
// import React from "react";
interface JumpingButtonsProps {
  ishorizontal?: boolean;
  text1?: string;
  text2?: string;
  text3?: string;
  bgColor?: string;
  textColor?: string;
  link?: string;
  onClick?: () => void;
}
const faceClass =
  "relative z-10 rounded-2xl border border-green-500 text-md lg:text-lg h-20 w-32 lg:h-24 lg:w-40 flex flex-col justify-center items-center leading-tight transition-transform duration-200 ease-out hover:translate-y-2 group-hover:translate-y-2 active:translate-y-4 group-active:translate-y-4 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 group-focus-visible:ring-2 group-focus-visible:ring-white motion-reduce:transition-none";

const JumpingButtons: React.FC<JumpingButtonsProps> = ({
  ishorizontal = false,
  text1,
  text2,
  text3,
  bgColor,
  textColor,
  link = "",
  onClick,
}) => {
  return (
    <div
      className={`${
        ishorizontal
          ? "flex flex-row"
          : "flex flex-row lg:flex-col lg:space-y-10 px-8"
      } justify-center items-center space-x-8 font-tthoves`}
    >
      <div className="flex flex-col justify-center items-start">
        {link && link !== "#" ? (
          <Link href={link} className="group block rounded-2xl outline-none">
            <div
              className={faceClass}
              style={{
                backgroundColor: bgColor || "#F00",
                color: textColor || "#FFF",
              }}
            >
              <span className="block font-tthoves-semiBold">
                {text1 || "Lemme"}
              </span>
              <span className="block italic font-tthoves-bold">
                {text2 || "Explore"}
              </span>
              {text3 !== " " && (
                <span className="block font-tthoves-semiBold">{text3}</span>
              )}
            </div>
          </Link>
        ) : (
          <button
            type="button"
            onClick={onClick}
            className={`group outline-none ${faceClass}`}
            style={{
              backgroundColor: bgColor || "#F00",
              color: textColor || "#FFF",
            }}
          >
            <span className="block font-tthoves-semiBold">
              {text1 || "Lemme"}
            </span>
            <span className="block italic font-tthoves-bold">
              {text2 || "Explore"}
            </span>
            {text3 !== " " && (
              <span className="block font-tthoves-semiBold">{text3}</span>
            )}
          </button>
        )}

        <div
          className="rounded-2xl bg-[#0A4029] -mt-16 lg:-mt-20 h-20 w-32 lg:h-24 lg:w-40"
        />
      </div>
    </div>
  );
};

export default JumpingButtons;
