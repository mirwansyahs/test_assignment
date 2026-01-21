import { CheckboxBox } from './CheckboxBox';

export function CheckboxRow({ label = '', checked = false, onToggle= () => {} }) {
  return (
    <div
      className="
        flex items-center h-[40px]
        justify-between
        pl-[22px] py-[12px] pr-[15px]
        hover:cursor-pointer
        group
      "
      onClick={onToggle}
    >
      <span className="font-primary text-body text-[--font-primary]">
        {label}
      </span>

      <CheckboxBox checked={checked} />
    </div>
  );
}
