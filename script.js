// Opening Ceremony
function OpeningCeremony(callback) {
  let count = 1;

  const interval = setInterval(() => {
    console.log(`🏁 Sports Day Starting in ${count}...`);
    count++;

    if (count > 3) {
      clearInterval(interval);

      const score = {
        Red: 0,
        Blue: 0,
        Green: 0,
        Yellow: 0,
      };

      console.log("🎉 Opening Ceremony Completed!");
      callback(score);
    }
  }, 1000);
}

// Race 100M
function Race100M(score, callback) {
  setTimeout(() => {
    console.log("🏃 100M Race Started!");

    // Generate random times (1–10 seconds)
    const times = {
      Red: Math.random() * 10 + 1,
      Blue: Math.random() * 10 + 1,
      Green: Math.random() * 10 + 1,
      Yellow: Math.random() * 10 + 1,
    };

    console.log("Race Results (Time in seconds):", times);

    // Sort based on lowest time
    const sorted = Object.entries(times).sort((a, b) => a[1] - b[1]);

    // Allocate scores
    score[sorted[0][0]] += 50;
    score[sorted[1][0]] += 25;

    console.log("🏁 100M Race Completed!");
    callback(score);

  }, 3000);
}

// Long Jump
function LongJump(score, callback) {
  setTimeout(() => {
    console.log("🤾 Long Jump Started!");

    const colors = ["Red", "Blue", "Green", "Yellow"];
    const winner = colors[Math.floor(Math.random() * colors.length)];

    score[winner] += 150;

    console.log(`🏆 Long Jump Winner: ${winner}`);
    callback(score);

  }, 2000);
}

// High Jump
function HighJump(score, callback) {
  setTimeout(() => {
    console.log("🏅 High Jump Started!");

    const userInput = prompt("Enter the color who won High Jump (Red/Blue/Green/Yellow):");

    if (userInput && score.hasOwnProperty(userInput)) {
      score[userInput] += 100;
      console.log(`🎯 High Jump Winner: ${userInput}`);
    } else {
      console.log("❌ Invalid Input! No points awarded.");
    }

    callback(score);

  }, 1000);
}

// Award Ceremony
function AwardCeremony(score) {
  console.log("🏆 Final Scores:", score);

  const sorted = Object.entries(score).sort((a, b) => b[1] - a[1]);

  console.log(`🥇 First Place: ${sorted[0][0]}`);
  console.log(`🥈 Second Place: ${sorted[1][0]}`);
  console.log(`🥉 Third Place: ${sorted[2][0]}`);
}

// Execution Flow (Callback Chain)
OpeningCeremony((score) => {
  Race100M(score, (score) => {
    LongJump(score, (score) => {
      HighJump(score, (score) => {
        AwardCeremony(score);
      });
    });
  });
});