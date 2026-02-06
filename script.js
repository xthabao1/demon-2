// Game state
const gameState = {
    favor: 30,
    anger: 20,
    currentScene: 'intro',
    conversationCount: 0,
    contractSigned: false,
    usedChoices: {} // Track used choices per scene
};

// Expression states
const expressions = {
    neutral: { mouth: '' },
    smirk: { mouth: 'smirk' },
    curious: { mouth: 'curious' },
    angry: { mouth: 'angry' }
};

// Dialogue tree
const dialogues = {
    intro: {
        text: [
            "Hừm... một linh hồn phàm trần đã tìm đến ta.",
            "Ta là Ác Quỷ của vùng đất này. Ta đã trầm ngủ từ lâu... cho đến khi ngươi đánh thức ta.",
            "Vì sao ngươi tìm đến địa ngục của ta?"
        ],
        expression: 'smirk',
        choices: [
            { text: "Tò mò muốn khám phá", next: 'curious', favorChange: 10, angerChange: -5 },
            { text: "Tìm kiếm sức mạnh", next: 'power', favorChange: 5, angerChange: 5 },
            { text: "Lạc đường vô tình", next: 'lost', favorChange: -5, angerChange: 10 }
        ]
    },
    curious: {
        text: [
            "*mỉm cười*",
            "Tò mò à? Đó là một phẩm chất nguy hiểm... nhưng ta thích.",
            "Không phải ai cũng dám bước vào lãnh địa của một Ác Quỷ chỉ vì tò mò."
        ],
        expression: 'curious',
        choices: [
            { text: "Ngươi có cô đơn không?", next: 'lonely', favorChange: 15, angerChange: -10 },
            { text: "Kể cho ta về quá khứ", next: 'past', favorChange: 10, angerChange: 0 },
            { text: "Ngươi có sức mạnh gì?", next: 'powers', favorChange: 0, angerChange: 5 }
        ]
    },
    power: {
        text: [
            "Sức mạnh... *cười khẩy*",
            "Mọi người đều muốn sức mạnh. Nhưng họ không hiểu giá phải trả.",
            "Ngươi có sẵn sàng trả giá không?"
        ],
        expression: 'smirk',
        choices: [
            { text: "Ta sẵn sàng trả bất cứ giá nào", next: 'contract_offer', favorChange: -10, angerChange: 15 },
            { text: "Tùy thuộc vào giá", next: 'negotiate', favorChange: 5, angerChange: 0 },
            { text: "Ta thay đổi ý định", next: 'change_mind', favorChange: 10, angerChange: -5 }
        ]
    },
    lost: {
        text: [
            "*nhíu mày*",
            "Lạc đường? Ngươi đùa với ta à?",
            "Không ai vô tình 'lạc' vào địa ngục được đâu!"
        ],
        expression: 'angry',
        choices: [
            { text: "Xin lỗi, ta nói thật!", next: 'apologize', favorChange: 5, angerChange: -10 },
            { text: "Được rồi, ta muốn gặp ngươi", next: 'honest', favorChange: 15, angerChange: -5 },
            { text: "Vậy cho ta đi!", next: 'leave', favorChange: -15, angerChange: 20 }
        ]
    },
    lonely: {
        text: [
            "*im lặng một lúc*",
            "...Cô đơn à?",
            "Có lẽ... Nhưng một Ác Quỷ không được thừa nhận điều đó."
        ],
        expression: 'curious',
        choices: [
            { text: "Ta có thể ở lại với ngươi", next: 'companionship', favorChange: 20, angerChange: -15 },
            { text: "Tại sao ngươi ở đây một mình?", next: 'backstory', favorChange: 15, angerChange: 0 },
            { text: "Ngươi có bạn bè không?", next: 'friends_question', favorChange: 10, angerChange: -5 }
        ]
    },
    past: {
        text: [
            "Quá khứ của ta... *nhìn xa xăm*",
            "Ta từng là một thực thể khác, trước khi trở thành Ác Quỷ.",
            "Nhưng đó là câu chuyện dài... và đau buồn."
        ],
        expression: 'neutral',
        choices: [
            { text: "Ta muốn nghe", next: 'backstory', favorChange: 15, angerChange: -10 },
            { text: "Ngươi hối hận không?", next: 'regret', favorChange: 10, angerChange: 0 },
            { text: "Có cách nào cứu ngươi không?", next: 'redemption', favorChange: 20, angerChange: -15 }
        ]
    },
    backstory: {
        text: [
            "Rất lâu về trước, ta là một người bình thường...",
            "Nhưng sự tham lam và thù hận đã biến ta thành thế này.",
            "Giờ ta mắc kẹt ở đây... mãi mãi."
        ],
        expression: 'curious',
        choices: [
            { text: "Ta cảm thấy tiếc cho ngươi", next: 'sympathy', favorChange: 20, angerChange: -15 },
            { text: "Ngươi tự gây ra điều này", next: 'harsh', favorChange: -15, angerChange: 20 },
            { text: "Có cách nào thoát ra không?", next: 'escape', favorChange: 15, angerChange: 0 }
        ]
    },
    companionship: {
        text: [
            "*ánh mắt sáng lên*",
            "Ngươi... muốn ở lại với ta?",
            "Đã lâu lắm rồi... ta không có ai để nói chuyện."
        ],
        expression: 'smirk',
        choices: [
            { text: "Vậy ta hãy là bạn nhé", next: 'friends', favorChange: 25, angerChange: -20 },
            { text: "Kể cho ta nghe những câu chuyện", next: 'stories', favorChange: 20, angerChange: -10 },
            { text: "Ta sẽ thăm ngươi thường xuyên", next: 'promise', favorChange: 15, angerChange: -10 }
        ]
    },
    contract_offer: {
        text: [
            "*nụ cười nham hiểm*",
            "Tốt... Hãy ký khế ước với ta.",
            "Nhưng nhớ rằng: mỗi khế ước đều có giá của nó."
        ],
        expression: 'smirk',
        choices: [
            { text: "Ta ký!", next: 'signed', favorChange: -20, angerChange: 30, contract: true },
            { text: "Ta muốn biết chi tiết trước", next: 'details', favorChange: 10, angerChange: -5 },
            { text: "Không, ta từ chối", next: 'refuse', favorChange: 15, angerChange: -10 }
        ]
    },
    challenge: {
        text: [
            "Ngươi muốn thách thức ta à? *cười*",
            "Được! Ta sẽ đưa ra một câu đố. Nếu ngươi trả lời đúng...",
            "Ta sẽ ban cho ngươi một điều ước. Nếu sai... ngươi sẽ mắc nợ ta."
        ],
        expression: 'smirk',
        choices: [
            { text: "Đồng ý!", next: 'riddle', favorChange: 10, angerChange: 0 },
            { text: "Câu đố khó không?", next: 'riddle_info', favorChange: 5, angerChange: 0 },
            { text: "Ta không dám", next: 'chicken', favorChange: -10, angerChange: 10 }
        ]
    },
    riddle: {
        text: [
            "Lắng nghe kỹ đây:",
            "Ta không sống, nhưng ta lớn lên. Ta không có phổi, nhưng ta cần không khí. Ta không có miệng, nhưng nước giết chết ta. Ta là gì?"
        ],
        expression: 'curious',
        choices: [
            { text: "Lửa!", next: 'riddle_correct', favorChange: 25, angerChange: -15 },
            { text: "Gió?", next: 'riddle_wrong', favorChange: -10, angerChange: 15 },
            { text: "Ta không biết...", next: 'riddle_give_up', favorChange: -5, angerChange: 10 }
        ]
    },
    riddle_correct: {
        text: [
            "*vỗ tay*",
            "Tuyệt vời! Ngươi đã trả lời đúng!",
            "Ta ấn tượng đấy. Điều ước của ngươi là gì?"
        ],
        expression: 'smirk',
        choices: [
            { text: "Ta muốn tự do cho ngươi", next: 'wish_freedom', favorChange: 30, angerChange: -25 },
            { text: "Ta muốn trí tuệ", next: 'wish_wisdom', favorChange: 15, angerChange: 0 },
            { text: "Ta muốn sức mạnh", next: 'wish_power', favorChange: 0, angerChange: 10 }
        ]
    },
    riddle_wrong: {
        text: [
            "*cười nham hiểm*",
            "Sai rồi! Đáp án là LỬA.",
            "Ngươi thật ngốc nghếch! Nhưng ta sẽ cho ngươi một cơ hội nữa... *ánh mắt đỏ rực*",
            "Chọn lại đi, nhưng lựa chọn này của ngươi đã mất!"
        ],
        expression: 'angry',
        threat: true,
        returnTo: 'riddle',
        choices: []
    },
    unfair: {
        text: [
            "*giận dữ*",
            "Ngươi dám nói câu đố của ta không công bằng?!",
            "Ta không thích thái độ này! Chọn lại... nếu ngươi còn muốn sống!",
            "Và đừng có mà phàn nàn nữa!"
        ],
        expression: 'angry',
        threat: true,
        returnTo: 'riddle_wrong',
        choices: []
    },
    leave: {
        text: [
            "*ánh mắt lóe đỏ*",
            "Ngươi muốn rời đi sao?!",
            "Không ai có thể rời khỏi địa ngục của ta dễ dàng như vậy!",
            "Quay lại và trả lời ta đàng hoàng!"
        ],
        expression: 'angry',
        threat: true,
        returnTo: 'intro',
        choices: []
    },
    chicken: {
        text: [
            "*cười khẩy*",
            "Hèn nhát! Ta đã nghĩ ngươi dũng cảm hơn thế.",
            "Nhưng được rồi... Ta sẽ cho ngươi cơ hội khác.",
            "Chọn lại đi, nhưng đừng tỏ ra hèn nhát nữa!"
        ],
        expression: 'angry',
        threat: true,
        returnTo: 'challenge',
        choices: []
    },
    harsh: {
        text: [
            "*tức giận*",
            "Ngươi dám phán xét ta?!",
            "Ta không cần sự thương hại của một kẻ phàm nhân!",
            "Nói lại... và lần này hãy cẩn thận hơn với lời lẽ!"
        ],
        expression: 'angry',
        threat: true,
        returnTo: 'backstory',
        choices: []
    },
    tricked: {
        text: [
            "*cau mày*",
            "Mắc lừa á? Ngươi nghĩ ta lừa ngươi sao?",
            "Ta không thích bị nghi ngờ!",
            "Hỏi lại câu khác đi!"
        ],
        expression: 'angry',
        threat: true,
        returnTo: 'signed',
        choices: []
    },
    riddle_give_up: {
        text: [
            "*thất vọng*",
            "Bỏ cuộc ngay từ đầu sao? Thật là yếu đuối!",
            "Nhưng ta sẽ cho ngươi thử lại...",
            "Lần này hãy suy nghĩ kỹ hơn!"
        ],
        expression: 'angry',
        threat: true,
        returnTo: 'riddle',
        choices: []
    },
    signed: {
        text: [
            "*ánh sáng tím bùng phát*",
            "Khế ước đã được ký kết!",
            "Từ giờ, ngươi và ta có một sợi dây liên kết... Nhưng đừng lo, ta không đòi linh hồn đâu. Chỉ là... bạn bè thôi. *cười*"
        ],
        expression: 'smirk',
        choices: [
            { text: "Bạn bè à?", next: 'friends', favorChange: 15, angerChange: -10 },
            { text: "Ta đã mắc lừa rồi?", next: 'tricked', favorChange: -5, angerChange: 5 },
            { text: "Vậy bây giờ sao?", next: 'now_what', favorChange: 5, angerChange: 0 }
        ]
    },
    friends: {
        text: [
            "Đúng vậy... Bạn bè.",
            "Một Ác Quỷ có rất ít bạn, ngươi biết không?",
            "Ta... đánh giá cao điều này hơn ngươi nghĩ."
        ],
        expression: 'curious',
        choices: [
            { text: "Ta cũng vui được biết ngươi", next: 'happy_ending', favorChange: 20, angerChange: -15 },
            { text: "Kể cho ta về quá khứ", next: 'past', favorChange: 15, angerChange: 0 },
            { text: "Ngươi cô đơn lắm à?", next: 'lonely', favorChange: 10, angerChange: -5 }
        ]
    },
    happy_ending: {
        text: [
            "*mỉm cười thật lòng*",
            "Cảm ơn ngươi... linh hồn hiếm có này.",
            "Hãy quay lại thăm ta nhé. Ta sẽ có thêm nhiều câu chuyện để kể."
        ],
        expression: 'smirk',
        choices: [
            { text: "Chắc chắn rồi!", next: 'restart', favorChange: 10, angerChange: -10 }
        ]
    },
    restart: {
        text: [
            "Lại gặp nhau nữa rồi...",
            "Ngươi không chán ta sao? *cười*",
            "Lần này ngươi muốn nói về điều gì?"
        ],
        expression: 'smirk',
        choices: [
            { text: "Kể câu chuyện khác đi", next: 'intro', favorChange: 5, angerChange: 0 },
            { text: "Thử thách mới!", next: 'challenge', favorChange: 10, angerChange: 0 },
            { text: "Ta chỉ muốn ở bên ngươi", next: 'companionship', favorChange: 15, angerChange: -10 }
        ]
    }
};

