function findLongestWordLength (sentence) {
   let words = sentence.trim().split(" ");
 let longestLength = 0;

for (let i = 0; i < words.length; i++) {
let cleanedWord = words[i].replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, "");
 
    if (cleanedWord.length > longestLength) {
        longestLength = cleanedWord.length;
    }
}

 return longestLength;

}

   function findShortestWordLength (sentence) {
   let words = sentence.trim().split(" ");
 let shortestLength = Infinity;

for (let i = 0; i < words.length; i++) {

let cleanedWord = words[i].replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, "");
  
    if (cleanedWord.length < shortestLength) {
        shortestLength = cleanedWord.length;
    }
}

 return shortestLength;
   }
findLongestWordLength("The quick brown fox jumped over the lazy dog");
