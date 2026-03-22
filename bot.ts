import { Client, GatewayIntentBits } from 'discord.js';

const TOKEN = process.env.DISCORD_BOT_TOKEN;
const SENRYU_BOT_ID = process.env.SENRYU_BOT_ID;
const TARGET_CHANNEL_ID = process.env.TARGET_CHANNEL_ID;

if (!TOKEN) throw new Error('DISCORD_BOT_TOKEN が設定されていません。');
if (!SENRYU_BOT_ID) throw new Error('SENRYU_BOT_ID が設定されていません。');
if (!TARGET_CHANNEL_ID) throw new Error('TARGET_CHANNEL_ID が設定されていません。');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once('clientReady', () => {
  console.log(`準備完了！${client.user?.tag} として転送を開始します。`);
});

client.on('messageCreate', (message) => {
  if (message.author.id === SENRYU_BOT_ID) {
    const channel = client.channels.cache.get(TARGET_CHANNEL_ID!);
    if (channel && channel.isTextBased()) {
      const cleaned = message.content.replace(/川柳を検出しました！\n?/g, '').trim();
      const messageLink = `https://discord.com/channels/${message.guild?.id}/${message.channel.id}/${message.id}`;
      channel.send(`${cleaned}\n${messageLink}`);
    }
  }
});

client.login(TOKEN);
