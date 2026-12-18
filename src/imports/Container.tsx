import svgPaths from "./svg-fakbblw5jx";
import clsx from "clsx";

function Wrapper5({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start relative w-full">{children}</div>
    </div>
  );
}
type DropdownProps = {
  additionalClassNames?: string;
};

function Dropdown({ children, additionalClassNames = "" }: React.PropsWithChildren<DropdownProps>) {
  return (
    <div className="basis-0 bg-[#1b1a18] grow min-h-px min-w-px relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none" />
      <div className="size-full">
        <div className={clsx("bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px pt-[-937px] relative size-full", additionalClassNames)}>
          <OptionText1 text="White 00" />
          <OptionText1 text="Alabaster 10" />
          <OptionText1 text="Alabaster 20" />
          <OptionText1 text="Alabaster 30" />
          <OptionText1 text="Aluminum 40" />
          <OptionText1 text="Aluminum 50" />
          <OptionText1 text="Aluminum 60" />
          <OptionText1 text="Steel 70" />
          <OptionText1 text="Steel 80" />
          <OptionText1 text="Steel 90" />
          <OptionText1 text="Black 100" />
        </div>
      </div>
    </div>
  );
}

function Container1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">{children}</div>
    </div>
  );
}

function Slider({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative self-stretch shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">{children}</div>
    </div>
  );
}

function Wrapper4({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">{children}</div>
    </div>
  );
}

function Wrapper3({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-[13.078px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative w-full">{children}</div>
    </div>
  );
}

function Label({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="basis-0 bg-[#3d3d3d] grow min-h-px min-w-px relative shrink-0">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center p-[8px] relative w-full">{children}</div>
      </div>
    </div>
  );
}

function Wrapper2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-[#3d3d3d] relative shrink-0 w-full">
      <div className="size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[17px] items-start pb-[12px] pt-[4px] px-[4px] relative w-full">{children}</div>
      </div>
    </div>
  );
}

function Layer1Rows({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-[#3d3d3d] relative shrink-0 w-full">
      <div className="size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[12px] pt-[4px] px-[4px] relative w-full">{children}</div>
      </div>
    </div>
  );
}

function Wrapper1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-[#1b1a18] relative shrink-0 w-full">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[20px] items-start p-[12px] relative w-full">{children}</div>
      </div>
    </div>
  );
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[14px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}
type OptionText1Props = {
  text: string;
};

function OptionText1({ text }: OptionText1Props) {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-0 not-italic text-[#0a0a0a] text-[12px] top-0 w-0">{text}</p>
    </div>
  );
}
type LabelText1Props = {
  text: string;
};

function LabelText1({ text }: LabelText1Props) {
  return (
    <div className="h-[18px] relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] left-0 not-italic text-[12px] text-nowrap text-white top-[3.5px]">{text}</p>
      </div>
    </div>
  );
}
type SliderLabelAndValueProps = {
  text: string;
  text1: string;
};

function SliderLabelAndValue({ text, text1 }: SliderLabelAndValueProps) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between leading-[18px] not-italic relative text-[12px] text-nowrap text-white w-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium relative shrink-0">{text}</p>
        <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0">{text1}</p>
      </div>
    </div>
  );
}
type OptionTextProps = {
  text: string;
};

function OptionText({ text }: OptionTextProps) {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-0 not-italic text-[12px] text-white top-0 w-0">{text}</p>
    </div>
  );
}
type TextTextProps = {
  text: string;
};

function TextText({ text }: TextTextProps) {
  return (
    <Wrapper3>
      <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#a3a7ad] text-[12px] text-right w-full">{text}</p>
    </Wrapper3>
  );
}
type LabelTextProps = {
  text: string;
};

