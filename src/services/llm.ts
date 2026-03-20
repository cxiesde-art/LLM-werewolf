export interface LLMConfig {
  provider: 'deepseek' | 'groq' | 'openrouter' | 'glm' | 'gemini' | 'siliconflow' | 'custom';
  apiKey: string;
  baseUrl: string;
  model: string;
}

export interface AppLLMConfig {
  default: LLMConfig;
  useOverrides: boolean;
  overrides: Partial<Record<string, LLMConfig>>;
}

export const DEFAULT_CONFIGS: Record<string, Partial<LLMConfig>> = {
  deepseek: { baseUrl: 'https://api.deepseek.com/v1', model: 'deepseek-chat' },
  groq: { baseUrl: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile' },
  openrouter: { baseUrl: 'https://openrouter.ai/api/v1', model: 'meta-llama/llama-3.1-8b-instruct:free' },
  glm: { baseUrl: 'https://open.bigmodel.cn/api/paas/v4', model: 'glm-4-flash' },
  gemini: { baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', model: 'gemini-3.1-pro-preview' },
  siliconflow: { baseUrl: 'https://api.siliconflow.cn/v1', model: 'deepseek-ai/DeepSeek-V3' },
};

const BASE_DEFAULT: LLMConfig = { provider: 'deepseek', apiKey: '', baseUrl: 'https://api.deepseek.com/v1', model: 'deepseek-chat' };

export function getLLMConfig(): AppLLMConfig {
  if (typeof window === 'undefined') {
    return { default: BASE_DEFAULT, useOverrides: false, overrides: {} };
  }
  
  try {
    const stored = localStorage.getItem('werewolf_app_llm_config');
    if (stored) {
      return JSON.parse(stored);
    }
    const oldStored = localStorage.getItem('werewolf_llm_config');
    if (oldStored) {
       return { default: JSON.parse(oldStored), useOverrides: false, overrides: {} };
    }
  } catch (e) {
    console.error("Failed to parse stored LLM config", e);
  }
  
  return { default: BASE_DEFAULT, useOverrides: false, overrides: {} };
}

export function saveLLMConfig(config: AppLLMConfig) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('werewolf_app_llm_config', JSON.stringify(config));
  }
}

export async function generateAgentAction<T>(
  systemPrompt: string,
  userPrompt: string,
  role?: string,
  retries = 2
): Promise<T | null> {
  const appConfig = getLLMConfig();
  
  const config = (appConfig.useOverrides && role && appConfig.overrides[role]) 
    ? appConfig.overrides[role]! 
    : appConfig.default;
  
  if (!config.apiKey) {
    const msg = `[${role || 'System'}] 未配置 API Key，请点击右上角设置图标进行配置。`;
    console.warn(msg);
    if (typeof window !== 'undefined') window.alert(msg);
    return null;
  }

  const safeSystemPrompt = systemPrompt + "\n\nCRITICAL: You MUST output ONLY valid JSON. No markdown, no conversational text. Return ONLY a JSON object.";

  let baseUrl = config.baseUrl.trim();
  if (baseUrl.endsWith('/chat/completions')) {
    baseUrl = baseUrl.slice(0, -17);
  }
  if (baseUrl.endsWith('/')) {
    baseUrl = baseUrl.slice(0, -1);
  }
  const endpoint = `${baseUrl}/chat/completions`;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      console.log(`[LLM Router] Routing ${role || 'System'} to ${config.provider} (${config.model}) via proxy`);
      
      const res = await fetch('/api/llm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          endpoint,
          apiKey: config.apiKey,
          model: config.model,
          messages: [
            { role: 'system', content: safeSystemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.7
        })
      });

      if (!res.ok) {
        if (res.status === 429 && attempt < retries) {
          const waitTime = 2000 * Math.pow(2, attempt); 
          console.warn(`Rate limit hit (429). Retrying in ${waitTime}ms...`);
          await new Promise(resolve => setTimeout(resolve, waitTime));
          continue;
        }
        
        const errorData = await res.json().catch(() => ({}));
        const errMsg = errorData.error || `API Error ${res.status}`;
        
        const isAuthError = res.status === 401 || res.status === 403;
        if (isAuthError) {
          attempt = retries;
        }
        throw new Error(errMsg);
      }

      const data = await res.json();
      const content = data.choices[0].message.content.trim();
      
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      const cleanContent = jsonMatch ? jsonMatch[0] : content;
      return JSON.parse(cleanContent) as T;
      
    } catch (error) {
      console.error(`LLM call failed (attempt ${attempt + 1}/${retries + 1}):`, error);
      if (attempt === retries) {
        if (typeof window !== 'undefined') {
          window.alert(`[${role || 'System'}] AI 请求失败: ${error instanceof Error ? error.message : '未知错误'}`);
        }
        return null;
      }
    }
  }
  
  return null;
}
