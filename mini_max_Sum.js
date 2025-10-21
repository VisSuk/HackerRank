my_array = [2, 4, 5, 1, 3, 7, 6];

sorted_array = my_array.sort((num1, num2) => num1 - num2);

min_array = sorted_array.slice(0, 4);
max_array = sorted_array.slice(Math.max(sorted_array.length - 4, 0));
// console.log(max_array);

min_sum = min_array.reduce((num1, num2) => num1 + num2);
// console.log(min_sum);

max_sum = max_array.reduce((num1, num2) => num1 + num2);
// console.log(max_sum);

console.log(`${min_sum} ${max_sum}`);
