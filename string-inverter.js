function reverseString (str){
const array = str.split("");
const reversed = array.reverse();
let reversedStr = reversed.join("");
return reversedStr;
};