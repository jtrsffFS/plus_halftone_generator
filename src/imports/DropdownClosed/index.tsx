import svgPaths from "./svg-6kq1d63dn8";

function DropdownTitle() {
  return (
    <div className="content-stretch flex items-center justify-between p-[8px] relative shrink-0 w-[324px]" data-name="Dropdown Title">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
      <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Option Name</p>
      <div className="content-stretch flex items-center justify-center overflow-clip p-[2px] relative shrink-0 size-[14px]" data-name="icon">
        <div className="relative shrink-0 size-[10.5px]" data-name="Vector 106 (Stroke)">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
            <path d={svgPaths.p2dde0c00} fill="var(--fill-0, white)" id="Vector 106 (Stroke)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function DropdownClosed() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Dropdown Closed">
      <DropdownTitle />
    </div>
  );
}