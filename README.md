# CS195Project1

## Description
The game I wanted to make was timed tic tac toe. I thought this would be a good way to practice both skills I have already leanred, and new things by adding in the timing. The game itself is a two-player version of tic tac toe. With the standard rules that whichever player fills in 3 tiles in a row first wins the game. If all of the tiles are filled and no one has gotton 3 in a row, the game ends in a tie. If a player does not pick a tile within 5 seconds, the other player wins automatically.

## New Thing: Timer
I used setTimeout() as a way to stop the game if any player takes too long to pick a tile. I think this makes the game a bit more fun because people cannot focus purely on strategy and instead more in instinct. While I think that my solution could be further refined, I think that putting it in a function seems to work well and effectively keeps the game from slowing down.

## Challlenges
I discuss this in more depth later, but my biggest issues were getting all of the sizing responding correctly and making the click event listener. I also had trouble with some of the win condition logic.

## AI Usage
- Used ChatGPT to help debug win condition logic and .addClass for wins and ties(lines 122 - 160 in scripts.js)
- Used chatGpt to help understand and format click event listener loop (line 59 - 61 scripts.js)
- Used chatGpt to help understand and format game board responsive sizing (line 101 - 102 styles.css)
- Used chatGpt to help understand and format tile responsive sizing (line 110 - 111 styles.css)

## AI Reflection
I started out this game with my code from the wordle game game I worked on in lab03-wordle-game-logic-javascript-bkjorl. This gave me a solid starting point that I could edit and build on. However, I still had trouble understanding a few things in my project, spcifically how to make effective responsive sizing for all of the different containers and how to make a click event listener that would allow all of the tiles to be counted seperately but with the same functions. I started out looking at W3 Schools to learn a but more about grid boxes and click listening events, but my first several attempts in implementing these were unsuccessful. For both of these things, using AI was really helpful in not only debugging my attempts, but also understanding what was happening. This allowed me to create more grid and flex boxes that responded the same so everything lines up. One thing I did notice however was in some cases the suggestions it gave me were either oversimlplified or just incorrect. This led me to being very careful in how much I listened to it, as well as sticking to my usual rule of only asking questions about small snippets of code at once. 
I also used assistance on the win condition logic for the game. When I started out I was using a lot of for loops (seen in early commits) but it would not allow me to add classes for wining and tie formatting which I could not fix no matter how much I worked on it. Using AI in this part really helped me simplify my code into something that worked but was not clunky like my early attempts. However there were some parts of the suggestions that it gave me that were just blatently incorrect so I made sure that any suggestions I did use were parts that I understood and also made sense. 
