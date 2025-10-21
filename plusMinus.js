array = [1, 1, 0, -1, -1];

positive_ratio = array.filter((number) => number > 0).length / array.length;
zero_ratio = array.filter((number) => number == 0).length / array.length;
negative_ratio = array.filter((number) => number < 0).length / array.length;

console.log(positive_ratio);
console.log(zero_ratio);
console.log(negativfe_ratio);
