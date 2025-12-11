const items = [
  { code: "A", name: "米粉", emoji: "🍜" },
  { code: "B", name: "包子", emoji: "🥟" },
  { code: "C", name: "油条", emoji: "🥖" },
  { code: "D", name: "馄饨", emoji: "🍲" },
  { code: "E", name: "馒头", emoji: "🍞" },
  { code: "F", name: "汤圆", emoji: "🍡" },
  { code: "G", name: "饺子", emoji: "🥟" },
  { code: "H", name: "粥", emoji: "🥣" },
  { code: "I", name: "不吃", emoji: "😴" },
];

const gridEl = document.getElementById("grid");
const resultEl = document.getElementById("result");
const startBtn = document.getElementById("startBtn");

// 构建九宫格
items.forEach((item, index) => {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.index = index;
  card.innerHTML = `
    <div class="badge">${item.code}</div>
    <div class="emoji">${item.emoji}</div>
    <div class="label">${item.name}</div>
    <p class="desc">为今天的早餐下定决心</p>
  `;
  gridEl.appendChild(card);
});

let spinning = false;
let timer = null;

function highlight(index) {
  document.querySelectorAll(".card").forEach((card, i) => {
    card.classList.toggle("active", i === index);
  });
}

function runDraw() {
  if (spinning) return;
  spinning = true;
  startBtn.disabled = true;
  resultEl.textContent = "正在抽取...";

  const targetIndex = Math.floor(Math.random() * items.length);
  const totalSteps = items.length * 3 + targetIndex; // 至少转 3 圈
  let step = 0;
  let delay = 80;

  const spin = () => {
    highlight(step % items.length);
    step += 1;

    if (step <= totalSteps) {
      delay = Math.min(200, delay + 6); // 越来越慢
      timer = setTimeout(spin, delay);
    } else {
      const winner = items[targetIndex];
      resultEl.textContent = `今天吃：${winner.name} ${winner.emoji}`;
      spinning = false;
      startBtn.disabled = false;
    }
  };

  spin();
}

startBtn.addEventListener("click", runDraw);

