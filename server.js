const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');
const app = express();

const token = '8404812041:AAEUlD2T3wei_2lRm0Oi4-O-mNFK_rOC6vY'; // توكن بوتك من @BotFather
const myId = '8133357563'; // آيديك من @userinfobot
const bot = new TelegramBot(token, {polling: true});

app.use(express.json());
app.use(express.static('public')); 

// طلب الدخول
app.post('/api/request', (req, res) => {
    const { email, deviceId } = req.body;
    const msg = `🏴‍☠️ **طلب انضمام لـ JAX**\n📧 البريد: ${email}\n🆔 الآيدي: ${deviceId}`;
    
    const opts = {
        reply_markup: {
            inline_keyboard: [[{ text: '✅ قبول', callback_data: `ok_${deviceId}_${email}` }]]
        }
    };
    bot.sendMessage(myId, msg, { parse_mode: 'Markdown', ...opts });
    res.json({ success: true });
});

// عند ضغطك على قبول
bot.on('callback_query', (query) => {
    const [action, id, email] = query.data.split('_');
    if (action === 'ok') {
        const code = Math.floor(1000 + Math.random() * 9000);
        bot.sendMessage(myId, `✅ تم قبول ${email}\nالكود المولّد: \`${code}\``);
    }
});

app.listen(3000, () => console.log('JAX Pirate Server is Live on 3000'));

