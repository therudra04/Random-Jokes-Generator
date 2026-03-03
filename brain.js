let randombtn = document.querySelector("#randonbtn");
let show = document.querySelector("#showJoke");

let jokeList = [
    `Why don’t skeletons fight each other? 
    They don’t have the guts.`,
    `Why don’t eggs tell jokes? 
    They’d crack each other up.`,
    `I’m reading a book about anti-gravity. 
    It’s impossible to put down!`,
    `What’s a computer’s favorite snack? 
    Microchips.`,
    `Wi-Fi went down for five minutes…
    So I actually talked to my family.
    They seem like nice people. 😅`,
    `Me: “I’ll just rest my eyes.”
    Also me: Wakes up 3 hours later in 2037.`,
    `My fitness goal is to fit-ness entire pizza in my mouth.`,
    `Adulting is basically Googling how to do stuff your parents did without the internet.`,
    `I asked my wallet how it’s doing…
    It started crying.`,
    `They said “dress for the job you want.”
    So I showed up in pajamas.`
]

// Generating any random joke fron our list.

function generate() {
    let random = Math.floor(Math.random() * 10);
    let randomJoke = jokeList[random];
    console.log(randomJoke);

    show.innerText = randomJoke;
}