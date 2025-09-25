function SortDescending(numbers) {
  const length = numbers.length;

  for (let i = 0; i < length - 1; i++) {
    for (let j = 0; j < length - 1 - i; j++) {
      if (numbers[j] < numbers[j + 1]) {
        const temp = numbers[j];
        numbers[j] = numbers[j + 1];
        numbers[j + 1] = temp;
      }
    }
  }

  return numbers;
}

const inputArray = [1, 2, 4, 3, 5, 3, 2, 1];
console.log(SortDescending(inputArray));