function LabelText({ text }: LabelTextProps) {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#a3a7ad] text-[12px] text-nowrap">{text}</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#3d3d3d] relative shrink-0 size-[28px]">
      <div aria-hidden="true" className="absolute border border-[#a3a7ad] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <Wrapper>
          <path d={svgPaths.p3fb08a80} id="Vector" stroke="var(--stroke-0, #A3A7AD)" strokeLinejoin="round" />
          <path d="M12.25 1.75V4.66667H9.33333" id="Vector_2" stroke="var(--stroke-0, #A3A7AD)" />
          <path d={svgPaths.p32253d00} id="Vector_3" stroke="var(--stroke-0, #A3A7AD)" strokeLinejoin="round" />
          <path d="M4.66667 9.33333H1.75V12.25" id="Vector_4" stroke="var(--stroke-0, #A3A7AD)" />
        </Wrapper>
      </div>
    </div>
  );
}
type Text1Props = {
  text: string;
  additionalClassNames?: string;
};

function Text1({ text, additionalClassNames = "" }: Text1Props) {
  return (
    <div className={clsx("bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative", additionalClassNames)}>
      <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[12px] text-nowrap text-white">{text}</p>
    </div>
  );
}
type TextProps = {
  text: string;
};

function Text({ text }: TextProps) {
  return (
    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative w-full">
      <p className="font-['Akkurat_LL_TT:Bold',sans-serif] leading-[27px] not-italic relative shrink-0 text-[16px] text-nowrap text-white">{text}</p>
    </div>
  );
}

function Frame() {
  return <div className="basis-0 grow min-h-px min-w-px self-stretch shrink-0" />;
}

