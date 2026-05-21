import "./index.css";

function InputField(props) {
  return (
    <div className="input-field-container">

      <label className="input-label">
        {props.label}
      </label>

      <input
        type="text"
        placeholder={props.placeholder}
        value={props.value}
        onChange={props.onChange}
        className="input-field"
      />

    </div>
  );
}

export default InputField;