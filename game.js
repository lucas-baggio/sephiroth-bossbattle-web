const gameState = {
  player: {
    name: "CLOUD",
    maxHP: 9999,
    currentHP: 9999,
    maxMP: 999,
    currentMP: 999,
    attack: 400,
    defense: 80,
    level: 99,
  },
  enemy: {
    name: "SEPHIROTH",
    maxHP: 15000,
    currentHP: 15000,
    attack: 250,
    defense: 120,
    level: 99,
    turnCounter: 0,
  },
  items: {
    potion: 99,
    phoenix: 5,
  },
  currentMenu: "action",
  playerTurn: true,
  battleActive: false,
  messageQueue: [],
};

let selectedIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  startBtn.addEventListener("click", startBattle);

  setupMenuNavigation();
  updateUI();
});

function startBattle() {
  const titleScreen = document.getElementById("title-screen");
  const battleScreen = document.getElementById("battle-screen");

  if (titleScreen) {
    titleScreen.classList.remove("active");
    titleScreen.style.display = "none";
    titleScreen.style.visibility = "hidden";
  }

  if (battleScreen) {
    battleScreen.classList.add("active");
    battleScreen.style.display = "block";
    battleScreen.style.visibility = "visible";
  }

  gameState.battleActive = true;
  gameState.playerTurn = true;

  showMessage("SEPHIROTH appears!");
  setTimeout(() => {
    hideMessage();
  }, 800);

  updateUI();
}

function setupMenuNavigation() {
  const actionMenu = document.getElementById("action-menu");
  const menuItems = actionMenu.querySelectorAll(".menu-item");

  menuItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      selectedIndex = index;
      updateMenuSelection();
      handleAction(item.dataset.action);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (!gameState.battleActive || !gameState.playerTurn) return;

    const activeMenu = document.querySelector(
      `.action-menu:not(.hidden), .magic-menu:not(.hidden), .item-menu:not(.hidden)`
    );
    if (!activeMenu) return;

    const currentMenuItems = activeMenu.querySelectorAll(
      ".menu-item:not(.back-item)"
    );
    const maxIndex = currentMenuItems.length - 1;

    if (selectedIndex > maxIndex) {
      selectedIndex = maxIndex;
    }

    switch (e.key) {
      case "ArrowUp":
        e.preventDefault();
        selectedIndex = Math.max(0, selectedIndex - 1);
        updateMenuSelection();
        break;
      case "ArrowDown":
        e.preventDefault();
        selectedIndex = Math.min(maxIndex, selectedIndex + 1);
        updateMenuSelection();
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (currentMenuItems[selectedIndex]) {
          const item = currentMenuItems[selectedIndex];
          if (item.dataset.action) {
            if (item.dataset.action === "back") {
              backToActionMenu();
            } else {
              handleAction(item.dataset.action);
            }
          } else if (item.dataset.magic) {
            handleMagic(item.dataset.magic);
          } else if (item.dataset.item) {
            handleItem(item.dataset.item);
          }
        }
        break;
      case "Escape":
        e.preventDefault();
        if (gameState.currentMenu !== "action") {
          backToActionMenu();
        }
        break;
    }
  });

  setupMagicMenu();
  setupItemMenu();
}

function updateMenuSelection() {
  document.querySelectorAll(".menu-item").forEach((item) => {
    item.classList.remove("active");
  });

  const activeMenu = document.getElementById(`${gameState.currentMenu}-menu`);
  if (activeMenu && !activeMenu.classList.contains("hidden")) {
    const menuItems = activeMenu.querySelectorAll(".menu-item:not(.back-item)");
    if (menuItems[selectedIndex]) {
      menuItems[selectedIndex].classList.add("active");
    }
  }
}

function setupMagicMenu() {
  const magicMenu = document.getElementById("magic-menu");
  const magicItems = magicMenu.querySelectorAll(".menu-item");

  magicItems.forEach((item) => {
    item.addEventListener("click", () => {
      if (item.dataset.action === "back") {
        backToActionMenu();
      } else if (item.dataset.magic) {
        handleMagic(item.dataset.magic);
      }
    });
  });
}

function setupItemMenu() {
  const itemMenu = document.getElementById("item-menu");
  const itemItems = itemMenu.querySelectorAll(".menu-item");

  itemItems.forEach((item) => {
    item.addEventListener("click", () => {
      if (item.dataset.action === "back") {
        backToActionMenu();
      } else if (item.dataset.item) {
        handleItem(item.dataset.item);
      }
    });
  });
}

