import React from 'react'

export default function CubeGrid({ cubeState, onPaint }) {
  const faces = ['U', 'R', 'F', 'D', 'L', 'B']

  return (
    <div className="grid grid-cols-3 gap-1">
      {faces.map(face =>
        <div key={face} className="mb-2">
          <h3 className="text-sm text-center">{face}</h3>
          <div className="grid grid-cols-3 gap-0.5">
            {cubeState[face].map((color, idx) => (
              <div
                key={idx}
                onClick={() => onPaint(face, idx)}
                className="w-8 h-8 border border-gray-700 cursor-pointer"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
