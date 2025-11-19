const axios = require('axios');

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_DEFAULT_CHAT_ID = process.env.TELEGRAM_DEFAULT_CHAT_ID;
const TELEGRAM_BASE_URL = TELEGRAM_BOT_TOKEN
  ? `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`
  : null;

// Log token info on module load (for debugging - shows first 10 and last 4 chars)
if (TELEGRAM_BOT_TOKEN) {
  const masked = TELEGRAM_BOT_TOKEN.length > 14 
    ? `${TELEGRAM_BOT_TOKEN.substring(0, 10)}...${TELEGRAM_BOT_TOKEN.substring(TELEGRAM_BOT_TOKEN.length - 4)}`
    : '***';
  console.log(`[Telegram Service] Bot token loaded: ${masked}`);
} else {
  console.warn('[Telegram Service] TELEGRAM_BOT_TOKEN is not set in environment variables');
}

const sendTelegramMessage = async (chatId, text) => {
  if (!TELEGRAM_BASE_URL) {
    console.warn('Telegram bot token is not configured. Skipping message delivery.');
    return { delivered: false, reason: 'bot_not_configured' };
  }

  if (!chatId) {
    console.warn('Telegram chat ID is missing. Unable to deliver message.');
    return { delivered: false, reason: 'missing_chat_id' };
  }

  try {
    await axios.post(`${TELEGRAM_BASE_URL}/sendMessage`, {
      chat_id: chatId,
      text,
    });
    return { delivered: true };
  } catch (error) {
    console.error('Failed to send Telegram message:', error.message);
    return { delivered: false, reason: 'api_error', details: error.message };
  }
};

const sendPasswordResetCode = async (admin, code, expiresInMinutes = 10) => {
  const chatId = admin.telegramChatId || TELEGRAM_DEFAULT_CHAT_ID;
  const text = [
    `Hi ${admin.username},`,
    '',
    'Here is your password reset code:',
    `🔐 Code: ${code}`,
    '',
    `This code will expire in ${expiresInMinutes} minutes.`,
    '',
    'If you did not request this code, please contact your system administrator immediately.',
  ].join('\n');

  return sendTelegramMessage(chatId, text);
};

module.exports = {
  sendPasswordResetCode,
};