function handleAction(action) {
  switch (action) {
    case "attack":
      playerAttack();
      break;
    case "magic":
      showMagicMenu();
      break;
    case "item":
      showItemMenu();
      break;
    case "limit":
      handleLimitBreak();
      break;
  }
}

function showMagicMenu() {
  document.getElementById("action-menu").classList.add("hidden");
  document.getElementById("item-menu").classList.add("hidden");
  document.getElementById("magic-menu").classList.remove("hidden");
  gameState.currentMenu = "magic";
  selectedIndex = 0;
  updateMenuSelection();
}

function showItemMenu() {
  document.getElementById("action-menu").classList.add("hidden");
  document.getElementById("magic-menu").classList.add("hidden");
  document.getElementById("item-menu").classList.remove("hidden");
  gameState.currentMenu = "item";
  selectedIndex = 0;
  updateMenuSelection();
}

function backToActionMenu() {
  document.getElementById("magic-menu").classList.add("hidden");
  document.getElementById("item-menu").classList.add("hidden");
  document.getElementById("action-menu").classList.remove("hidden");
  gameState.currentMenu = "action";
  selectedIndex = 0;
  updateMenuSelection();
}

function playerAttack() {
  if (!gameState.playerTurn || !gameState.battleActive) return;

  gameState.playerTurn = false;
  hideMenus();

  const damage = calculateDamage(
    gameState.player.attack,
    gameState.enemy.defense,
    1.0
  );
  gameState.enemy.currentHP = Math.max(0, gameState.enemy.currentHP - damage);

  showMessage(`CLOUD attacks!`);
  animatePlayerAttack();
  setTimeout(() => {
    showDamage(damage, "enemy");
    updateUI();
    checkBattleEnd();
    setTimeout(() => {
      if (gameState.battleActive) {
        enemyTurn();
      }
    }, 600);
  }, 300);
}

function handleMagic(magicType) {
  if (!gameState.playerTurn || !gameState.battleActive) return;

  const mpCost = magicType === "heal" ? 8 : 10;

  if (gameState.player.currentMP < mpCost) {
    showMessage("Not enough MP!");
    setTimeout(() => hideMessage(), 600);
    return;
  }

  gameState.player.currentMP -= mpCost;
  gameState.playerTurn = false;
  hideMenus();

  let message = "";
  let damage = 0;
  let target = "enemy";

  switch (magicType) {
    case "fire":
      damage = calculateMagicDamage(200, gameState.enemy.defense, 1.2);
      gameState.enemy.currentHP = Math.max(
        0,
        gameState.enemy.currentHP - damage
      );
      message = "CLOUD casts FIRE!";
      animateMagic("fire", "enemy");
      break;
    case "ice":
      damage = calculateMagicDamage(200, gameState.enemy.defense, 1.2);
      gameState.enemy.currentHP = Math.max(
        0,
        gameState.enemy.currentHP - damage
      );
      message = "CLOUD casts ICE!";
      animateMagic("ice", "enemy");
      break;
    case "thunder":
      damage = calculateMagicDamage(220, gameState.enemy.defense, 1.3);
      gameState.enemy.currentHP = Math.max(
        0,
        gameState.enemy.currentHP - damage
      );
      message = "CLOUD casts THUNDER!";
      animateMagic("thunder", "enemy");
      break;
    case "heal":
      const healAmount = Math.floor(gameState.player.maxHP * 0.5);
      gameState.player.currentHP = Math.min(
        gameState.player.maxHP,
        gameState.player.currentHP + healAmount
      );
      message = "CLOUD casts CURE!";
      animateMagic("heal", "player");
      showHeal(healAmount);
      updateUI();
      setTimeout(() => {
        checkBattleEnd();
        if (gameState.battleActive) {
          enemyTurn();
        }
      }, 800);
      showMessage(message);
      setTimeout(() => hideMessage(), 800);
      return;
  }

  showMessage(message);
  setTimeout(() => {
    showDamage(damage, target);
    updateUI();
    checkBattleEnd();
    setTimeout(() => {
      if (gameState.battleActive) {
        enemyTurn();
      }
    }, 600);
  }, 500);
  setTimeout(() => hideMessage(), 1000);
}