// Random greeting messages
const greetings = [
    "Hừm... một linh hồn tò mò đã bước vào lãnh địa của ta.",
    "Lại một kẻ phàm trần nữa à? *ngáp*",
    "Ồ, ngươi đến rồi... Ta đang chán lắm.",
    "Chào mừng, linh hồn tò mò. Ta đã đợi ngươi.",
    "*mở mắt đỏ rực* Ai dám làm phiền ta?"
];

// Create flame particles for welcome screen
function createFlameParticles() {
    const container = document.getElementById('flameParticles');
    for (let i = 0; i < 50; i++) {
        const flame = document.createElement('div');
        flame.className = 'flame';
        flame.style.left = Math.random() * 100 + '%';
        flame.style.bottom = '-10px';
        flame.style.animationDelay = Math.random() * 4 + 's';
        flame.style.animationDuration = (Math.random() * 2 + 3) + 's';
        container.appendChild(flame);
    }
}

// Enter hell function
function enterHell() {
    const welcomeScreen = document.getElementById('welcomeScreen');
    const gameContainer = document.getElementById('gameContainer');
    
    welcomeScreen.classList.add('hidden');
    
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        gameContainer.classList.add('visible');
        initGame();
    }, 800);
}

// Initialize particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = Math.random() * 10 + 10 + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(particle);
    }
}

