const API_URL = 'https://api.deepseek.com/chat/completions'

export async function callAI(messages) {
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY

  if (!apiKey) {
    throw new Error('缺少 VITE_DEEPSEEK_API_KEY，请在 demo/.env.local 中配置')
  }

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages,
      temperature: 0.7,
      response_format: { type: 'json_object' },
    }),
  })

  if (!res.ok) {
    throw new Error(`DeepSeek API 请求失败：${res.status}`)
  }

  const data = await res.json()
  return JSON.parse(data.choices[0].message.content)
}
