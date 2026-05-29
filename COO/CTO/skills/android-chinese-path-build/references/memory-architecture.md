# 记忆系统架构与数据流

## 整体数据流
```
用户语音/文字输入
       │
       ▼
LlmClient.requestReply(userText)
       │
       ├─ 1. MemoryManager.buildMessages(systemPrompt)
       │     │
       │     ├─ [system] PersonaManager.buildSystemPrompt()
       │     │   (人设: 姓名、定位、爱好、特质、说话风格)
       │     │
       │     ├─ [system] 长期记忆块
       │     │   "以下是你记住的关于用户的重要信息..."
       │     │   1. 记忆摘要A
       │     │   2. 记忆摘要B
       │     │   (按 importance DESC 取 Top 10)
       │     │
       │     └─ [user/assistant] 最近对话
       │         (按 turnIndex ASC 取最近 20 条)
       │
       ├─ 2. POST → OpenAI-compatible API
       │     model, messages, temperature=0.7, max_tokens=1024
       │
       ├─ 3. MemoryManager.saveTurn(userText, reply)
       │     (turnIndex++，写入两条记录)
       │
       └─ 4. callback.onSuccess(reply)
```

## 依赖注入链
```
AppContainer.init(context)
       │
       ├─ PersonaManager(context)
       │   └─ assets/persona/default_persona.json
       │
       ├─ MemoryManager(context)
       │   └─ Room: digital-life.db
       │
       └─ LlmClient(personaManager, memoryManager)
```

## 清理策略
- 对话: 7天前的自动清理 (cleanupOldConversations)
- 记忆: importance < 0.2 且 30天前的自动清理 (cleanupLowImportanceMemories)
- 数据库: fallbackToDestructiveMigration (版本升级时重建)

## 未来扩展方向
1. LLM 驱动的记忆提取——每 N 轮对话后调用 LLM 总结关键信息
2. 向量嵌入检索——替换关键词搜索为 embedding similarity
3. 情绪记忆——记忆带情绪标签，影响回复语气
4. 跨会话记忆——支持多话题/多场景记忆分区
