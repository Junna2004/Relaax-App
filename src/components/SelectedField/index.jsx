import "./index.css";

function SelectField(props) {
  return (
    <div className="select-container">

      <label className="select-label">
        {props.label}
      </label>

      <select
        className="select-field"
        value={props.value}
        onChange={props.onChange}
      >
        <option value="">
          {props.placeholder}
        </option>

        {props.options.map((item, index) => {
          return (
            <option key={index} value={item}>
              {item}
            </option>
          );
        })}
      </select>

    </div>
  );
}

export default SelectField;