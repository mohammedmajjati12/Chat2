import { Mistral } from '@mistralai/mistralai';

export default async function handler(req, res) {
  const { messages } = req.body;

  const client = new Mistral({
    apiKey: process.env.MISTRAL_API_KEY,
  });

  try {
    const response = await client.chat.complete({
      model: "mistral-small-latest",
      messages,
    });

    res.status(200).json({
      reply: response.choices[0].message.content,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}