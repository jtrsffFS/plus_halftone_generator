import svgPaths from "./svg-n07m1027bc";

function Frame() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center py-[100px] relative size-full">
          <div className="aspect-[1267/1272] flex-[1_0_0] min-h-px relative" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 731.115 734">
              <path d={svgPaths.p280bcb00} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Letterforms() {
  return (
    <div className="absolute inset-[37.28%_17.76%_38.53%_19.05%]" data-name="letterforms">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.3319 11.6096">
        <g id="letterforms">
          <path d={svgPaths.p33feb580} fill="var(--fill-0, #1B1A18)" id="F" />
          <path d={svgPaths.pb1e3f00} fill="var(--fill-0, #1B1A18)" id="+" />
          <path d={svgPaths.p1e197500} fill="var(--fill-0, #1B1A18)" id="S" />
        </g>
      </svg>
    </div>
  );
}

function LogoAndText() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="Logo and text">
      <div className="overflow-clip relative shrink-0 size-[48px]" data-name="identity / logo">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
          <path d="M48 0H0V48H48V0Z" fill="var(--fill-0, white)" id="box" />
        </svg>
        <Letterforms />
      </div>
      <p className="[word-break:break-word] font-['Akkurat_LL_TT:Bold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-right text-white whitespace-nowrap">Plus Halftone Generator</p>
    </div>
  );
}

function TitlePanel() {
  return (
    <div className="bg-[#1b1a18] content-stretch flex items-center p-[16px] relative shrink-0 w-[356px]" data-name="Title Panel">
      <LogoAndText />
    </div>
  );
}

function Buttons() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons">
      <div className="flex-[1_0_0] min-w-px relative" data-name="Secondary Button">
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Gradient</p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-w-px relative" data-name="Secondary Button">
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Image</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Modes() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Modes">
      <Buttons />
    </div>
  );
}

function Input() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Input">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Section Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Input Mode</p>
      </div>
      <Modes />
    </div>
  );
}

function Slider1() {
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
      <Slider1 />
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

function SliderGroup() {
  return (
    <div className="content-stretch flex gap-[12px] items-end relative shrink-0 w-full" data-name="Slider Group">
      <SliderValues />
      <ValueEntry />
    </div>
  );
}

function Slider() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[324px]" data-name="Slider">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Layer 1 Rows</p>
      </div>
      <SliderGroup />
    </div>
  );
}

function Slider3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Slider">
      <div className="bg-white h-[2px] relative shrink-0 w-full" />
      <div className="absolute bg-white left-0 size-[16px] top-[-7px]">
        <div aria-hidden className="absolute border border-[#3d3d3d] border-solid inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function SliderValues3() {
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

function SliderValues2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[19px] items-start min-w-px relative" data-name="Slider + Values">
      <Slider3 />
      <SliderValues3 />
    </div>
  );
}

function ValueEntry1() {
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

function SliderGroup1() {
  return (
    <div className="content-stretch flex gap-[12px] items-end relative shrink-0 w-full" data-name="Slider Group">
      <SliderValues2 />
      <ValueEntry1 />
    </div>
  );
}

function Slider2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[324px]" data-name="Slider">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Layer 2 Rows</p>
      </div>
      <SliderGroup1 />
    </div>
  );
}

function Slider5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Slider">
      <div className="bg-white h-[2px] relative shrink-0 w-full" />
      <div className="absolute bg-white left-0 size-[16px] top-[-7px]">
        <div aria-hidden className="absolute border border-[#3d3d3d] border-solid inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function SliderValues5() {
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

function SliderValues4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[19px] items-start min-w-px relative" data-name="Slider + Values">
      <Slider5 />
      <SliderValues5 />
    </div>
  );
}

function ValueEntry2() {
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

function SliderGroup2() {
  return (
    <div className="content-stretch flex gap-[12px] items-end relative shrink-0 w-full" data-name="Slider Group">
      <SliderValues4 />
      <ValueEntry2 />
    </div>
  );
}

function Slider4() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[324px]" data-name="Slider">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Layer 3 Rows</p>
      </div>
      <SliderGroup2 />
    </div>
  );
}

function Slider7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Slider">
      <div className="bg-white h-[2px] relative shrink-0 w-full" />
      <div className="absolute bg-white left-0 size-[16px] top-[-7px]">
        <div aria-hidden className="absolute border border-[#3d3d3d] border-solid inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function SliderValues7() {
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

function SliderValues6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[19px] items-start min-w-px relative" data-name="Slider + Values">
      <Slider7 />
      <SliderValues7 />
    </div>
  );
}

function ValueEntry3() {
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

function SliderGroup3() {
  return (
    <div className="content-stretch flex gap-[12px] items-end relative shrink-0 w-full" data-name="Slider Group">
      <SliderValues6 />
      <ValueEntry3 />
    </div>
  );
}

function Slider6() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[324px]" data-name="Slider">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Layer 4 Rows</p>
      </div>
      <SliderGroup3 />
    </div>
  );
}

