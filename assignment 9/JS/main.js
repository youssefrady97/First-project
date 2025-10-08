const quotes = [
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me", author: "Marilyn Monroe" },
  { text: "So many books, so little time.", author: "Frank Zappa" },
  { text: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.", author: "Albert Einstein" },
  { text: "A room without books is like a body without a soul.", author: "Marcus Tullius Cicero" },
  { text: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.", author: "Dr. Seuss" },
  { text: "You only live once, but if you do it right, once is enough.", author: "Mae West" },
  { text: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi" },
  { text: "In three words I can sum up everything I've learned about life: it goes on.", author: "Robert Frost" },
  { text: "If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals.", author: "J.K. Rowling, Harry Potter and the Goblet of Fire" },
  { text: "If you tell the truth, you don't have to remember anything.”", author: "Mark Twain" },
];


document.getElementById("new-quote").addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[randomIndex];
  document.getElementById("quote-text").textContent = `"${quote.text}"`;
  document.getElementById("quote-author").textContent = `--${quote.author}`;
});















// const quotes = [

//     {

//         quote: "I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me",

//         author: "Marilyn Monroe"

//     },

//     {

//         quote: "So many books, so little time.",

//         author: "Frank Zappa"

//     },

//     {

//         quote: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",

//         author: "Albert Einstein"

//     },

//     {

//         quote: "Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.",

//         author: "Bernard M. Baruch"

//     },

//     {

//         quote: "ou've gotta dance like there's nobody watching,Love like you'll never be hurt,Sing like there's nobody listening,And live like it's heaven on earth.",

//         author: "William W. Purkey"

//     },


//     {

//         quote: "You've gotta dance like there's nobody watching, Love like you'll never be hurt, Sing like there's nobody listening, And live like it's heaven on earth.",

//         author: "William W. Purkey"

//     },

//     {

//         quote: "You only live once, but if you do it right, once is enough.",

//         author: "Mae West"

//     },

//     {

//         quote: "Be the change that you wish to see in the world.",

//         author: "Mahatma Gandhi"

//     },

//     {

//         quote: "In three words I can sum up everything I've learned about life: it goes on.",

//         author: "Robert Frost"

//     },

//     {

//         quote: "If you tell the truth, you don't have to remember anything.",

//         author: "Mark Twain"

//     },

//     {

//         quote: "To live is the rarest thing in the world. Most people exist, that is all.",

//         author: "Oscar Wilde"

//     },
 
 
// ];