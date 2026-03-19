const TextareaInput = ({ label, name, value, onChange, required = false }) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="bold font-semibold">
        {label}
      </label>
      <textarea
        name={name}
        type="text"
        className="w-full p-2 rounded-lg border"
        value={value}
        onChange={onChange}
        required={required}
      ></textarea>
    </div>
  );
};

export default TextareaInput;
