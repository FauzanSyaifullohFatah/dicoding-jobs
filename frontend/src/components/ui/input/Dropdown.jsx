import Image from "next/image";
import { useState } from "react";

export default function Dropdown({
  options = [],
  value,
  placeholder,
  onChange,
  required,
}) {
  const [open, setOpen] = useState(false);

  const selected = options.find((item) => item.value === value);

  return (
    <div
      className="dropdown"
      style={{ position: "relative" }}
    >
      <select
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        style={{
          position: "absolute",
          opacity: 0,
          inset: 0,
          pointerEvents: "none",
        }}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
      >
        {selected ? selected.label : placeholder}

        <Image
          src="/icons/navigation/dropdown.svg"
          alt="Icon Dropdown"
          width={24}
          height={24}
        />
      </button>

      {open && (
        <ul className="dropdown-menu">
          {options.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}