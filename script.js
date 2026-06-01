//  <!-- Method Chaining = Calling one method after another
//   is one continuous line of code -->

//    ......NO METHOD CHAINING.....
let username = prompt(`Enter your username:`);
username = username.trim();
let letter = username.charAt(0);
letter = letter.toUpperCase();

let extraChars = username.slice(1);
extraChars = extraChars.toLocaleLowerCase();
username = letter + extraChars;
console.log(username);

//   ......METHOD CHAINING.....
let username2 = prompt(`Enter your Username`);
username2 =
  username.trim().charAt(0).toUpperCase() +
  username2.trim().slice(1).toLocaleLowerCase();
console.log(username2);
