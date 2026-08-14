import { callAI } from './deepseekClient'
import { SYSTEM_ARCHIVE, SYSTEM_CARD, SYSTEM_MORE_VARIABLES, SYSTEM_PARSE, SYSTEM_RESULT } from './prompts'

export async function parseEvent(inputText) {
  return callAI([
    { role: 'system', content: SYSTEM_PARSE },
    { role: 'user', content: inputText },
  ])
}

export async function generateVariableCard(variable, choices) {
  const choiceSummary = choices.map(choice => `${choice.variable}: ${choice.choice}`).join('; ')

  return callAI([
    { role: 'system', content: SYSTEM_CARD },
    {
      role: 'user',
      content: `变量：${variable.content}\n类别：${variable.category}\n用户之前的选择摘要：${choiceSummary || '无'}`,
    },
  ])
}

export async function generateMoreVariables(inputText, parseResult, choices, extraConcern = '') {
  const existingVars = parseResult.variables.map(variable => variable.content).join('、')
  const choiceSummary = choices.map(choice => `${choice.variable}: ${choice.choice}`).join('; ')

  return callAI([
    { role: 'system', content: SYSTEM_MORE_VARIABLES },
    {
      role: 'user',
      content: `原始事件：${inputText}\n\n已有变量（不要重复）：${existingVars}\n\n用户选择与补充信息：${choiceSummary || '无'}\n\n用户新补充的担心：${extraConcern || '无'}\n\n请从用户选择或新补充担心中识别是否出现新的可分析信息点，并据此补充新的变量。`,
    },
  ])
}

export async function generateArchiveResult(parseResult, choices) {
  return callAI([
    { role: 'system', content: SYSTEM_ARCHIVE },
    {
      role: 'user',
      content: `核心恐惧：${parseResult.core_fear}\n焦虑驱动力：${parseResult.fear_driver}\n变量选择路径：\n${choices.map(choice => `- ${choice.variable} → ${choice.choice}`).join('\n')}`,
    },
  ])
}

export async function generateTarotResult(parseResult, choices) {
  return callAI([
    { role: 'system', content: SYSTEM_RESULT },
    {
      role: 'user',
      content: `核心恐惧：${parseResult.core_fear}\n变量选择路径：\n${choices.map(choice => `- ${choice.variable} → ${choice.choice}`).join('\n')}`,
    },
  ])
}
