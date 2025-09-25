# Test Functions

Repository ini berisi pengerjaan test dengan JavaScript sesuai instruksi berikut:

## Soal

1. **Fungsi mengurutkan array descending (manual, tanpa fungsi bawaan)**

   - Input: `[1, 2, 4, 3, 5, 3, 2, 1]`
   - Expected Output: `[5, 4, 3, 3, 2, 2, 1, 1]`

2. **Fungsi mencari jumlah maksimum subarray dengan panjang tertentu**

   - Input: `([100, 200, 300, 400], 2)`  
     Expected Output: `700` (didapatkan dari `300 + 400`)
   - Input: `([1, 4, 2, 10, 23, 3, 1, 0, 20], 4)`  
     Expected Output: `39` (didapatkan dari `4 + 2 + 10 + 23`)
   - Input: `([-3, 4, 0, -2, 6, -1], 2)`  
     Expected Output: `5` (didapatkan dari `6 + -1`)

3. **Fungsi untuk menghitung jumlah semua bilangan genap dalam nested object**

   - Input:

     ```js
     {
       outer: 2,
       obj: {
         inner: 2,
         otherObj: {
           superInner: 2,
           notANumber: true,
           alsoNotANumber: "yup"
         }
       }
     }
     ```

     Output: `6`

   - Input:
     ```js
     {
       a: 2,
       b: {b: 2, bb: {b: 3, bb: {b: 2}}},
       c: {c: {c: 2}, cc: 'ball', ccc: 5},
       d: 1,
       e: {e: {e: 4}, ee: 'car'}
     }
     ```
     Output: `12`

---
