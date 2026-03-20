"use client";
import { useState, useEffect } from 'react';
import { getLLMConfig, saveLLMConfig, AppLLMConfig, LLMConfig, DEFAULT_CONFIGS } from '../services/llm';

export default function SettingsPanel({ onClose }: { onClose: () => void }) {
  const [config, setConfig] = useState<AppLLMConfig>({
    default: { provider: 'deepseek', apiKey: '', baseUrl: 'https://api.deepseek.com/v1', model: 'deepseek-chat' },
    useOverrides: false,
    overrides: {}
  });
  const [activeTab, setActiveTab] = useState<string>('default');

  useEffect(() => {
    setConfig(getLLMConfig());
  }, []);

  const getCurrentTabConfig = (): LLMConfig => {
    if (activeTab === 'default') return config.default;
    return config.overrides[activeTab] || { provider: 'deepseek', apiKey: '', baseUrl: '', model: '' };
  };

  const updateCurrentTabConfig = (updates: Partial<LLMConfig>) => {
    if (activeTab === 'default') {
      setConfig(prev => ({ ...prev, default: { ...prev.default, ...updates } }));
    } else {
      setConfig(prev => ({
        ...prev,
        overrides: {
          ...prev.overrides,
          [activeTab]: { ...(prev.overrides[activeTab] || prev.default), ...updates }
        }
      }));
    }
  };

  const handleProviderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const provider = e.target.value as LLMConfig['provider'];
    if (provider !== 'custom') {
      updateCurrentTabConfig({
        provider,
        baseUrl: DEFAULT_CONFIGS[provider]?.baseUrl || '',
        model: DEFAULT_CONFIGS[provider]?.model || ''
      });
    } else {
      updateCurrentTabConfig({ provider });
    }
  };

  const save = () => {
    saveLLMConfig(config);
    onClose();
  };

  const currentLLM = getCurrentTabConfig();

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 w-[600px] max-w-full shadow-2xl flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center mb-4 border-b border-slate-700 pb-4">
          <h2 className="text-xl font-bold text-white">大模型 (LLM) API 配置</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white font-bold text-2xl leading-none">&times;</button>
        </div>

        <div className="mb-4">
          <label className="flex items-center gap-2 cursor-pointer text-indigo-400 font-bold bg-indigo-900/20 p-3 rounded-lg border border-indigo-500/30">
            <input 
              type="checkbox" 
              checked={config.useOverrides} 
              onChange={e => setConfig({...config, useOverrides: e.target.checked})}
              className="w-4 h-4 rounded accent-indigo-500"
            />
            开启千人千面：为不同身份单独指定大模型 (例如让狼人用更聪明的模型)
          </label>
        </div>

        {config.useOverrides && (
          <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
            {['default', 'WOLF', 'SEER', 'WITCH', 'HUNTER', 'VILLAGER'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${
                  activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {tab === 'default' ? '全局默认' : tab}
              </button>
            ))}
          </div>
        )}

        <div className="space-y-4 overflow-y-auto flex-1 pr-2 custom-scrollbar">
          <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700">
            <h3 className="text-slate-200 font-bold mb-4 flex items-center gap-2">
              正在配置: <span className="text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">{activeTab === 'default' ? '全局默认' : activeTab}</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">接口提供商</label>
                <select 
                  value={currentLLM.provider} 
                  onChange={handleProviderChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option value="deepseek">DeepSeek 官方</option>
                  <option value="glm">智谱 GLM (glm-4-flash 免费)</option>
                  <option value="gemini">Google Gemini (推荐: gemini-3.1-pro-preview)</option>
                  <option value="siliconflow">硅基流动 (内置免费 Qwen/DeepSeek)</option>
                  <option value="groq">Groq (免费极速 Llama3)</option>
                  <option value="openrouter">OpenRouter (多模型聚合)</option>
                  <option value="custom">自定义 (Custom OpenAI Format)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">API Key</label>
                <input 
                  type="password" 
                  value={currentLLM.apiKey}
                  onChange={(e) => updateCurrentTabConfig({ apiKey: e.target.value })}
                  placeholder="sk-..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Base URL</label>
                <input 
                  type="text" 
                  value={currentLLM.baseUrl}
                  onChange={(e) => updateCurrentTabConfig({ baseUrl: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">模型名称 (Model ID)</label>
                <input 
                  type="text" 
                  value={currentLLM.model}
                  onChange={(e) => updateCurrentTabConfig({ model: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-700 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 transition-colors">取消</button>
          <button onClick={save} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium shadow-lg shadow-indigo-600/20 transition-all">保存全部配置</button>
        </div>
      </div>
    </div>
  );
}
