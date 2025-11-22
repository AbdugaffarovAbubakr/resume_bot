import { Telegraf } from "telegraf";
import dotenv from "dotenv";
import Resume from "../models/Resume.js";
import { steps } from "./steps.js";
import { generatePDF } from "../services/pdfService.js";
import fs from "fs";

dotenv.config();

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start(async (ctx) => {
  await Resume.deleteOne({ chatId: ctx.chat.id });

  await Resume.create({ chatId: ctx.chat.id });

  ctx.reply("Assalomu alaykum! Keling, resume yaratamiz.");
  ctx.reply(steps[0]);
});

bot.on("text", async (ctx) => {
  const chatId = ctx.chat.id;
  const user = await Resume.findOne({ chatId });

  if (!user) return ctx.reply("Xatolik. /start bosing.");

  const step = user.currentStep;

  const fields = [
    "fullName",
    "position",
    "email",
    "phone",
    "skills",
    "experience",
    "education",
    "certificates",
    "languages",
    "additional",
  ];

  user[fields[step]] = ctx.message.text;

  if (step + 1 >= steps.length) {
    await user.save();

    ctx.reply("🔥 Ma'lumotlar qabul qilindi! PDF tayyorlanmoqda...");

    const filePath = `./output/resume_${chatId}.pdf`;

    await generatePDF(user, filePath);

    await ctx.replyWithDocument({ source: filePath });

    return ctx.reply("🎉 Tayyor! Agar xohlasangiz yana /start bosing.");
  }

  user.currentStep += 1;
  await user.save();

  ctx.reply(steps[step + 1]);
});

bot.launch();