function Slider9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Slider">
      <div className="bg-white h-[2px] relative shrink-0 w-full" />
      <div className="absolute bg-white left-0 size-[16px] top-[-7px]">
        <div aria-hidden className="absolute border border-[#3d3d3d] border-solid inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function SliderValues9() {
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

function SliderValues8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[19px] items-start min-w-px relative" data-name="Slider + Values">
      <Slider9 />
      <SliderValues9 />
    </div>
  );
}

function ValueEntry4() {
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

function SliderGroup4() {
  return (
    <div className="content-stretch flex gap-[12px] items-end relative shrink-0 w-full" data-name="Slider Group">
      <SliderValues8 />
      <ValueEntry4 />
    </div>
  );
}

function Slider8() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[324px]" data-name="Slider">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Layer 5 Rows</p>
      </div>
      <SliderGroup4 />
    </div>
  );
}

function Sliders() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-name="Sliders">
      <Slider />
      <Slider2 />
      <Slider4 />
      <Slider6 />
      <Slider8 />
    </div>
  );
}

function Buttons1() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons">
      <div className="flex-[1_0_0] min-w-px relative" data-name="Secondary Button">
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Horizontal Layers</p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-w-px relative" data-name="Secondary Button">
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Vertical Layers</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LayerOrientation() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Layer Orientation">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Layer Orientation</p>
      </div>
      <Buttons1 />
    </div>
  );
}

function Dropdown() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Dropdown">
      <div className="content-stretch flex items-center justify-between p-[8px] relative shrink-0 w-[324px]" data-name="Dropdown Title">
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">1:1</p>
        <div className="content-stretch flex items-center justify-center overflow-clip p-[2px] relative shrink-0 size-[14px]" data-name="icon">
          <div className="relative shrink-0 size-[10.5px]" data-name="Vector 106 (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
              <path d={svgPaths.p2dde0c00} fill="var(--fill-0, white)" id="Vector 106 (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function AspectRatioDropdown() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Aspect Ratio Dropdown">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Aspect Ratio</p>
      </div>
      <Dropdown />
    </div>
  );
}

function GradientControls() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Gradient Controls">
      <Sliders />
      <LayerOrientation />
      <AspectRatioDropdown />
    </div>
  );
}

function Gradient() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Gradient">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Section Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Gradient</p>
      </div>
      <GradientControls />
    </div>
  );
}

function Slider11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Slider">
      <div className="bg-white h-[2px] relative shrink-0 w-full" />
      <div className="absolute bg-white left-0 size-[16px] top-[-7px]">
        <div aria-hidden className="absolute border border-[#3d3d3d] border-solid inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function SliderValues11() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Akkurat_LL_TT:Regular',sans-serif] items-center justify-between leading-[8px] not-italic relative shrink-0 text-[10px] text-white w-full whitespace-nowrap" data-name="Slider Values">
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        001
      </p>
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        100
      </p>
    </div>
  );
}

function SliderValues10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[19px] items-start min-w-px relative" data-name="Slider + Values">
      <Slider11 />
      <SliderValues11 />
    </div>
  );
}

function SliderGroup5() {
  return (
    <div className="content-stretch flex h-[36px] items-end relative shrink-0 w-full" data-name="Slider Group">
      <SliderValues10 />
    </div>
  );
}

function Slider10() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[324px]" data-name="Slider">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Unit Size</p>
      </div>
      <SliderGroup5 />
    </div>
  );
}

function Slider13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Slider">
      <div className="bg-white h-[2px] relative shrink-0 w-full" />
      <div className="absolute bg-white left-0 size-[16px] top-[-7px]">
        <div aria-hidden className="absolute border border-[#3d3d3d] border-solid inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function SliderValues13() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Akkurat_LL_TT:Regular',sans-serif] items-center justify-between leading-[8px] not-italic relative shrink-0 text-[10px] text-white w-full whitespace-nowrap" data-name="Slider Values">
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        001
      </p>
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        100
      </p>
    </div>
  );
}

function SliderValues12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[19px] items-start min-w-px relative" data-name="Slider + Values">
      <Slider13 />
      <SliderValues13 />
    </div>
  );
}

function SliderGroup6() {
  return (
    <div className="content-stretch flex h-[36px] items-end relative shrink-0 w-full" data-name="Slider Group">
      <SliderValues12 />
    </div>
  );
}

function Slider12() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[324px]" data-name="Slider">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Grid Density</p>
      </div>
      <SliderGroup6 />
    </div>
  );
}

