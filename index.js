const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages,
  ],
});

const TOKEN = process.env.DISCORD_TOKEN;
const PUBLIC_CHAT_ID = '1556714861344329799';
const ADS_CHANNEL_ID = '1563548040156155996';

const KEYWORDS = ['reklam', 'reklm'];

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return;
  if (message.channel.id !== PUBLIC_CHAT_ID) return;

  const content = message.content.toLowerCase();
  const matched = KEYWORDS.some((word) => content.includes(word));

  if (!matched) return;

  try {
    const adsLink = `https://discord.com/channels/${message.guild.id}/${ADS_CHANNEL_ID}`;

    await message.author.send(
      `سڵاو ${message.author.username} 👋\n` +
      `تکایە ڕیکلام لە چاتی گشتیدا مەکە؛ ڕیکلامەکان تەنها لە کەناڵی تایبەت بە ڕیکلام دابنێ:\n` +
      `🔗 ${adsLink}`
    );
  } catch (err) {
    console.error(`Could not DM ${message.author.tag}:`, err);
  }
});

client.login(TOKEN);
