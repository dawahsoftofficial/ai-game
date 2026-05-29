function renderDialogue(node) {
  const sceneText = document.getElementById("scene-text");
  const choicesDiv = document.getElementById("choices");

  sceneText.innerText = node.text;
  choicesDiv.innerHTML = "";

  node.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.innerText = choice.text;
    btn.onclick = () => {
      if (choice.effects && choice.effects.reputation) {
        updateReputation(choice.effects.reputation);
      }
      renderDialogue(window.dialogues[choice.next]);
    };
    choicesDiv.appendChild(btn);
  });
}
