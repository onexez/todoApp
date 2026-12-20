const Field = (props) => {
  const {
    className = "",
    id,
    label,
    type = "text",
    onInput,
    value,
    ref,
    error,
  } = props;
  return (
    <div className={`field ${className}`}>
      <label className='field__label' htmlFor={id}>
        {label}
      </label>
      <input
        className={`field__input ${error ? "is-invalid" : ""}`}
        id={id}
        type={type}
        placeholder=' '
        value={value}
        autoComplete='off'
        onInput={onInput}
        ref={ref}
      />
      {error && (
        <span className='field__error' title={error}>
          {error}
        </span>
      )}
    </div>
  );
};

export default Field;
