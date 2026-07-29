export default function Radio({ value, options, onChange, required, name }) {
  return (
    <div className="radio">
      {options.map((option) => (
        <div className="wrapper" key={option.value}>
          <input
            type="radio"
            name={name}
            id={option.value}
            value={option.value}
            checked={value === option.value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
          />

          <label htmlFor={option.value}>{option.label}</label>
        </div>
      ))}
    </div>
  );
}