export default function Container() {
  return (
    <div className="bg-black relative size-full" data-name="Container">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[140px] items-start pl-[24px] pr-[25px] py-[24px] relative size-full">
          <div className="relative shrink-0 w-full" data-name="Controls">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
              <Wrapper1>
                <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Heading 3">
                  <p className="font-['Akkurat_LL_TT:Bold',sans-serif] leading-[27px] not-italic relative shrink-0 text-[16px] text-nowrap text-white">Input Modes</p>
                </div>
                <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Input Modes">
                  <div className="basis-0 bg-[#1b1a18] grow min-h-px min-w-px relative shrink-0" data-name="Button">
                    <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none" />
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-0 py-[12px] relative w-full">
                      <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[12px] text-center text-nowrap text-white">Gradient</p>
                    </div>
                  </div>
                  <div className="basis-0 bg-white grow min-h-px min-w-px relative shrink-0" data-name="Button">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-0 py-[12px] relative w-full">
                      <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[12px] text-black text-center text-nowrap">Image</p>
                    </div>
                  </div>
                </div>
              </Wrapper1>
              <Wrapper1>
                <div className="relative shrink-0 w-full" data-name="Heading 3">
                  <Text text="Gradient Settings" />
                </div>
                <Container1>
                  <Layer1Rows>
                    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                      <Slider>
                        <Wrapper4>
                          <div className="content-stretch flex font-['Akkurat_LL_TT:Regular',sans-serif] items-start justify-between leading-[18px] not-italic relative shrink-0 text-[12px] text-nowrap text-white w-full" data-name="Container">
                            <p className="relative shrink-0">Layer 1 Rows</p>
                            <p className="relative shrink-0 text-right">10</p>
                          </div>
                        </Wrapper4>
                        <div className="bg-white h-[2px] shrink-0 w-full" data-name="Range Slider" />
                      </Slider>
                      <div className="bg-[#3d3d3d] relative shrink-0 size-[28px]" data-name="Button">
                        <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none" />
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
                          <Wrapper>
                            <path d={svgPaths.p3fb08a80} id="Vector" stroke="var(--stroke-0, white)" strokeLinejoin="round" />
                            <path d="M12.25 1.75V4.66667H9.33333" id="Vector_2" stroke="var(--stroke-0, white)" />
                            <path d={svgPaths.p32253d00} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinejoin="round" />
                            <path d="M4.66667 9.33333H1.75V12.25" id="Vector_4" stroke="var(--stroke-0, white)" />
                          </Wrapper>
                        </div>
                      </div>
                    </div>
                  </Layer1Rows>
                  <Layer1Rows>
                    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                      <Slider>
                        <Wrapper4>
                          <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
                            <div className="relative shrink-0" data-name="Label">
                              <Text1 text="Layer 2 Rows" additionalClassNames="justify-center" />
                            </div>
                            <Wrapper3>
                              <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[12px] text-right text-white w-full">0</p>
                            </Wrapper3>
                          </div>
                        </Wrapper4>
                        <div className="bg-white h-[2px] shrink-0 w-full" data-name="Range Slider" />
                      </Slider>
                      <Button />
                    </div>
                  </Layer1Rows>
                  <Layer1Rows>
                    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                      <Slider>
                        <Wrapper4>
                          <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
                            <LabelText text="Layer 3 Rows" />
                            <TextText text="0" />
                          </div>
                        </Wrapper4>
                        <div className="bg-[#a3a7ad] h-[2px] shrink-0 w-full" data-name="Range Slider" />
                      </Slider>
                      <Button />
                    </div>
                  </Layer1Rows>
                  <Layer1Rows>
                    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                      <Slider>
                        <Wrapper4>
                          <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
                            <LabelText text="Layer 4 Rows" />
                            <TextText text="0" />
                          </div>
                        </Wrapper4>
                        <div className="bg-[#a3a7ad] h-[2px] shrink-0 w-full" data-name="Range Slider" />
                      </Slider>
                      <Button />
                    </div>
                  </Layer1Rows>
                  <Layer1Rows>
                    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
                      <Slider>
                        <Wrapper4>
                          <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
                            <LabelText text="Layer 5 Rows" />
                            <TextText text="0" />
                          </div>
                        </Wrapper4>
                        <div className="bg-[#a3a7ad] h-[2px] shrink-0 w-full" data-name="Range Slider" />
                      </Slider>
                      <Button />
                    </div>
                  </Layer1Rows>
                </Container1>
                <Container1>
                  <div className="relative shrink-0 w-full" data-name="Label">
                    <Text1 text="Aspect Ratio" additionalClassNames="w-full" />
                  </div>
                  <div className="bg-[#1b1a18] h-[33px] relative shrink-0 w-full" data-name="Dropdown">
                    <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none" />
                    <div className="size-full">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px pl-[-24px] pr-[336px] pt-[-385px] relative size-full">
                        <OptionText text="1:1 (Square)" />
                        <OptionText text="4:3" />
                        <OptionText text="3:2" />
                        <OptionText text="16:9" />
                        <OptionText text="2:3 (Portrait)" />
                        <OptionText text="3:4 (Portrait)" />
                        <OptionText text="9:16 (Portrait)" />
                      </div>
                    </div>
                  </div>
                </Container1>
              </Wrapper1>
              <Wrapper1>
                <div className="relative shrink-0 w-full" data-name="Heading 3">
                  <Text text="Halftone Settings" />
                </div>
                <div className="relative shrink-0 w-full" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative w-full">
                    <Wrapper2>
                      <SliderLabelAndValue text="Unit Size" text1="10" />
                      <div className="bg-white h-[2px] shrink-0 w-full" data-name="Range Slider" />
                    </Wrapper2>
                    <Wrapper2>
                      <SliderLabelAndValue text="Grid Density" text1="4" />
                      <div className="bg-white h-[2px] shrink-0 w-full" data-name="Range Slider" />
                    </Wrapper2>
                    <Wrapper2>
                      <SliderLabelAndValue text="Weight Max" text1="51" />
                      <div className="bg-white h-[2px] shrink-0 w-full" data-name="Range Slider" />
                    </Wrapper2>
                    <Wrapper2>
                      <SliderLabelAndValue text="Weight Min" text1="2" />
                      <div className="bg-white h-[2px] shrink-0 w-full" data-name="Range Slider" />
                    </Wrapper2>
                    <Wrapper2>
                      <SliderLabelAndValue text="Contrast" text1="100" />
                      <div className="bg-white h-[2px] shrink-0 w-full" data-name="Range Slider" />
                    </Wrapper2>
                    <Wrapper2>
                      <SliderLabelAndValue text="Noise Scale" text1="27" />
                      <div className="bg-white h-[2px] shrink-0 w-full" data-name="Range Slider" />
                    </Wrapper2>
                    <Wrapper2>
                      <SliderLabelAndValue text="Min Width" text1="40" />
                      <div className="bg-white h-[2px] shrink-0 w-full" data-name="Range Slider" />
                    </Wrapper2>
                  </div>
                </div>
                <Wrapper5>
                  <Label>
                    <div className="shrink-0 size-[13px]" data-name="Checkbox" />
                    <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[12px] text-nowrap text-white">High Contrast</p>
                  </Label>
                  <Label>
                    <div className="shrink-0 size-[13px]" data-name="Checkbox" />
                    <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[12px] text-nowrap text-white">Invert</p>
                  </Label>
                </Wrapper5>
                <div className="bg-[#1b1a18] relative shrink-0 w-full" data-name="Button">
                  <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none" />
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-px py-[13px] relative w-full">
                    <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-center text-nowrap text-white">Reset to Defaults</p>
                  </div>
                </div>
              </Wrapper1>
              <Wrapper1>
                <div className="relative shrink-0 w-full" data-name="Heading 3">
                  <Text text="Color" />
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative w-full">
                    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow h-[60.5px] items-start min-h-px min-w-px relative shrink-0" data-name="Container">
                      <LabelText1 text="Halftone Color" />
                      <Dropdown additionalClassNames="pl-[-24px] pr-[176px]" />
                    </div>
                    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow h-[60.5px] items-start min-h-px min-w-px relative shrink-0" data-name="Container">
                      <LabelText1 text="Background Color" />
                      <Dropdown additionalClassNames="pl-[-184px] pr-[336px]" />
                    </div>
                  </div>
                </div>
              </Wrapper1>
              <div className="bg-[#1b1a18] content-stretch flex h-[46.5px] items-center justify-center p-px relative shrink-0 w-full" data-name="Export Button">
                <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none" />
                <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-center text-nowrap text-white">Export SVG</p>
              </div>
            </div>
          </div>
          <Wrapper5>
            <div className="aspect-[108/107] basis-0 grow min-h-px min-w-px overflow-clip relative shrink-0" data-name="Logo Box Form">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 71.75 71.0856">
                <path d="M71.75 0H0V71.0856H71.75V0Z" fill="var(--fill-0, white)" id="box" />
              </svg>
              <div className="absolute contents inset-[37.28%_17.76%_38.53%_19.05%]" data-name="letterforms">
                <div className="absolute inset-[37.73%_65.38%_38.99%_19.05%]" data-name="F">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.1753 16.5476">
                    <path d={svgPaths.pe927f00} fill="var(--fill-0, #1B1A18)" id="F" />
                  </svg>
                </div>
                <div className="absolute inset-[40%_41.14%_40%_39.81%]" data-name="+">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6667 14.2171">
                    <path d={svgPaths.p388f9800} fill="var(--fill-0, #1B1A18)" id="+" />
                  </svg>
                </div>
                <div className="absolute inset-[37.28%_17.76%_38.53%_63.78%]" data-name="S">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.241 17.1933">
                    <path d={svgPaths.p333e2800} fill="var(--fill-0, #1B1A18)" id="S" />
                  </svg>
                </div>
              </div>
            </div>
            <Frame />
            <div className="basis-0 content-stretch flex flex-col font-['Akkurat_LL_TT:Regular',sans-serif] grow items-start justify-between leading-[0] min-h-px min-w-px not-italic relative self-stretch shrink-0 text-[#a3a7ad] text-[12px] text-nowrap">
              <div className="flex flex-col justify-center relative shrink-0">
                <p className="leading-[17px] text-nowrap">Plus Halftone Generator</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0">
                <p className="leading-[17px] text-nowrap">© 2026 Forms+Surfaces</p>
              </div>
            </div>
            <Frame />
          </Wrapper5>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[0px_1px_0px_0px] border-solid border-white inset-0 pointer-events-none" />
    </div>
  );
}