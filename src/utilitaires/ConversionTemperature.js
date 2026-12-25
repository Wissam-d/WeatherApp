export function convertir(temp, unite) {
  if (unite === 'F') {
    return Math.round((temp * 9) / 5 + 32);
  }
  return Math.round(temp);
}