// Initialize runes
function createRunes() {
    const runesContainer = document.getElementById('runes');
    const runeSymbols = ['☿', '♀', '♁', '♂', '♃', '♄', '⛢', '☽'];
    runeSymbols.forEach((symbol, index) => {
        const rune = document.createElement('div');
        rune.className = 'rune';
        rune.textContent = symbol;
        const angle = (360 / runeSymbols.length) * index;
        const radius = 80;
        const x = Math.cos(angle * Math.PI / 180) * radius;
        const y = Math.sin(angle * Math.PI / 180) * radius;
        rune.style.left = `calc(50% + ${x}px)`;
        rune.style.top = `calc(50% + ${y}px)`;
        rune.style.transform = 'translate(-50%, -50%)';
        runesContainer.appendChild(rune);
    });
}

// Set expression
function setExpression(expressionName) {
    const mouth = document.getElementById('mouth');
    const expression = expressions[expressionName] || expressions.neutral;
    
    mouth.className = 'mouth';
    if (expression.mouth) {
        mouth.classList.add(expression.mouth);
    }
}

// Type text effect
async function typeText(text, elementId, speed = 50) {
    const element = document.getElementById(elementId);
    element.innerHTML = '';
    
    for (let i = 0; i < text.length; i++) {
        element.innerHTML += text[i];
        await new Promise(resolve => setTimeout(resolve, speed));
    }
}

