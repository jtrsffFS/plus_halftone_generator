import svgPaths from "./svg-dm36xmerty";
import clsx from "clsx";
type DropdownProps = {
  additionalClassNames?: string;
};

function Dropdown({ children, additionalClassNames = "" }: React.PropsWithChildren<DropdownProps>) {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className={clsx("bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px pl-[-24px] pr-[336px] relative size-full", additionalClassNames)}>
          <OptionText text="White 00" />
          <OptionText text="Alabaster 10" />
          <OptionText text="Alabaster 20" />
          <OptionText text="Alabaster 30" />
          <OptionText text="Aluminum 40" />
          <OptionText text="Aluminum 50" />
          <OptionText text="Aluminum 60" />
          <OptionText text="Steel 70" />
          <OptionText text="Steel 80" />
          <OptionText text="Steel 90" />
          <OptionText text="Black 100" />
        </div>
      </div>
    </div>
  );
}

function Container1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-[312px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-end relative w-full">{children}</div>
    </div>
  );
}
type Wrapper1Props = {
  additionalClassNames?: string;
};

function Wrapper1({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return (
    <div className={clsx("basis-0 grow min-h-px min-w-px relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">{children}</div>
    </div>
  );
}

function Slider({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="h-[28px] relative shrink-0 w-[312px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">{children}</div>
    </div>
  );
}
type ContainerProps = {
  additionalClassNames?: string;
};

function Container({ children, additionalClassNames = "" }: React.PropsWithChildren<ContainerProps>) {
  return (
    <div className={clsx("basis-0 grow min-h-px min-w-px relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">{children}</div>
    </div>
  );
}
type Button1Props = {
  additionalClassNames?: string;
};

function Button1({ children, additionalClassNames = "" }: React.PropsWithChildren<Button1Props>) {
  return (
    <div className={clsx("basis-0 grow h-[36px] min-h-px min-w-px relative shrink-0", additionalClassNames)}>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">{children}</div>
    </div>
  );
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="h-[18px] relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">{children}</div>
    </div>
  );
}
type Vector1Props = {
  additionalClassNames?: string;
};

function Vector1({ children, additionalClassNames = "" }: React.PropsWithChildren<Vector1Props>) {
  return (
    <div className={clsx("absolute", additionalClassNames)}>
      <div className="absolute inset-[-20%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.08333 4.08333">
          {children}
        </svg>
      </div>
    </div>
  );
}
type VectorProps = {
  additionalClassNames?: string;
};

function Vector({ children, additionalClassNames = "" }: React.PropsWithChildren<VectorProps>) {
  return (
    <div className={clsx("absolute left-[12.5%] right-[12.5%]", additionalClassNames)}>
      <div className="absolute inset-[-11.11%_-5.56%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 6.41667">
          {children}
        </svg>
      </div>
    </div>
  );
}
type ParagraphTextProps = {
  text: string;
  additionalClassNames?: string;
};

function ParagraphText({ text, additionalClassNames = "" }: ParagraphTextProps) {
  return (
    <div className={clsx("absolute content-stretch flex h-[14.5px] items-start top-[16px]", additionalClassNames)}>
      <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-center text-nowrap">{text}</p>
    </div>
  );
}
type OptionTextProps = {
  text: string;
};

function OptionText({ text }: OptionTextProps) {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-0 not-italic text-[#0a0a0a] text-[12px] top-0 w-0">{text}</p>
    </div>
  );
}
type TextProps = {
  text: string;
  additionalClassNames?: string;
};

function Text({ text, additionalClassNames = "" }: TextProps) {
  return (
    <Wrapper additionalClassNames={additionalClassNames}>
      <p className="absolute font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] left-0 not-italic text-[#aaa] text-[12px] text-nowrap top-[0.5px]">{text}</p>
    </Wrapper>
  );
}
type ButtonProps = {
  additionalClassNames?: string;
};

function Button({ additionalClassNames = "" }: ButtonProps) {
  return (
    <div className={clsx("bg-white relative shrink-0 size-[32px]", additionalClassNames)}>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px pt-[9px] px-[9px] relative size-full">
        <div className="h-[14px] overflow-clip relative shrink-0 w-full">
          <Vector additionalClassNames="bottom-1/2 top-[12.5%]">
            <path d={svgPaths.p347a280} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </Vector>
          <Vector1 additionalClassNames="inset-[12.5%_12.5%_66.67%_66.67%]">
            <path d="M3.5 0.583333V3.5H0.583333" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </Vector1>
          <Vector additionalClassNames="bottom-[12.5%] top-1/2">
            <path d={svgPaths.p2ff765c0} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </Vector>
          <Vector1 additionalClassNames="inset-[66.67%_66.67%_12.5%_12.5%]">
            <path d="M3.5 0.583333H0.583333V3.5" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          </Vector1>
        </div>
      </div>
    </div>
  );
}
type TextTextProps = {
  text: string;
  additionalClassNames?: string;
};

function TextText({ text, additionalClassNames = "" }: TextTextProps) {
  return (
    <Wrapper additionalClassNames={additionalClassNames}>
      <p className="absolute font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] left-0 not-italic text-[12px] text-black text-nowrap top-[0.5px]">{text}</p>
    </Wrapper>
  );
}
type LabelTextProps = {
  text: string;
  additionalClassNames?: string;
};

function LabelText({ text, additionalClassNames = "" }: LabelTextProps) {
  return (
    <Wrapper additionalClassNames={additionalClassNames}>
      <p className="absolute font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] left-0 not-italic text-[#666] text-[12px] text-nowrap top-[0.5px]">{text}</p>
    </Wrapper>
  );
}
type HeadingTextProps = {
  text: string;
};

function HeadingText({ text }: HeadingTextProps) {
  return (
    <div className="h-[27px] relative shrink-0 w-[312px]">
      <p className="absolute font-['Akkurat_LL_TT:Bold',sans-serif] leading-[27px] left-0 not-italic text-[#0a0a0a] text-[16px] text-nowrap top-[0.5px]">{text}</p>
    </div>
  );
}

export default function ControlPanel() {
  return (
    <div className="bg-[#f8f8f8] relative size-full" data-name="Control Panel">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start pb-0 pl-[24px] pr-0 pt-[24px] relative size-full">
          <div className="h-[36px] relative shrink-0 w-[312px]" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start relative size-full">
              <Button1 additionalClassNames="bg-black">
                <p className="absolute font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] left-[76.55px] not-italic text-[12px] text-center text-nowrap text-white top-[10px] translate-x-[-50%]">Gradient</p>
              </Button1>
              <Button1 additionalClassNames="bg-white">
                <p className="absolute font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] left-[76.84px] not-italic text-[12px] text-black text-center text-nowrap top-[10px] translate-x-[-50%]">Image</p>
              </Button1>
            </div>
          </div>
          <div className="relative shrink-0" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[36px] items-start relative">
              <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0">
                <HeadingText text="Gradient Settings" />
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[312px]" data-name="Container">
                  <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
                    <Container1>
                      <Wrapper1 additionalClassNames="h-[28px]">
                        <Container additionalClassNames="w-[272px]">
                          <LabelText text="Layer 1 Rows" additionalClassNames="w-[74.633px]" />
                          <TextText text="10" additionalClassNames="w-[13.078px]" />
                        </Container>
                        <div className="bg-[#d3d3d3] h-[2px] rounded-[10px] shrink-0 w-[272px]" data-name="Range Slider" />
                      </Wrapper1>
                      <Button />
                    </Container1>
                    <Container1>
                      <Wrapper1 additionalClassNames="h-[28px]">
                        <Container additionalClassNames="w-[272px]">
                          <LabelText text="Layer 2 Rows" additionalClassNames="w-[76.32px]" />
                          <TextText text="0" additionalClassNames="w-[7.5px]" />
                        </Container>
                        <div className="bg-[#d3d3d3] h-[2px] rounded-[10px] shrink-0 w-[272px]" data-name="Range Slider" />
                      </Wrapper1>
                      <Button additionalClassNames="opacity-50" />
                    </Container1>
                    <Container1>
                      <Wrapper1 additionalClassNames="h-[28px]">
                        <Container additionalClassNames="w-[272px]">
                          <Text text="Layer 3 Rows" additionalClassNames="w-[76.688px]" />
                          <Text text="0" additionalClassNames="w-[7.5px]" />
                        </Container>
                        <div className="bg-[#d3d3d3] h-[2px] opacity-50 rounded-[10px] shrink-0 w-[272px]" data-name="Range Slider" />
                      </Wrapper1>
                      <Button additionalClassNames="opacity-50" />
                    </Container1>
                    <Container1>
                      <Wrapper1 additionalClassNames="h-[28px]">
                        <Container additionalClassNames="w-[272px]">
                          <Text text="Layer 4 Rows" additionalClassNames="w-[76.813px]" />
                          <Text text="0" additionalClassNames="w-[7.5px]" />
                        </Container>
                        <div className="bg-[#d3d3d3] h-[2px] opacity-50 rounded-[10px] shrink-0 w-[272px]" data-name="Range Slider" />
                      </Wrapper1>
                      <Button additionalClassNames="opacity-50" />
                    </Container1>
                    <Container1>
                      <Wrapper1 additionalClassNames="h-[28px]">
                        <Container additionalClassNames="w-[272px]">
                          <Text text="Layer 5 Rows" additionalClassNames="w-[76.406px]" />
                          <Text text="0" additionalClassNames="w-[7.5px]" />
                        </Container>
                        <div className="bg-[#d3d3d3] h-[2px] opacity-50 rounded-[10px] shrink-0 w-[272px]" data-name="Range Slider" />
                      </Wrapper1>
                      <Button additionalClassNames="opacity-50" />
                    </Container1>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[8px] h-[60px] items-start relative shrink-0 w-[312px]" data-name="Container">
                  <LabelText text="Aspect Ratio" additionalClassNames="w-[312px]" />
                  <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[312px]" data-name="Dropdown">
                    <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none" />
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px pl-[-24px] pr-[336px] pt-[-893px] relative size-full">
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
              </div>
              <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0">
                <HeadingText text="Halftone Settings" />
                <div className="content-stretch flex flex-col gap-[16px] h-[292px] items-start relative shrink-0 w-[312px]" data-name="Container">
                  <Slider>
                    <Container additionalClassNames="w-[312px]">
                      <LabelText text="Unit Size" additionalClassNames="w-[50.836px]" />
                      <TextText text="10" additionalClassNames="w-[13.078px]" />
                    </Container>
                    <div className="bg-[#d3d3d3] h-[2px] rounded-[10px] shrink-0 w-[312px]" data-name="Range Slider" />
                  </Slider>
                  <Slider>
                    <Container additionalClassNames="w-[312px]">
                      <LabelText text="Grid Density" additionalClassNames="w-[70.828px]" />
                      <TextText text="4" additionalClassNames="w-[7.711px]" />
                    </Container>
                    <div className="bg-[#d3d3d3] h-[2px] rounded-[10px] shrink-0 w-[312px]" data-name="Range Slider" />
                  </Slider>
                  <Slider>
                    <Container additionalClassNames="w-[312px]">
                      <LabelText text="Weight Max" additionalClassNames="w-[67.617px]" />
                      <TextText text="51" additionalClassNames="w-[12.875px]" />
                    </Container>
                    <div className="bg-[#d3d3d3] h-[2px] rounded-[10px] shrink-0 w-[312px]" data-name="Range Slider" />
                  </Slider>
                  <Slider>
                    <Container additionalClassNames="w-[312px]">
                      <LabelText text="Weight Min" additionalClassNames="w-[64.328px]" />
                      <TextText text="2" additionalClassNames="w-[7.266px]" />
                    </Container>
                    <div className="bg-[#d3d3d3] h-[2px] rounded-[10px] shrink-0 w-[312px]" data-name="Range Slider" />
                  </Slider>
                  <Slider>
                    <Container additionalClassNames="w-[312px]">
                      <LabelText text="Contrast" additionalClassNames="w-[49.961px]" />
                      <TextText text="100" additionalClassNames="w-[20.578px]" />
                    </Container>
                    <div className="bg-[#d3d3d3] h-[2px] rounded-[10px] shrink-0 w-[312px]" data-name="Range Slider" />
                  </Slider>
                  <Slider>
                    <Container additionalClassNames="w-[312px]">
                      <LabelText text="Noise Scale" additionalClassNames="w-[67.242px]" />
                      <TextText text="27" additionalClassNames="w-[14.117px]" />
                    </Container>
                    <div className="bg-[#d3d3d3] h-[2px] rounded-[10px] shrink-0 w-[312px]" data-name="Range Slider" />
                  </Slider>
                  <Wrapper1 additionalClassNames="w-[312px]">
                    <Container additionalClassNames="w-[312px]">
                      <LabelText text="Min Width" additionalClassNames="w-[58.156px]" />
                      <TextText text="40" additionalClassNames="w-[15.211px]" />
                    </Container>
                    <div className="bg-[#d3d3d3] h-[2px] rounded-[10px] shrink-0 w-[312px]" data-name="Range Slider" />
                  </Wrapper1>
                </div>
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[312px]" data-name="Container">
                  <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Label">
                    <div className="flex flex-row items-center size-full">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center px-[19px] py-px relative w-full">
                        <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-nowrap">High Contrast Mode</p>
                        <div className="absolute left-0 size-[13px] top-[2.5px]" data-name="Checkbox" />
                      </div>
                    </div>
                  </div>
                  <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Label">
                    <div className="flex flex-row items-center size-full">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center px-[21px] py-px relative w-full">
                        <p className="font-['Akkurat_LL_TT:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-nowrap">Invert Mode</p>
                        <div className="absolute left-0 size-[13px] top-[2.5px]" data-name="Checkbox" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-[46.5px] relative shrink-0 w-[312px]" data-name="Button">
                  <div className="absolute h-[46.5px] left-0 overflow-clip top-0 w-[312px]" data-name="Container">
                    <ParagraphText text="Reset to Defaults" additionalClassNames="left-[107.36px] w-[97.281px]" />
                  </div>
                  <div className="absolute border border-[#d3d3d3] border-solid h-[46.5px] left-0 top-0 w-[312px]" data-name="Container" />
                </div>
              </div>
              <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[312px]" data-name="Color Dropdowns">
                <div className="basis-0 content-stretch flex flex-col gap-[8px] grow h-[60px] items-start min-h-px min-w-px relative shrink-0" data-name="Container">
                  <LabelText text="Halftone Color" additionalClassNames="w-full" />
                  <Dropdown additionalClassNames="pt-[-961px]" />
                </div>
                <div className="basis-0 content-stretch flex flex-col gap-[8px] grow h-[60px] items-start min-h-px min-w-px relative shrink-0" data-name="Container">
                  <LabelText text="Background Color" additionalClassNames="w-full" />
                  <Dropdown additionalClassNames="pt-[-1029px]" />
                </div>
              </div>
              <div className="h-[46.5px] relative shrink-0 w-[312px]" data-name="Button">
                <div className="absolute h-[46.5px] left-0 overflow-clip top-0 w-[312px]" data-name="Container">
                  <ParagraphText text="Export SVG" additionalClassNames="left-[123.49px] w-[65.016px]" />
                </div>
                <div className="absolute border border-[#d3d3d3] border-solid h-[46.5px] left-0 top-0 w-[312px]" data-name="Container" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}