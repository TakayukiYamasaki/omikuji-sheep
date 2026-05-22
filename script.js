// 1. おみくじデータの定義
const fortunes = [
    {
        instruction: "真顔で、全力のイケボで",
        text: "「ただいま。……待たせたな、世界の縮図のような我が家よ」"
    },
    {
        instruction: "ハリウッド映画の帰還兵のように、ドアに背を預けて",
        text: "「ハニー、ただいま。今回の戦場（会社）もタフだったが、君の味噌汁のおかげで生きて帰れたよ」"
    },
    {
        instruction: "一流のソムリエ風に、深く一礼しながら",
        text: "「お待たせいたしました。本日のお召し上がりは、12時間じっくり熟成された私（ただいま）でございます」"
    },
    {
        instruction: "超シリアスな大物政治家のような記者会見トーンで",
        text: "「大変遺憾ながら、本日の業務をすべて完了し、ただいま帰宅いたしましたことをここに謹んでご報告申し上げます」"
    },
    {
        instruction: "ファンタジーRPGの伝説の勇者になりきって",
        text: "「長く苦しい旅（残業）だった……。だがついに、我が最愛の聖域（リビング）へと辿り着いたぞ！」"
    }
];

// 2. 状態管理（State）
let appState = {
    level: 1,
    exp: 0,
    nextExp: 100
};

// 3. DOM要素の取得
const screens = {
    home: document.getElementById('screen-home'),
    fortune: document.getElementById('screen-fortune'),
    report: document.getElementById('screen-report'),
    evolution: document.getElementById('screen-evolution')
};

const displayLevel = document.getElementById('display-level');
const displayExp = document.getElementById('display-exp');
const displayNextExp = document.getElementById('display-next-exp');

const sheepCharacter = document.getElementById('sheep-character');
const sheepMessage = document.getElementById('sheep-message');
const fortuneInstruction = document.getElementById('fortune-instruction');
const fortuneText = document.getElementById('fortune-text');

// 4. 画面遷移関数
function navigateTo(screenId) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenId].classList.add('active');
}

// 5. おみくじを引くアクション
document.getElementById('btn-draw-fortune').addEventListener('click', () => {
    // ランダムでおみくじを選出
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    const selectedFortune = fortunes[randomIndex];
    
    // 画面にセット
    fortuneInstruction.textContent = selectedFortune.instruction;
    fortuneText.textContent = selectedFortune.text;
    
    // 結果画面へ
    navigateTo('fortune');
});

// 6. ミッション完了アクション
document.getElementById('btn-to-report').addEventListener('click', () => {
    navigateTo('report');
});

// 7. 結果報告のタップ処理
document.querySelectorAll('.btn-report').forEach(button => {
    button.addEventListener('click', (e) => {
        const resultType = e.currentTarget.getAttribute('data-result');
        let gainedExp = 10;
        
        if (resultType === 'big-laugh') gainedExp = 50;
        if (resultType === 'smile') gainedExp = 30;
        
        // 経験値加算処理
        addExperience(gainedExp);
    });
});

// 8. 経験値・レベルアップ計算
function addExperience(amount) {
    appState.exp += amount;
    let leveledUp = false;
    
    if (appState.exp >= appState.nextExp) {
        appState.exp -= appState.nextExp;
        appState.level += 1;
        leveledUp = true;
    }
    
    // UI反映
    updateUI();
    
    if (leveledUp) {
        // レベルアップ演出へ
        navigateTo('evolution');
    } else {
        // 通常はそのまま牧場へ戻る
        navigateTo('home');
        setSheepMessage(`めぇ〜！（報告ありがとう！${amount}の経験値をもらっただめぇ！）`);
    }
}

// 9. UIおよび羊の見た目の更新
function updateUI() {
    displayLevel.textContent = appState.level;
    displayExp.textContent = appState.exp;
    
    // キャラクターの見た目をレベルに応じて変化
    sheepCharacter.className = 'sheep'; // リセット
    
    const crown = sheepCharacter.querySelector('.crown');
    const tie = sheepCharacter.querySelector('.tie');
    
    if (appState.level >= 2) {
        sheepCharacter.classList.add('phase-2');
        tie.style.display = 'block'; // 蝶ネクタイ解放
    }
    if (appState.level >= 3) {
        sheepCharacter.classList.add('phase-3');
        crown.style.display = 'block'; // 王冠解放
    }
}

function setSheepMessage(msg) {
    sheepMessage.textContent = msg;
}

// 10. 進化画面からホームに戻る
document.getElementById('btn-back-home').addEventListener('click', () => {
    navigateTo('home');
    setSheepMessage(`めぇーー！！（さらに強くて豪華な羊に進化しただめぇ！）`);
});

// 初期化
updateUI();