// Update status bars
function updateStatusBars() {
    const favorBar = document.getElementById('favorBar');
    const angerBar = document.getElementById('angerBar');
    
    // Clamp values between 0 and 100
    gameState.favor = Math.max(0, Math.min(100, gameState.favor));
    gameState.anger = Math.max(0, Math.min(100, gameState.anger));
    
    favorBar.style.width = gameState.favor + '%';
    angerBar.style.width = gameState.anger + '%';

    // Check if contract should appear
    if (gameState.favor >= 80 && !gameState.contractSigned) {
        document.getElementById('contractSeal').classList.add('active');
    }
}

// Show dialogue
async function showDialogue(sceneKey) {
    const scene = dialogues[sceneKey];
    if (!scene) return;

    gameState.currentScene = sceneKey;
    setExpression(scene.expression || 'neutral');

    // Type out all text lines
    const fullText = scene.text.join(' ');
    await typeText(fullText, 'demonText');

    // If this is a threat scene, return to previous scene after delay
    if (scene.threat && scene.returnTo) {
        setTimeout(() => {
            showDialogue(scene.returnTo);
        }, 3000);
        return;
    }

    // Show choices (excluding used ones)
    const choicesContainer = document.getElementById('choices');
    choicesContainer.innerHTML = '';
    
    // Initialize used choices for this scene if not exists
    if (!gameState.usedChoices[sceneKey]) {
        gameState.usedChoices[sceneKey] = [];
    }

    // Filter out used choices
    const availableChoices = scene.choices.filter(choice => 
        !gameState.usedChoices[sceneKey].includes(choice.text)
    );

    // If no choices left, show a default ending
    if (availableChoices.length === 0) {
        setTimeout(() => {
            showDialogue('restart');
        }, 2000);
        return;
    }
    
    availableChoices.forEach(choice => {
        const button = document.createElement('button');
        button.className = 'choice-btn';
        button.textContent = choice.text;
        button.onclick = () => handleChoice(choice, sceneKey);
        choicesContainer.appendChild(button);
    });

    gameState.conversationCount++;
}

