(function(){
  const vscode = acquireVsCodeApi();
  const symbols = ['🍒','🍋','🍊','🍉','⭐','7️⃣','🔔'];
  const r1 = document.getElementById('r1');
  const r2 = document.getElementById('r2');
  const r3 = document.getElementById('r3');
  const spinBtn = document.getElementById('spin');
  const message = document.getElementById('message');

  function rand() { return Math.floor(Math.random()*symbols.length); }
  function sleep(ms){return new Promise(r=>setTimeout(r,ms));}

  function spinOnce(reel, times, interval) {
    return new Promise(resolve=>{
      let i=0;
      const id = setInterval(()=>{
        reel.textContent = symbols[rand()];
        i++;
        if (i>=times) { clearInterval(id); resolve(); }
      }, interval);
    });
  }

  spinBtn.addEventListener('click', async ()=>{
    spinBtn.disabled = true;
    message.textContent = '';
    await Promise.all([
      spinOnce(r1, 20, 50),
      (async()=>{await sleep(100); await spinOnce(r2,25,60)})(),
      (async()=>{await sleep(200); await spinOnce(r3,30,70)})()
    ]);
    const s1 = r1.textContent, s2 = r2.textContent, s3 = r3.textContent;
    if (s1===s2 && s2===s3) {
      message.textContent = 'JACKPOT! You win!';
      vscode.postMessage({command:'alert', text:'JACKPOT!'});
    } else if (s1===s2 || s2===s3 || s1===s3) {
      message.textContent = 'Nice! Two of a kind.';
    } else {
      message.textContent = 'Try again!';
    }
    spinBtn.disabled = false;
  });
})();
