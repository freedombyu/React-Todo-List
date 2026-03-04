import { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState('')

  function handleAdd() {
    onAdd(value)
    setValue('')
  }

  return (
    <div className="input-row">
      <input
        type="text"
        placeholder="Add Item!"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleAdd()}
      />
      <button className="btn-add" onClick={handleAdd}>+</button>
    </div>
  )
}