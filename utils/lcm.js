// Euclidean algorithm: finds the greatest common divisor
function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

// Calculate the least common multiple of two numbers
// LCM = (a * b) / GCD(a, b)
function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

// Find LCM (least common multiple) of multiple numbers in an array
// We apply LCM across all numbers sequentially
function calculateLCM(arr) {
  return arr.reduce((acc, val) => lcm(acc, val));
}

module.exports = { calculateLCM };
