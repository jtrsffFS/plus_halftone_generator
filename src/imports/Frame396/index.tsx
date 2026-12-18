export default function Frame() {
  return (
    <div className="bg-[#5f6163] content-stretch flex items-center px-[24px] py-[12px] relative size-full">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
      <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Learn more</p>
    </div>
  );
}