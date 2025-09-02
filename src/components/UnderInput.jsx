import React from 'react';

export default function UnderInput({ label, name, type='text', value, onChange, onBlur, placeholder, error, autoComplete }){
  return (
    <div className="input-underline">
      <label htmlFor={name}>{label}</label>
      <div className="input-row">
        <input id={name} name={name} type={type} value={value} onChange={onChange} onBlur={onBlur} placeholder={placeholder} autoComplete={autoComplete} />
        {type === 'password' ? <div className="eye" title="show/hide">👁</div> : null}
      </div>
      {error ? <div className="error">{error}</div> : null}
    </div>
  );
}
