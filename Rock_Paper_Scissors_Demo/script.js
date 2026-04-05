
    const emojis = {r: "🪨", p: "📄", s: "✂️"};
    const choices = ['r','p','s'];

    function play(userChoice) {
      const computerChoice = choices[Math.floor(Math.random() * choices.length)];

      let outcome = "";
      if (userChoice === computerChoice) {
        outcome = "It's a tie!";
      } else if (
        (userChoice === "r" && computerChoice === "s") ||
        (userChoice === "p" && computerChoice === "r") ||
        (userChoice === "s" && computerChoice === "p")
      ) {
        outcome = "You win!";
      } else {
        outcome = "Computer wins!";
      }

      document.getElementById("result").innerHTML = `
        Du hast gewählt: ${emojis[userChoice]} <br>
        Computer hat gewählt: ${emojis[computerChoice]} <br>
        <strong>${outcome}</strong>
      `;
    }
 
