const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");

const world = {
  player: { x: 50, y: 250, w: 20, h: 30, speed: 2 },
  key: { x: 200, y: 260, w: 12, h: 12, picked: false },
  door: { x: 550, y: 220, w: 40, h: 60, locked: true }
};

function updateWorld() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // ground
  ctx.fillStyle = "#c2b280";
  ctx.fillRect(0, 300, 640, 60);

  // player
  ctx.fillStyle = "#333";
  ctx.fillRect(world.player.x, world.player.y, world.player.w, world.player.h);

  // key
  if (!world.key.picked) {
    ctx.fillStyle = "gold";
    ctx.fillRect(world.key.x, world.key.y, world.key.w, world.key.h);
  }

  // door
  ctx.fillStyle = world.door.locked ? "#663300" : "#999";
  ctx.fillRect(world.door.x, world.door.y, world.door.w, world.door.h);
}

function rectsCollide(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

window.addEventListener("keydown", e => {
  const p = world.player;
  if (e.key === "ArrowLeft") p.x -= p.speed;
  if (e.key === "ArrowRight") p.x += p.speed;

  // pick key
  if (!world.key.picked && rectsCollide(p, world.key)) {
    world.key.picked = true;
    document.getElementById("scene-text").innerText = "You picked up a small key.";
  }

  // open door
  if (world.key.picked && world.door.locked && rectsCollide(p, world.door)) {
    world.door.locked = false;
    document.getElementById("scene-text").innerText = "You unlocked the door.";
    updateReputation(1);
  }
});

function startWorld() {
  function loop() {
    updateWorld();
    requestAnimationFrame(loop);
  }
  loop();
}
