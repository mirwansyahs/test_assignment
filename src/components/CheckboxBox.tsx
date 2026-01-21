export function CheckboxBox({ checked = false }) {
  return (
    <div
      className={`
        w-[23px] h-[23px]
        box-border
        mx-[6px]
        mt-[6.5px]
        mb-[5.5px]
        rounded-[6px]
        border
        flex items-center justify-center
        transition-all duration-150
        ${ checked ? 'bg-[--website-color-blue] border-[--website-color-blue]' : 'bg-white border-[#CDCDCD]'}
        ${ checked ? 'group-hover:bg-[--website-color-blue-press] group-hover:border-[--website-color-blue-press]' : 'group-hover:border-[#BDBDBD]'}
        group-active:shadow-[0_0_0_3px_rgba(37,99,235,0.15)]
      `}
    >
      {checked ? (
        <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
          <path
            d="M1 5L4.5 8.5L11 1.5"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg
          width="12"
          height="10"
          viewBox="0 0 12 10"
          fill="none"
          className="
            opacity-0
            group-hover:opacity-100
            group-hover:text-[#E3E3E3]
            group-active:text-[#878787]
          "
        >
          <path
            d="M1 5L4.5 8.5L11 1.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
