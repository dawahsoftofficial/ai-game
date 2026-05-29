const gameState = {
  chapter: 1,
  ageStage: "child",
  reputation: 0,
  innerState: 0,
  flags: {}
};

function updateReputation(amount) {
  gameState.reputation += amount;
  document.getElementById("reputation").innerText = `Reputation: ${gameState.reputation}`;
}
