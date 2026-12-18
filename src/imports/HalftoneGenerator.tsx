type TextProps = {
  text: string;
};

function Text({ text }: TextProps) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[48px] py-[16px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-nowrap">{text}</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d3d3d3] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

export default function HalftoneGenerator() {
  return (
    <div className="bg-white content-stretch flex items-start relative size-full" data-name="Halftone Generator">
      <div className="bg-[#f8f8f8] content-stretch flex flex-col gap-[16px] h-full items-start overflow-clip p-[24px] relative shrink-0 w-[360px]" data-name="Preview Panel">
        <Text text="Regenerate" />
        <Text text="Export SVG" />
      </div>
      <div className="basis-0 grow h-full min-h-px min-w-px shrink-0" data-name="Control Panel" />
    </div>
  );
}