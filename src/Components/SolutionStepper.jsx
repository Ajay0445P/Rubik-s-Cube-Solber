import React, { useState } from 'react'

export default function SolutionStepper({ moves, snapshots, onStepIndex }) {
  const [current, setCurrent] = useState(0)

  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1)
      onStepIndex(current - 1)
    }
  }

  const next = () => {
    if (current < moves.length) {
      setCurrent(current + 1)
      onStepIndex(current)
    }
  }

  return (
    <div className="mt-2">
      <div className="flex gap-2 mb-2">
        <button onClick={prev} className="px-2 py-1 bg-gray-700 rounded">Prev</button>
        <button onClick={next} className="px-2 py-1 bg-gray-700 rounded">Next</button>
      </div>
      <div>Step {current} / {moves.length}</div>
      <div className="mt-1 text-sm text-gray-300">{moves.slice(0, current).join(' ')}</div>
    </div>
  )
}
