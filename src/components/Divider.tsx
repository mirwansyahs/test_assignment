export default function Divider({ className = '' }) {
  return (
    <div className={`px-[15px] py-[10px] ${className}`}>
        <div className="h-[0.7px] bg-[#CDCDCD]" />
    </div>
  );
}