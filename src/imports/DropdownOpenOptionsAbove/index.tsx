function DropdownOption() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Dropdown Option">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Option name</p>
        </div>
      </div>
    </div>
  );
}

function DropdownOption1() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Dropdown Option">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Option name</p>
        </div>
      </div>
    </div>
  );
}

function DropdownOption2() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Dropdown Option">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Option name</p>
        </div>
      </div>
    </div>
  );
}

function DropdownOption3() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Dropdown Option">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Option name</p>
        </div>
      </div>
    </div>
  );
}

function DropdownOption4() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Dropdown Option">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Option name</p>
        </div>
      </div>
    </div>
  );
}

function DropdownOption5() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Dropdown Option">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Option name</p>
        </div>
      </div>
    </div>
  );
}

function DropdownOption6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Dropdown Option">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[8px] relative size-full">
          <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Option name</p>
        </div>
      </div>
    </div>
  );
}

function Options() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-1px] relative shrink-0 w-full" data-name="Options">
      <DropdownOption />
      <DropdownOption1 />
      <DropdownOption2 />
      <DropdownOption3 />
      <DropdownOption4 />
      <DropdownOption5 />
      <DropdownOption6 />
    </div>
  );
}

function DropdownTitle() {
  return (
    <div className="content-stretch flex items-center justify-between p-[8px] relative shrink-0 w-[324px]" data-name="Dropdown Title">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none" />
      <p className="[word-break:break-word] font-['Akkurat_LL_TT:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Option Name</p>
      <div className="content-stretch flex items-center justify-center overflow-clip px-[2px] py-[7px] relative shrink-0 size-[14px]" data-name="icon">
        <div className="h-px relative shrink-0 w-[10.5px]" data-name="Vector 107 (Stroke)">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 1">
            <path d="M10.5 0V1H0V0H10.5Z" fill="var(--fill-0, white)" id="Vector 107 (Stroke)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function DropdownOpenOptionsAbove() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Dropdown Open — Options above">
      <Options />
      <DropdownTitle />
    </div>
  );
}