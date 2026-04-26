import fs from "fs";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function run() {
  const prompts = fs.readdirSync("./prompts").sort();

  const nextPrompt = prompts.find(p => !p.startsWith("done-"));
  if (!nextPrompt) return;

  const content = fs.readFileSync(`./prompts/${nextPrompt}`, "utf-8");

  const response = await client.chat.completions.create({
    model: "gpt-5.3",
    messages: [
      { role: "system", content: "You are an AI developer improving a project step-by-step." },
      { role: "user", content }
    ],
  });

  const output = response.choices[0].message.content;

  fs.writeFileSync("./AUTO_CHANGES.md", output);

  fs.renameSync(`./prompts/${nextPrompt}`, `./prompts/done-${nextPrompt}`);
}

run();