function handleItem(itemType) {
  if (!gameState.playerTurn || !gameState.battleActive) return;

  if (gameState.items[itemType] <= 0) {
    showMessage("No items left!");
    setTimeout(() => hideMessage(), 600);
    return;
  }

  gameState.items[itemType]--;
  gameState.playerTurn = false;
  hideMenus();

  let message = "";

  switch (itemType) {
    case "potion":
      const potionHeal = Math.floor(gameState.player.maxHP * 0.3);
      gameState.player.currentHP = Math.min(
        gameState.player.maxHP,
        gameState.player.currentHP + potionHeal
      );
      message = "CLOUD uses POTION!";
      showHeal(potionHeal);
      break;
    case "phoenix":
      if (gameState.player.currentHP <= 0) {
        gameState.player.currentHP = Math.floor(gameState.player.maxHP * 0.5);
        message = "CLOUD is revived!";
      } else {
        gameState.player.currentHP = gameState.player.maxHP;
        message = "CLOUD uses PHOENIX DOWN!";
      }
      showHeal(gameState.player.maxHP);
      break;
  }

  showMessage(message);
  updateUI();
  setTimeout(() => {
    hideMessage();
    checkBattleEnd();
    if (gameState.battleActive) {
      enemyTurn();
    }
  }, 800);
}

function handleLimitBreak() {
  if (!gameState.playerTurn || !gameState.battleActive) return;

  if (gameState.player.currentHP > gameState.player.maxHP * 0.5) {
    showMessage("Limit Break not ready!");
    setTimeout(() => hideMessage(), 600);
    return;
  }

  gameState.playerTurn = false;
  hideMenus();

  const damage = calculateDamage(
    gameState.player.attack * 3,
    gameState.enemy.defense,
    2.0
  );
  gameState.enemy.currentHP = Math.max(0, gameState.enemy.currentHP - damage);

  showMessage("CLOUD uses OMNISLASH!");
  animateLimitBreak();
  setTimeout(() => {
    showDamage(damage, "enemy");
    updateUI();
    checkBattleEnd();
    setTimeout(() => {
      if (gameState.battleActive) {
        enemyTurn();
      }
    }, 800);
  }, 500);
}

function enemyTurn() {
  if (!gameState.battleActive) return;

  gameState.enemy.turnCounter++;

  let action = "";
  let damage = 0;
  let message = "";

  if (gameState.enemy.currentHP < gameState.enemy.maxHP * 0.3) {
    if (gameState.enemy.turnCounter % 3 === 0) {
      action = "supernova";
      damage = calculateDamage(
        gameState.enemy.attack * 2,
        gameState.player.defense,
        1.8
      );
      message = "SEPHIROTH uses SUPER NOVA!";
    } else {
      action = "octaslash";
      damage = calculateDamage(
        gameState.enemy.attack * 1.5,
        gameState.player.defense,
        1.5
      );
      message = "SEPHIROTH uses OCTASLASH!";
    }
  } else if (gameState.enemy.turnCounter % 4 === 0) {
    action = "heartless";
    damage = calculateDamage(
      gameState.enemy.attack * 1.3,
      gameState.player.defense,
      1.3
    );
    message = "SEPHIROTH uses HEARTLESS ANGEL!";
  } else {
    action = "attack";
    damage = calculateDamage(
      gameState.enemy.attack,
      gameState.player.defense,
      1.0
    );
    message = "SEPHIROTH attacks!";
  }

  gameState.player.currentHP = Math.max(0, gameState.player.currentHP - damage);

  showMessage(message);
  animateEnemyAttack(action);
  setTimeout(() => {
    showDamage(damage, "player");
    updateUI();
    checkBattleEnd();
    setTimeout(() => {
      if (gameState.battleActive) {
        gameState.playerTurn = true;
        showMenus();
      }
    }, 600);
  }, 300);
  setTimeout(() => hideMessage(), 900);
}

function calculateDamage(attack, defense, multiplier) {
  const baseDamage = attack - defense * 0.5;
  const variance = 0.8 + Math.random() * 0.4;
  return Math.max(1, Math.floor(baseDamage * multiplier * variance));
}

function calculateMagicDamage(power, defense, multiplier) {
  const baseDamage = power - defense * 0.3;
  const variance = 0.9 + Math.random() * 0.2;
  return Math.max(1, Math.floor(baseDamage * multiplier * variance));
}

