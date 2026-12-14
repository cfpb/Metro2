import './Toggle.scss'

interface ToggleProperties {
  id: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  disabled: boolean
}

export function Toggle({
  id,
  label,
  checked,
  onChange,
  disabled = false
}: ToggleProperties) {
  const changeHandler = (
    event: React.ChangeEvent<HTMLInputElement, HTMLInputElement>
  ) => {
    onChange(event.target.checked)
  }

  return (
    <label className='toggle-wrapper' htmlFor={id}>
      {label && <span className='toggle-label h4'>{label}</span>}
      <span className='toggle-input-container'>
        <input
          id={id}
          type='checkbox'
          role='switch'
          aria-checked={checked}
          checked={checked}
          onChange={changeHandler}
          disabled={disabled}
          className='toggle-checkbox'
        />
        <span className='toggle-slider' />
      </span>
    </label>
  )
}
