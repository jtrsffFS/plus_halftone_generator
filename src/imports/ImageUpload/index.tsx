import svgPaths from "./svg-sqisuye8xe";

function Text() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Akkurat_LL_TT:Regular',sans-serif] gap-[20px] items-start leading-[20px] not-italic relative shrink-0 text-[14px] text-white w-full" data-name="Text">
      <p className="relative shrink-0 w-full">Upload an image</p>
      <p className="relative shrink-0 w-full">Click to browse or drag and drop</p>
    </div>
  );
}

export default function ImageUpload() {
  return (
    <div className="relative size-full" data-name="Image upload">
      <div className="content-stretch flex flex-col items-start justify-between p-[8px] relative size-full">
        <div className="content-stretch flex items-center p-[4px] relative shrink-0 size-[28px]" data-name="icon">
          <div className="relative shrink-0 size-[19.25px]">
            <div className="absolute inset-[-4.42%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.95 20.95">
                <path d={svgPaths.p12d45ff1} id="Vector 103" stroke="var(--stroke-0, white)" strokeWidth="1.7" />
              </svg>
            </div>
          </div>
        </div>
        <Text />
      </div>
      <div aria-hidden className="absolute border border-dashed border-white inset-0 pointer-events-none" />
    </div>
  );
}