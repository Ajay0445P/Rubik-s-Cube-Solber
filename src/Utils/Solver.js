export function validateCubeState(state) {
  // Simple validation: each color must appear exactly 9 times
  const allColors = Object.values(state).flat()
  const colorCount = allColors.reduce((acc, c) => (acc[c] = (acc[c] || 0) + 1, acc), {})
  for (const color of Object.values(state).flat()) {
    if (colorCount[color] !== 9) return { ok: false, message: `${color} count is not 9` }
  }
  return { ok: true }
}

export function faceletStringFromCubeState(state) {
  // Returns string in order: U R F D L B
  return ['U', 'R', 'F', 'D', 'L', 'B'].map(f => state[f].join('')).join('')
}

export function faceletStringToColorState(faceletString, solved) {
  const newState = {}
  let idx = 0
  for (const f of ['U','R','F','D','L','B']) {
    newState[f] = solved[f].map(() => faceletString[idx++] || 'white')
  }
  return newState
}

export function buildSnapshots(startFacelet, movesArray, cubejs) {
  const snapshots = [startFacelet]
  const engine = cubejs()
  engine.fromString(startFacelet)
  for (const move of movesArray) {
    engine.move(move)
    snapshots.push(engine.asString())
  }
  return snapshots
}