function Slider15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Slider">
      <div className="bg-white h-[2px] relative shrink-0 w-full" />
      <div className="absolute bg-white left-0 size-[16px] top-[-7px]">
        <div aria-hidden className="absolute border border-[#3d3d3d] border-solid inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function SliderValues15() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Akkurat_LL_TT:Regular',sans-serif] items-center justify-between leading-[8px] not-italic relative shrink-0 text-[10px] text-white w-full whitespace-nowrap" data-name="Slider Values">
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        001
      </p>
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        100
      </p>
    </div>
  );
}

function SliderValues14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[19px] items-start min-w-px relative" data-name="Slider + Values">
      <Slider15 />
      <SliderValues15 />
    </div>
  );
}

function SliderGroup7() {
  return (
    <div className="content-stretch flex h-[36px] items-end relative shrink-0 w-full" data-name="Slider Group">
      <SliderValues14 />
    </div>
  );
}

function Slider14() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[324px]" data-name="Slider">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Weight Max</p>
      </div>
      <SliderGroup7 />
    </div>
  );
}

function Slider17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Slider">
      <div className="bg-white h-[2px] relative shrink-0 w-full" />
      <div className="absolute bg-white left-0 size-[16px] top-[-7px]">
        <div aria-hidden className="absolute border border-[#3d3d3d] border-solid inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function SliderValues17() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Akkurat_LL_TT:Regular',sans-serif] items-center justify-between leading-[8px] not-italic relative shrink-0 text-[10px] text-white w-full whitespace-nowrap" data-name="Slider Values">
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        001
      </p>
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        100
      </p>
    </div>
  );
}

function SliderValues16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[19px] items-start min-w-px relative" data-name="Slider + Values">
      <Slider17 />
      <SliderValues17 />
    </div>
  );
}

function SliderGroup8() {
  return (
    <div className="content-stretch flex h-[36px] items-end relative shrink-0 w-full" data-name="Slider Group">
      <SliderValues16 />
    </div>
  );
}

function Slider16() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[324px]" data-name="Slider">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Weight Min</p>
      </div>
      <SliderGroup8 />
    </div>
  );
}

function Slider19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Slider">
      <div className="bg-white h-[2px] relative shrink-0 w-full" />
      <div className="absolute bg-white left-0 size-[16px] top-[-7px]">
        <div aria-hidden className="absolute border border-[#3d3d3d] border-solid inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function SliderValues19() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Akkurat_LL_TT:Regular',sans-serif] items-center justify-between leading-[8px] not-italic relative shrink-0 text-[10px] text-white w-full whitespace-nowrap" data-name="Slider Values">
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        001
      </p>
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        100
      </p>
    </div>
  );
}

function SliderValues18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[19px] items-start min-w-px relative" data-name="Slider + Values">
      <Slider19 />
      <SliderValues19 />
    </div>
  );
}

function SliderGroup9() {
  return (
    <div className="content-stretch flex h-[36px] items-end relative shrink-0 w-full" data-name="Slider Group">
      <SliderValues18 />
    </div>
  );
}

function Slider18() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[324px]" data-name="Slider">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Contrast</p>
      </div>
      <SliderGroup9 />
    </div>
  );
}

function Slider21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Slider">
      <div className="bg-white h-[2px] relative shrink-0 w-full" />
      <div className="absolute bg-white left-0 size-[16px] top-[-7px]">
        <div aria-hidden className="absolute border border-[#3d3d3d] border-solid inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function SliderValues21() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Akkurat_LL_TT:Regular',sans-serif] items-center justify-between leading-[8px] not-italic relative shrink-0 text-[10px] text-white w-full whitespace-nowrap" data-name="Slider Values">
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        001
      </p>
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        100
      </p>
    </div>
  );
}

function SliderValues20() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[19px] items-start min-w-px relative" data-name="Slider + Values">
      <Slider21 />
      <SliderValues21 />
    </div>
  );
}

function SliderGroup10() {
  return (
    <div className="content-stretch flex h-[36px] items-end relative shrink-0 w-full" data-name="Slider Group">
      <SliderValues20 />
    </div>
  );
}

function Slider20() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[324px]" data-name="Slider">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Noise Scale</p>
      </div>
      <SliderGroup10 />
    </div>
  );
}

function Slider23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Slider">
      <div className="bg-white h-[2px] relative shrink-0 w-full" />
      <div className="absolute bg-white left-0 size-[16px] top-[-7px]">
        <div aria-hidden className="absolute border border-[#3d3d3d] border-solid inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function SliderValues23() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Akkurat_LL_TT:Regular',sans-serif] items-center justify-between leading-[8px] not-italic relative shrink-0 text-[10px] text-white w-full whitespace-nowrap" data-name="Slider Values">
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        001
      </p>
      <p className="relative shrink-0" style={{ fontFeatureSettings: '"lnum", "tnum"' }}>
        100
      </p>
    </div>
  );
}

