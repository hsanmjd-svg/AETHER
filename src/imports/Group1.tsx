import imgGemini from "figma:asset/f99f8276e6315073204aff1fa020274ba089e731.png";

function Gemini() {
  return (
    <div className="absolute h-[15.245px] left-[58.74px] top-0 w-[41.356px]" data-name="Gemini">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgGemini} />
    </div>
  );
}

export default function Group() {
  return (
    <div className="relative size-full">
      <p className="absolute font-['Aeonik:Regular',sans-serif] leading-[15.257px] left-0 not-italic text-[#666666] text-[10.68px] text-nowrap top-[3.05px] whitespace-pre">Powered by</p>
      <Gemini />
    </div>
  );
}
