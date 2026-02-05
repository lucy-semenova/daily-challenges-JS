let contacts = [
  {
    firstName: "Akira",
    lastName: "Laine",
    number: "0543236543",
    likes: ["Pizza", "Coding", "Brownie Points"],
  },
  {
    firstName: "Harry",
    lastName: "Potter",
    number: "0994372684",
    likes: ["Hogwarts", "Magic", "Hagrid"],
  },
  {
    firstName: "Sherlock",
    lastName: "Holmes",
    number: "0487345643",
    likes: ["Intriguing Cases", "Violin"],
  },
  {
    firstName: "Kristian",
    lastName: "Vos",
    number: "unknown",
    likes: ["JavaScript", "Gaming", "Foxes"],
  },
];

function lookUpProfile(name, prop) {
for (let i = 0; i < contacts.length; i++) {
    let contact = contacts[i];           // Get the current contact
    if (contact.firstName === name) {    // Check if the name matches
      if (contact.hasOwnProperty(prop)) { // Check if property exists
        return contact[prop];            // Return the property's value
      } else {
        return "No such property";       // Property doesn't exist
      }
    }
  }
  return "No such contact";              // Name not found in the array
}