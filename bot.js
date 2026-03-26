const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'pixelyodha-b6SS.aternos.me',
  port: 48716,
  username: 'AFK_Bot_Pro',
  version: false // Auto-detects Minecraft version
});

// Helper for random delays
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function startAfkCycle() {
  if (!bot.entity) return;

  try {
    // 1. Random Jump
    if (Math.random() > 0.4) {
      bot.setControlState('jump', true);
      await sleep(200);
      bot.setControlState('jump', false);
    }

    // List of movements to cycle through
    const directions = ['forward', 'back', 'left', 'right'];

    for (const dir of directions) {
      // Randomized duration for each movement (1000ms to 2500ms)
      const moveTime = 1000 + Math.random() * 1500;
      
      bot.setControlState(dir, true);
      await sleep(moveTime);
      bot.setControlState(dir, false);

      // Random pause between directions (0.5s to 1s)
      await sleep(500 + Math.random() * 500);
    }

    // Wait before starting the next full cycle (5s to 15s)
    const nextCycleDelay = 5000 + Math.random() * 10000;
    setTimeout(startAfkCycle, nextCycleDelay);

  } catch (err) {
    console.error("Movement logic error:", err);
  }
}

// --- EVENT LISTENERS ---

// Auto-Respawn
bot.on('death', () => {
  console.log("Bot died! Respawning in 3 seconds...");
  setTimeout(() => bot.respawn(), 3000);
});

bot.on('spawn', () => {
  // Start cycle after 2 seconds to ensure world is loaded
  setTimeout(startAfkCycle, 2000);
});

// Handle kicks and errors
bot.on('kicked', (reason) => console.log("Bot was kicked. Reason:", reason));
bot.on('error', (err) => console.log("Connection Error:", err));

// Auto-Exit (Use PM2 to auto-restart this script)
bot.on('end', () => {
  console.log("Disconnected from server. Process exiting...");
  process.exit();
});