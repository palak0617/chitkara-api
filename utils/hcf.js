// Euclidean algorithm: recursively finds the greatest common divisor
function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

// Find HCF (highest common factor) of multiple numbers in an array
// We apply the gcd function across all numbers one by one
function calculateHCF(arr) {
  return arr.reduce((acc, val) => gcd(acc, val));
}

module.exports = { calculateHCF };
