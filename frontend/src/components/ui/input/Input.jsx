import Dropdown from "./Dropdown";
import Radio from "./Radio";
import Salary from "./Salary";
import Description from "./Description";
import Date from "./Date";

export default function Input({
  label,
  type,
  value,
  name,
  minValue,
  maxValue,
  placeholder,
  remoteOption,
  remoteChecked,
  visibleSalary,
  visibleSalaryChecked,
  helper,
  choices = [],
  required,
  error,

  onChange,
  onChangeMinValue,
  onChangeMaxValue,
  onChangeRemote,
  onChangeVisibleSalary,
}) {
  return (
    <div className="inp-group">
      <label htmlFor="">
        {label} {required && <span>* {error && error}</span>}
      </label>

      {(type === "text" || type === "number") && (
        <input
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={(e) => {
            if (type === "number") {
              const value = e.target.value.replace(/\D/g, "");

              onChange({
                target: {
                  value: value === "" ? "" : Number(value),
                },
              });

              return;
            }

            onChange(e);
          }}
          required={required}
        />
      )}

      {type === "dropdown" && (
        <Dropdown
          value={value}
          name={name}
          placeholder={placeholder}
          onChange={onChange}
          options={choices}
          required={required}
        />
      )}

      {type === "radio" && (
        <Radio
          value={value}
          options={choices}
          onChange={onChange}
          required={required}
          name={name}
        />
      )}

      {type === "date" && (
        <Date value={value} onChange={onChange} required={required} />
      )}

      {type === "description" && (
        <Description value={value} onChange={onChange} required={required} />
      )}

      {type === "salary" && (
        <Salary
          minValue={minValue}
          maxValue={maxValue}
          onChangeMinValue={onChangeMinValue}
          onChangeMaxValue={onChangeMaxValue}
          required={required}
        />
      )}

      {remoteOption && (
        <div className="remote-option">
          <input
            type="checkbox"
            checked={remoteChecked}
            onChange={onChangeRemote}
          />
          <label htmlFor="">Bisa remote</label>
        </div>
      )}

      <small>{helper}</small>

      {visibleSalary && (
        <>
          <div className="visible-salary">
            <label className="switch-wrapper">
              <input
                id="toggle"
                type="checkbox"
                checked={visibleSalaryChecked}
                onChange={onChangeVisibleSalary}
              />
              <span className="slider"></span>
            </label>

            <label htmlFor="toggle">Tampilkan gaji</label>
          </div>

          <small>
            Gaji akan ditampilkan di lowongan pekerjaan dan dapat dilihat oleh
            kandidat.
          </small>
        </>
      )}
    </div>
  );
}
