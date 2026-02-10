// Check if a single number is prime
// A number is prime if it's only divisible by 1 and itself
function isPrime(num) {
  // Numbers less than 2 are never prime
  if (num <= 1) return false;
  // Check divisibility up to the square root of the number
  // If a number has a factor greater than its square root, it also has one smaller
  for (let i = 2; i <= Math.sqrt(num); i++)
    if (num % i === 0) return false;
  return true;
}

// Filter an array and return only the prime numbers
function getPrimes(arr) {
  if (!Array.isArray(arr))
    throw new Error("Invalid prime input");

  // Use array filter to keep only numbers that pass the isPrime test
  return arr.filter(isPrime);
}

module.exports = { getPrimes };
