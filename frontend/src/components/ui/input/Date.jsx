export default function Date({ value, onChange, required }) {
  return (
    <input 
      type="date"
      value={value}
      onChange={onChange}
      required={required}
    />
  )
}