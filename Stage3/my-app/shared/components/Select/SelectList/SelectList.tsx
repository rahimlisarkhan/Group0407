import type { ReactNode } from "react";

type Props = {
  id: string;
  children: ReactNode;
};

export default function SelectList({ id, children }: Props) {
  return (
    <ul
      id={id}
      role="listbox"
      className="absolute top-full z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-zinc-200 bg-white py-1 shadow-lg"
    >
      {children}
    </ul>
  );
}
