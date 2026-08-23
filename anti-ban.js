// YouTube: https://www.youtube.com/@VirBon91
// Discord: https://discord.gg/pSU8D9pDhM
const { SlashCommandBuilder, MessageFlags } = require("discord.js");
const { Database } = require("st.db")
const db = new Database("/Json-db/Bots/protectDB.json")

module.exports = {
    ownersOnly: true,
    data: new SlashCommandBuilder()
        .setName('anti-ban')
        .setDescription('تسطيب نظام الحماية من الباند')
        .addStringOption(Option => Option
            .setName(`status`)
            .setDescription(`الحالة`)
            .setRequired(true)
            .addChoices(
                { name: `On`, value: `on` },
                { name: `Off`, value: `off` }
            ))
        .addIntegerOption(Option => Option
            .setName(`limit`)
            .setDescription(`العدد المسموح في اليوم`)
            .setRequired(true)),
    async execute(interaction) {
        await interaction.deferReply({ flags: [MessageFlags.Ephemeral] })
        try {
            const status = interaction.options.getString(`status`)
            const limit = interaction.options.getInteger(`limit`)
            
            await db.set(`ban_status_${interaction.guild.id}`, status)
            await db.set(`ban_limit_${interaction.guild.id}`, limit)
            await db.set(`ban_users_${interaction.guild.id}`, [])
            
            return interaction.editReply({ content: `**The ban protection system has been successfully set up.\n - Make sure to raise my role to the highest rank on the server.**` })
        } catch (error) {
            console.error(error);
            return interaction.editReply({ content: `**An error occurred while saving settings.**` })
        }
    }
}
// YouTube: https://www.youtube.com/@VirBon91
// Discord: https://discord.gg/pSU8D9pDhM