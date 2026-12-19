type Props = {
  label: string;
  selected: boolean;
  active: boolean;
  onSelect: () => void;
  onHover: () => void;
};

export default function SelectItem({ label, selected, active, onSelect, onHover }: Props) {
  return (
    <li
      role="option"
      aria-selected={selected}
      onMouseEnter={onHover}
      onClick={onSelect}
      className={`cursor-pointer px-3.5 py-2 text-[15px] ${active ? "bg-indigo-50" : ""} ${
        selected ? "font-medium text-indigo-700" : "text-zinc-800"
      }`}
    >
      {label}
    </li>
  );
}
