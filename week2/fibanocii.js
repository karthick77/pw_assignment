function fibonacci(n) {
  if (n <= 1) return n;
  let c = 0;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    c = a+b;
    a = b
    b = c
  }
  return c;
}

console.log(fibonacci(0));  
console.log(fibonacci(1));  
console.log(fibonacci(10)); 