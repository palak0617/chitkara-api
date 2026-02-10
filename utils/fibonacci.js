// Generates the Fibonacci sequence up to n terms
// Each number is the sum of the two preceding ones: 0, 1, 1, 2, 3, 5, 8...
function fibonacciSeries(n) {
  if (typeof n !== "number" || n < 0)
    throw new Error("Invalid fibonacci input");

  // Start the series with the first two Fibonacci numbers
  let series = [0, 1];

  // Generate the rest of the sequence by adding the previous two numbers
  for (let i = 2; i < n; i++) {
    series[i] = series[i - 1] + series[i - 2];
  }

  // Return only the first n numbers
  return series.slice(0, n);
}

module.exports = { fibonacciSeries };
