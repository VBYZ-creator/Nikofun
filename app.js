const COIN_KEY = "nikofun_coins_v1";
const CLAIM_KEY = "nikofun_last_claim_v1";
let coins = Number(localStorage.getItem(COIN_KEY) || 0);
const coinCount = document.getElementById("coin-count");
const rewardMessage = document.getElementById("reward-message");
const toast = document.getElementById("toast");

function renderCoins() {
  coinCount.textContent = coins.toLocaleString();
  localStorage.setItem(COIN_KEY, String(coins));
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function dateStamp() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function updateRewardText() {
  const claimed = localStorage.getItem(CLAIM_KEY) === dateStamp();
  rewardMessage.textContent = claimed ? "You've claimed today's reward. Come back tomorrow!" : "One reward per day on this device.";
  document.getElementById("claim-reward").disabled = claimed;
  document.getElementById("claim-reward").textContent = claimed ? "✓ Reward claimed today" : "🎁 Claim daily reward";
}
document.getElementById("claim-reward").addEventListener("click", () => {
  if (localStorage.getItem(CLAIM_KEY) === dateStamp()) return showToast("Today's reward has already been claimed.");
  coins += 25;
  localStorage.setItem(CLAIM_KEY, dateStamp());
  renderCoins();
  updateRewardText();
  showToast("Nice! 25 NIKOFUN coins added to your balance.");
});
renderCoins();
updateRewardText();
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("mobile-nav");
menuToggle.addEventListener("click", () => mobileNav.classList.toggle("open"));
mobileNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => mobileNav.classList.remove("open")));

document.getElementById("share-site").addEventListener("click", async () => {
  const shareData = { title: "NIKOFUN", text: "Come check out NIKOFUN — play, explore and have fun!", url: location.href };
  try {
    if (navigator.share) await navigator.share(shareData);
    else if (navigator.clipboard) { await navigator.clipboard.writeText(location.href); showToast("Website link copied. Send it to a friend!"); }
    else showToast("Copy this website's address from your browser to share it.");
  } catch (err) {
    if (err.name !== "AbortError") showToast("You can share NIKOFUN using your browser address.");
  }
});

const modal = document.getElementById("game-modal");
const cells = [...document.querySelectorAll(".tic-cell")];
const status = document.getElementById("game-status");
let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;
const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function openGame() { modal.hidden = false; resetGame(); document.getElementById("close-game").focus(); }
function closeGame() { modal.hidden = true; document.getElementById("open-tictactoe").focus(); }
function resetGame() {
  board = Array(9).fill(""); currentPlayer = "X"; gameOver = false;
  cells.forEach(cell => { cell.textContent = ""; cell.disabled = false; cell.classList.remove("x-cell","o-cell"); });
  status.textContent = "Player X's turn";
}
function finishGame(message) {
  gameOver = true;
  cells.forEach(cell => cell.disabled = true);
  status.textContent = message;
}
function playCell(index) {
  if (gameOver || board[index]) return;
  board[index] = currentPlayer;
  cells[index].textContent = currentPlayer;
  cells[index].classList.add(currentPlayer === "X" ? "x-cell" : "o-cell");
  const winner = wins.some(line => line.every(i => board[i] === currentPlayer));
  if (winner) return finishGame(`🎉 Player ${currentPlayer} wins!`);
  if (board.every(Boolean)) return finishGame("It's a draw! Great game.");
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  status.textContent = `Player ${currentPlayer}'s turn`;
}
cells.forEach(cell => cell.addEventListener("click", () => playCell(Number(cell.dataset.cell))));
document.getElementById("open-tictactoe").addEventListener("click", openGame);
document.getElementById("close-game").addEventListener("click", closeGame);
document.getElementById("reset-game").addEventListener("click", resetGame);
modal.addEventListener("click", event => { if (event.target === modal) closeGame(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !modal.hidden) closeGame(); });
