export default function Salary({
  minValue,
  maxValue,
  onChangeMinValue,
  onChangeMaxValue,
  required,
}) {
  const getDisplayValue = (value) => {
    if (!value) return "";
    return new Intl.NumberFormat("id-ID").format(value);
  };

  const handleChange = (e, setter) => {
    const rawValue = e.target.value.replace(/\D/g, "");

    const syntheticEvent = {
      ...e,
      target: {
        ...e.target,
        value: rawValue === "" ? null : parseInt(rawValue, 10),
      },
    };

    setter(syntheticEvent);
  };

  return (
    <>
      <div className="salary">
        <div className="wrapper">
          <label htmlFor="minimal-salary">Rp</label>
          <input
            id="minimal-salary"
            type="text"
            placeholder="Minimum"
            value={getDisplayValue(minValue)}
            onChange={(e) => handleChange(e, onChangeMinValue)}
            autoComplete="off"
            required={required}
          />
        </div>
        -
        <div className="wrapper">
          <label htmlFor="maximal-salary">Rp</label>
          <input
            id="maximal-salary"
            type="text"
            placeholder="Maksimum (opsional)"
            value={getDisplayValue(maxValue)}
            onChange={(e) => handleChange(e, onChangeMaxValue)}
            autoComplete="off"
          />
        </div>
      </div>
    </>
  );
}
