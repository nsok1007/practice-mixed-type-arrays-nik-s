
let userProfile = ["Talia", 19, true, {city: "Seoul"},["reading", "photography", "songwriting"]];
console.log(userProfile[0]);
console.log(userProfile[4][1]);

userProfile[1] = 26;
userProfile[4] = ["reading", "photography", "songwriting", "gaming"];

console.log(userProfile);

/* OUTPUT:
Talia
photography
[
  'Talia',
  26,
  true,
  { city: 'Seoul' },
  [ 'reading', 'photography', 'songwriting', 'gaming' ]
]
 
*/