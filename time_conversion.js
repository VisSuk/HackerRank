var s = "12:01:00PM";

apm = s.slice(Math.max(s.length - 2, 0)); //extract anti/post meridian
s_v2 = s.slice(0, 8); // extract time

s_array = s_v2.split(":"); //create array from time string
// console.log(s_array);

if (apm == "PM") {
  if (s_array[0] == "12") {
    s_array[0] = "00";
  } else {
    s_array[0] = Number(s_array[0]); //make first element a number to avoid string concat while adding 12
    s_array[0] += 12;
  }
}
s_array = s_array.toString();
s_array = s_array.replaceAll(",", ":");

console.log(s);
console.log(s_array);