function updateUI() {
  const playerHPPercent =
    (gameState.player.currentHP / gameState.player.maxHP) * 100;
  document.getElementById("player-hp-fill").style.width = `${playerHPPercent}%`;
  document.getElementById(
    "player-hp-text"
  ).textContent = `HP: ${gameState.player.currentHP}/${gameState.player.maxHP}`;

  const playerMPPercent =
    (gameState.player.currentMP / gameState.player.maxMP) * 100;
  document.getElementById("player-mp-fill").style.width = `${playerMPPercent}%`;
  document.getElementById(
    "player-mp-text"
  ).textContent = `MP: ${gameState.player.currentMP}/${gameState.player.maxMP}`;

  const limitThreshold = gameState.player.maxHP * 0.5;
  const limitAvailable = gameState.player.currentHP <= limitThreshold;
  let limitPercent = 0;

  if (limitAvailable) {
    limitPercent = 100;
  } else {
    const hpAboveThreshold = gameState.player.currentHP - limitThreshold;
    const maxHpAboveThreshold = gameState.player.maxHP - limitThreshold;
    limitPercent = Math.max(
      0,
      100 - (hpAboveThreshold / maxHpAboveThreshold) * 100
    );
  }

  document.getElementById("player-limit-fill").style.width = `${limitPercent}%`;
  document.getElementById("player-limit-text").textContent = limitAvailable
    ? "LIMIT: READY!"
    : `LIMIT: ${Math.round(limitPercent)}%`;

  const enemyHPPercent =
    (gameState.enemy.currentHP / gameState.enemy.maxHP) * 100;
  document.getElementById("enemy-hp-fill").style.width = `${enemyHPPercent}%`;
  document.getElementById(
    "enemy-hp-text"
  ).textContent = `HP: ${gameState.enemy.currentHP}/${gameState.enemy.maxHP}`;

  const potionCount = document.querySelector(
    '[data-item="potion"] .menu-count'
  );
  const phoenixCount = document.querySelector(
    '[data-item="phoenix"] .menu-count'
  );
  if (potionCount) {
    potionCount.textContent = `x${gameState.items.potion}`;
  }
  if (phoenixCount) {
    phoenixCount.textContent = `x${gameState.items.phoenix}`;
  }
}

function animatePlayerAttack() {
  const playerSprite = document.querySelector(".player-sprite");
  playerSprite.style.animation = "attackSwing 0.3s ease";
  setTimeout(() => {
    playerSprite.style.animation = "";
  }, 300);
}

function animateEnemyAttack(action) {
  const enemySprite = document.querySelector(".enemy-sprite");

  switch (action) {
    case "supernova":
      enemySprite.style.animation =
        "magicCast 1s ease, enemyFloat 3s ease-in-out infinite";
      document.body.style.background = "#ff4444";
      setTimeout(() => {
        document.body.style.background = "#000";
        enemySprite.style.animation = "enemyFloat 3s ease-in-out infinite";
      }, 1000);
      break;
    case "octaslash":
      enemySprite.style.animation =
        "attackSwing 0.4s ease, enemyFloat 3s ease-in-out infinite";
      setTimeout(() => {
        enemySprite.style.animation = "enemyFloat 3s ease-in-out infinite";
      }, 400);
      break;
    default:
      enemySprite.style.animation =
        "magicCast 0.3s ease, enemyFloat 3s ease-in-out infinite";
      setTimeout(() => {
        enemySprite.style.animation = "enemyFloat 3s ease-in-out infinite";
      }, 300);
  }
}

function animateMagic(type, target) {
  const battleScreen = document.getElementById("battle-screen");
  if (!battleScreen) return;

  const effect = document.createElement("div");
  effect.className = `magic-effect magic-${type}`;
  effect.textContent = type.toUpperCase();
  effect.style.position = "absolute";
  effect.style.left = target === "enemy" ? "50%" : "15%";
  effect.style.top = target === "enemy" ? "25%" : "55%";
  effect.style.fontSize = "2rem";
  effect.style.zIndex = "1000";
  effect.style.pointerEvents = "none";
  effect.style.animation = "magicCast 0.8s ease forwards";
  effect.style.fontFamily = '"Press Start 2P", cursive';
  effect.style.whiteSpace = "nowrap";

  battleScreen.appendChild(effect);

  setTimeout(() => {
    if (effect.parentNode) {
      effect.remove();
    }
  }, 800);
}

