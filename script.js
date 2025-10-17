
const container = document.getElementById("heritage-container");
const btn = document.getElementById("random-btn");

btn.addEventListener("click", ()=> {
  // 1～200のランダムな番号を生成
  const randomNumber = Math.floor(Math.random() * 200) + 1;
  // URL作成
  const url = `https://whc.unesco.org/ja/list/${randomNumber}`;

  // 表示内容を更新
  container.innerHTML = `<a href="${url}" class="heritage-link" target="_blank">世界遺産 #${randomNumber}</a>`;
});