function SliderValues22() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[19px] items-start min-w-px relative" data-name="Slider + Values">
      <Slider23 />
      <SliderValues23 />
    </div>
  );
}

function SliderGroup11() {
  return (
    <div className="content-stretch flex h-[36px] items-end relative shrink-0 w-full" data-name="Slider Group">
      <SliderValues22 />
    </div>
  );
}

function Slider22() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[324px]" data-name="Slider">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Min Width</p>
      </div>
      <SliderGroup11 />
    </div>
  );
}

function Sliders1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-name="Sliders">
      <Slider10 />
      <Slider12 />
      <Slider14 />
      <Slider16 />
      <Slider18 />
      <Slider20 />
      <Slider22 />
    </div>
  );
}

function Buttons3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Buttons">
      <div className="flex-[1_0_0] min-w-px relative" data-name="Secondary Button">
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Reset to Defaults</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Buttons4() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons">
      <div className="flex-[1_0_0] min-w-px relative" data-name="Secondary Button">
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">High Contrast</p>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-w-px relative" data-name="Secondary Button">
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Invert</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Buttons2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons">
      <Buttons3 />
      <Buttons4 />
    </div>
  );
}

function HalftoneControls() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Halftone Controls">
      <Sliders1 />
      <Buttons2 />
    </div>
  );
}

function Halftone() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Halftone">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Section Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Halftone</p>
      </div>
      <HalftoneControls />
    </div>
  );
}

function Dropdown1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Dropdown">
      <div className="content-stretch flex items-center justify-between p-[8px] relative shrink-0 w-[324px]" data-name="Dropdown Title">
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">White 00</p>
        <div className="content-stretch flex items-center justify-center overflow-clip p-[2px] relative shrink-0 size-[14px]" data-name="icon">
          <div className="relative shrink-0 size-[10.5px]" data-name="Vector 106 (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
              <path d={svgPaths.p2dde0c00} fill="var(--fill-0, white)" id="Vector 106 (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HalftoneColorDropdown() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Halftone Color Dropdown">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Halftone Color</p>
      </div>
      <Dropdown1 />
    </div>
  );
}

function Dropdown2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Dropdown">
      <div className="content-stretch flex items-center justify-between p-[8px] relative shrink-0 w-[324px]" data-name="Dropdown Title">
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Black 100</p>
        <div className="content-stretch flex items-center justify-center overflow-clip p-[2px] relative shrink-0 size-[14px]" data-name="icon">
          <div className="relative shrink-0 size-[10.5px]" data-name="Vector 106 (Stroke)">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
              <path d={svgPaths.p2dde0c00} fill="var(--fill-0, white)" id="Vector 106 (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function BackgroundColorDropdown() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Background Color Dropdown">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Subsection Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Background Color</p>
      </div>
      <Dropdown2 />
    </div>
  );
}

function ColorControls() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Color Controls">
      <HalftoneColorDropdown />
      <BackgroundColorDropdown />
    </div>
  );
}

function Color() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Color">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[324px]" data-name="Section Title">
        <p className="[word-break:break-word] font-['Akkurat_LL_TT:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Color</p>
      </div>
      <ColorControls />
    </div>
  );
}

function Body() {
  return (
    <div className="bg-[#3d3d3d] flex-[1_0_0] min-h-px relative w-[356px]" data-name="Body">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[36px] items-start p-[16px] relative size-full">
          <Input />
          <Gradient />
          <Halftone />
          <Color />
        </div>
      </div>
    </div>
  );
}

function StepNavigation() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-[356px]" data-name="Step Navigation">
      <div className="bg-white flex-[1_0_0] min-w-px relative" data-name="Primary Button">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center px-[24px] py-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#1b1a18] text-[14px] whitespace-nowrap">SVG</p>
            <div className="content-stretch flex items-center justify-center overflow-clip p-[2px] relative shrink-0 size-[14px]" data-name="icon">
              <div className="h-[10.063px] relative shrink-0 w-[10.5px]">
                <div className="absolute inset-[0_0_-4.97%_0]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5625">
                    <path d={svgPaths.p3b907120} id="Vector 110" stroke="var(--stroke-0, #1B1A18)" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] min-w-px relative" data-name="Secondary Button">
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
            <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Clear Image</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RightInterface() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-full items-start relative shrink-0 w-[356px]" data-name="Right Interface">
      <TitlePanel />
      <Body />
      <StepNavigation />
    </div>
  );
}

function Configurator() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-start min-h-px relative w-full" data-name="Configurator">
      <Frame />
      <RightInterface />
    </div>
  );
}

export default function HalftoneGenerator() {
  return (
    <div className="bg-black content-stretch flex flex-col items-start p-[24px] relative size-full" data-name="Halftone Generator">
      <Configurator />
    </div>
  );
}