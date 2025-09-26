import React from 'react'

export default function ColorPicker({ colors, selected, onSelect }) {
  return (
    <div className="flex gap-2 justify-center">
      {colors.map(color => (
        <div
          key={color}
          onClick={() => onSelect(color)}
          className={`w-8 h-8 rounded cursor-pointer border-2 ${selected === color ? 'border-white' : 'border-gray-600'}`}
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  )
}
