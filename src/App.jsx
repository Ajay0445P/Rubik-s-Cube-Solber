import { useState, useEffect } from 'react'
import './App.css'
import CubeGrid from './components/CubeGrid'
import ColorPicker from './components/ColorPicker'
import SolutionStepper from './components/SolutionStepper'
import cubejs from 'cubejs'
import {
  validateCubeState,
  faceletStringFromCubeState,
  faceletStringToColorState,
  buildSnapshots
} from './utils/solver.js'

function App() {
  const COLORS = { U: 'white', R: 'red', F: 'green', D: 'yellow', L: 'orange', B: 'blue' }
  const solved = {
    U: Array(9).fill(COLORS.U),
    L: Array(9).fill(COLORS.L),
    F: Array(9).fill(COLORS.F),
    R: Array(9).fill(COLORS.R),
    B: Array(9).fill(COLORS.B),
    D: Array(9).fill(COLORS.D)
  }

  const [cubeState, setCubeState] = useState(solved)
  const [selectedColor, setSelectedColor] = useState(COLORS.U)
  const [isSolverReady, setIsSolverReady] = useState(false)
  const [loadingMsg, setLoadingMsg] = useState('Initializing solver...')
  const [moves, setMoves] = useState([])
  const [snapshots, setSnapshots] = useState([])

  useEffect(() => {
    setTimeout(() => {
      try {
        if (cubejs.initSolver) cubejs.initSolver()
        setIsSolverReady(true)
        setLoadingMsg('Solver ready')
      } catch (err) {
        console.error(err)
        setLoadingMsg('Solver failed: ' + String(err))
      }
    }, 50)
  }, [])

  const setStickerColor = (face, idx, color) => {
    setCubeState(prev => ({ ...prev, [face]: prev[face].map((c, i) => i === idx ? color : c) }))
  }

  const onSolve = async () => {
    try {
      const valid = validateCubeState(cubeState)
      if (!valid.ok) return alert('Invalid cube: ' + valid.message)

      const faceletString = faceletStringFromCubeState(cubeState)
      const engine = cubejs()
      engine.fromString(faceletString)
      const alg = engine.solve()
      const movesArray = alg.trim() ? alg.trim().split(/\s+/) : []

      setMoves(movesArray)
      setSnapshots(buildSnapshots(faceletString, movesArray, cubejs))
    } catch (err) {
      console.error(err)
      alert('Error while solving: ' + String(err))
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
    <h1 className="text-3xl font-bold mb-4">Rubik's Cube Solver</h1>
    <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-gray-800 p-4 rounded-lg">
        <ColorPicker colors={Object.values(COLORS)} selected={selectedColor} onSelect={setSelectedColor} />
        <div className="mt-4 flex justify-center">
          <CubeGrid cubeState={cubeState} onPaint={(f, i) => setStickerColor(f, i, selectedColor)} />
        </div>
      </div>
      <div className="bg-gray-800 p-4 rounded-lg">
        <SolutionStepper moves={moves} snapshots={snapshots} onStepIndex={() => {}} />
      </div>
    </div>
  </div>
  )
}

export default App