// Handle choice
function handleChoice(choice, currentSceneKey) {
    // Mark this choice as used for the current scene
    if (!gameState.usedChoices[currentSceneKey]) {
        gameState.usedChoices[currentSceneKey] = [];
    }
    
    // Check if the next scene is a threat
    const nextScene = dialogues[choice.next];
    if (nextScene && nextScene.threat) {
        // Record the choice as used before going to threat
        gameState.usedChoices[currentSceneKey].push(choice.text);
    }

    // Update status
    if (choice.favorChange) {
        gameState.favor += choice.favorChange;
    }
    if (choice.angerChange) {
        gameState.anger += choice.angerChange;
    }
    if (choice.contract) {
        gameState.contractSigned = true;
        document.getElementById('contractSeal').classList.add('active');
    }

    updateStatusBars();

    // Show next dialogue
    setTimeout(() => {
        showDialogue(choice.next);
    }, 500);
}

// Eye tracking
document.addEventListener('mousemove', (e) => {
    const pupils = [document.getElementById('pupilLeft'), document.getElementById('pupilRight')];
    const eyes = document.querySelectorAll('.eye');
    
    eyes.forEach((eye, index) => {
        const rect = eye.getBoundingClientRect();
        const eyeX = rect.left + rect.width / 2;
        const eyeY = rect.top + rect.height / 2;
        
        const angle = Math.atan2(e.clientY - eyeY, e.clientX - eyeX);
        const distance = Math.min(5, Math.hypot(e.clientX - eyeX, e.clientY - eyeY) / 50);
        
        const pupilX = Math.cos(angle) * distance;
        const pupilY = Math.sin(angle) * distance;
        
        pupils[index].style.transform = `translate(calc(-50% + ${pupilX}px), calc(-50% + ${pupilY}px))`;
    });
});

// Initialize game
function initGame() {
    createParticles();
    createRunes();
    updateStatusBars();
    
    // Random greeting
    const greeting = greetings[Math.floor(Math.random() * greetings.length)];
    setTimeout(() => {
        typeText(greeting, 'demonText').then(() => {
            setTimeout(() => {
                showDialogue('intro');
            }, 1000);
        });
    }, 1000);
}

// Initialize welcome screen
createFlameParticles();
