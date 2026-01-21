export function Button({ className = '' }) {
  return (
    <button 
        className={`
            w-full h-[42px]
            bg-[--website-color-orange]
            rounded-[4px]
            border 
            font-primary text-body text-[--font-primary]
            hover:bg-[--website-color-orange-hover] hover:border-[--website-color-orange-hover]
            active:bg-[--website-color-orange] active:border-[--website-color-orange] active:shadow-none active:cursor-default
            focus:outline-none
            focus:ring-0
            ${className}`}
        >
        Done
    </button>
  )
};