function animateLimitBreak() {
  const playerSprite = document.querySelector(".player-sprite");
  playerSprite.style.animation = "attackSwing 0.5s ease";
  playerSprite.style.boxShadow = "0 0 50px rgba(255,255,0,0.8)";

  setTimeout(() => {
    playerSprite.style.animation = "";
    playerSprite.style.boxShadow = "";
  }, 500);
}

function showDamage(amount, target) {
  const battleScreen = document.getElementById("battle-screen");
  if (!battleScreen) return;

  const damageElement = document.createElement("div");
  damageElement.textContent = `-${amount}`;
  damageElement.style.color = target === "enemy" ? "#ff4444" : "#ff0000";
  damageElement.style.position = "absolute";
  damageElement.style.left = target === "enemy" ? "50%" : "15%";
  damageElement.style.top = target === "enemy" ? "30%" : "60%";
  damageElement.style.transform = "translateX(-50%)";
  damageElement.style.animation = "damageNumber 1s ease forwards";
  damageElement.style.pointerEvents = "none";
  damageElement.style.zIndex = "1001";
  damageElement.style.fontFamily = '"Press Start 2P", cursive';
  damageElement.style.whiteSpace = "nowrap";

  battleScreen.appendChild(damageElement);

  setTimeout(() => {
    if (damageElement.parentNode) {
      damageElement.remove();
    }
  }, 1000);
}

function showHeal(amount) {
  const battleScreen = document.getElementById("battle-screen");
  if (!battleScreen) return;

  const healElement = document.createElement("div");
  healElement.textContent = `+${amount}`;
  healElement.style.color = "#44ff44";
  healElement.style.position = "absolute";
  healElement.style.left = "15%";
  healElement.style.top = "60%";
  healElement.style.transform = "translateX(-50%)";
  healElement.style.animation = "damageNumber 1s ease forwards";
  healElement.style.pointerEvents = "none";
  healElement.style.zIndex = "1001";
  healElement.style.fontFamily = '"Press Start 2P", cursive';
  healElement.style.whiteSpace = "nowrap";

  battleScreen.appendChild(healElement);

  setTimeout(() => {
    if (healElement.parentNode) {
      healElement.remove();
    }
  }, 600);
}

function showMessage(text) {
  const messageBox = document.getElementById("message-box");
  const messageContent = messageBox.querySelector(".message-content");
  messageContent.textContent = text;
  messageBox.classList.remove("hidden");
}

function hideMessage() {
  const messageBox = document.getElementById("message-box");
  messageBox.classList.add("hidden");
}

function hideMenus() {
  document.getElementById("action-menu").classList.add("hidden");
  document.getElementById("magic-menu").classList.add("hidden");
  document.getElementById("item-menu").classList.add("hidden");
}

function showMenus() {
  document.getElementById("action-menu").classList.remove("hidden");
  backToActionMenu();
}

function checkBattleEnd() {
  if (gameState.enemy.currentHP <= 0) {
    gameState.battleActive = false;
    setTimeout(() => {
      showVictory();
    }, 800);
  } else if (gameState.player.currentHP <= 0) {
    gameState.battleActive = false;
    setTimeout(() => {
      showDefeat();
    }, 800);
  }
}

function showVictory() {
  const resultScreen = document.getElementById("result-screen");
  const resultTitle = document.getElementById("result-title");
  const resultMessage = document.getElementById("result-message");

  resultTitle.textContent = "VICTORY!";
  resultTitle.style.color = "#44ff44";
  resultMessage.textContent = "You have defeated SEPHIROTH!";
  resultScreen.classList.remove("hidden");

  setupRestartButton();
}

function showDefeat() {
  const resultScreen = document.getElementById("result-screen");
  const resultTitle = document.getElementById("result-title");
  const resultMessage = document.getElementById("result-message");

  resultTitle.textContent = "GAME OVER";
  resultTitle.style.color = "#ff4444";
  resultMessage.textContent = "SEPHIROTH has defeated you...";
  resultScreen.classList.remove("hidden");

  setupRestartButton();
}

function setupRestartButton() {
  const restartBtn = document.getElementById("restart-btn");
  restartBtn.onclick = () => {
    location.reload();
  };
}
