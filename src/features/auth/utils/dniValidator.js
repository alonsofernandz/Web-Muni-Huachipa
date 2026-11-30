export function calculateDniCheckDigit(dni) {
  if (!/^\d{8}$/.test(dni)) return null

  const factors = [3, 2, 7, 6, 5, 4, 3, 2]
  const table = ['6', '7', '8', '9', '0', '1', '1', '2', '3', '4', '5']

  let sum = 0
  for (let i = 0; i < 8; i += 1) {
    sum += Number(dni[i]) * factors[i]
  }

  const remainder = sum % 11
  const index = remainder === 0 ? 0 : 11 - remainder
  return table[index]
}