const { Telegraf, Markup } = require('telegraf');
const config = require('./config');

const bot = new Telegraf(config.BOT_TOKEN);

const mainMenu = Markup.inlineKeyboard([
    [Markup.button.callback('🚀 Buat APK', 'menu_create')],
    [Markup.button.callback('📦 APK Saya', 'menu_myapk')],
    [Markup.button.callback('ℹ️ Bantuan', 'menu_help')]
]);

const backMenu = Markup.inlineKeyboard([
    [Markup.button.callback('⬅️ Kembali', 'menu_back')]
]);

// /start - kirim foto + caption + menu utama
bot.start((ctx) => {
    ctx.replyWithPhoto(
        config.WELCOME_PHOTO,
        {
            caption: config.WELCOME_CAPTION,
            parse_mode: 'Markdown',
            ...mainMenu
        }
    ).catch((err) => {
        console.error('Gagal kirim foto:', err.message);
    });
});

// Tombol: Buat APK
bot.action('menu_create', (ctx) => {
    ctx.answerCbQuery();
    ctx.editMessageCaption(
        '🔗 Kirim link website yang mau diubah jadi APK.\n\n' +
        'Contoh: https://situskamu.com',
        { ...backMenu }
    ).catch((err) => { console.error('Gagal edit pesan:', err.message); });
});

// Tombol: APK Saya
bot.action('menu_myapk', (ctx) => {
    ctx.answerCbQuery();
    ctx.editMessageCaption(
        '📦 Belum ada APK yang lo buat.',
        { ...backMenu }
    ).catch((err) => { console.error('Gagal edit pesan:', err.message); });
});

// Tombol: Bantuan
bot.action('menu_help', (ctx) => {
    ctx.answerCbQuery();
    ctx.editMessageCaption(
        'ℹ️ *Cara pakai:*\n' +
        '1. Klik "Buat APK"\n' +
        '2. Kirim link website\n' +
        '3. Tunggu proses build selesai\n' +
        '4. File APK dikirim ke chat ini',
        { parse_mode: 'Markdown', ...backMenu }
    ).catch((err) => { console.error('Gagal edit pesan:', err.message); });
});

// Tombol: Kembali ke menu utama
bot.action('menu_back', (ctx) => {
    ctx.answerCbQuery();
    ctx.editMessageCaption(config.WELCOME_CAPTION, {
        parse_mode: 'Markdown',
        ...mainMenu
    }).catch((err) => { console.error('Gagal edit pesan:', err.message); });
});

bot.catch((err) => {
    console.error('Bot error (tidak crash):', err.message);
});

bot.launch();
console.log('Bot Web2Apk jalan...');

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
