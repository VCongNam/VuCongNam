// Implementation 1: Using the mathematical formula (Gauss's formula)
// Sum = n * (n + 1) / 2
function sum_to_n_a(n) {
     return n * (n + 1) / 2;
 }
 
 // Implementation 2: Using a for loop with iteration
 function sum_to_n_b(n) {
     let sum = 0;
     for (let i = 1; i <= n; i++) {
         sum += i;
     }
     return sum;
 }
 
 // Implementation 3: Using recursion
 function sum_to_n_c(n) {
     if (n <= 1) {
         return n;
     }
     return n + sum_to_n_c(n - 1);
 }
 
 console.log(sum_to_n_a(5));  
 console.log(sum_to_n_b(5));  
 console.log(sum_to_n_c(5));  