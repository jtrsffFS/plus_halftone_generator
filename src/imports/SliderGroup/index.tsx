import svgPaths from "./svg-yeiz7zgbjz";

function Slider() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Slider">
      <div className="bg-white h-[2px] relative shrink-0 w-full" />
      <div className="absolute bg-white left-0 size-[16px] top-[-7px]">
        <div aria-hidden className="absolute border border-[#3d3d3d] border-solid inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function SliderValues1() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Akkurat_LL_TT:Regular',sans-serif] items-center justify-between leading-[8px] not-italic relative shrink-0 text-[10px] text-white w-full whitespace-nowrap" data-name="Slider Values">
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        000
      </p>
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        010
      </p>
    </div>
  );
}

function SliderValues() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[19px] items-start min-w-px relative" data-name="Slider + Values">
      <Slider />
      <SliderValues1 />
    </div>
  );
}

function ValueEntry() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[36px]" data-name="Value Entry">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
      <div className="content-stretch flex items-center justify-center px-[2px] py-[4px] relative shrink-0 size-[20px]" data-name="icon">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="h-[12.5px] relative w-[15.005px]">
              <div className="absolute inset-[-5.2%_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.0049 13.8">
                  <path d={svgPaths.p47c0580} id="Vector 126" stroke="var(--stroke-0, white)" strokeWidth="1.3" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SliderGroup() {
  return (
    <div className="content-stretch flex gap-[12px] items-end relative size-full" data-name="Slider Group">
      <SliderValues />
      <ValueEntry />
    </div>
  );
}