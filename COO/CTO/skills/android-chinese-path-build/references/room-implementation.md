# Room 记忆数据库实现参考

## 文件清单
```
memory/
├── MemoryManager.kt              # 核心 API（saveTurn, buildMessages, getTopMemories）
├── db/
│   ├── AppDatabase.kt            # Room 单例（digital-life.db）
│   ├── entity/
│   │   ├── ConversationEntity.kt # conversations 表
│   │   └── MemoryEntity.kt      # memories 表
│   └── dao/
│       ├── ConversationDao.kt   # getRecent(N), getAfter(turnIndex), deleteOlderThan()
│       └── MemoryDao.kt         # getTopMemories(N), searchByKeyword(), touchUsed()
```

## 依赖配置

根 `build.gradle.kts`:
```kotlin
plugins {
    id("com.google.devtools.ksp") version "2.0.21-1.0.27" apply false
}
```

`app/build.gradle.kts`:
```kotlin
plugins {
    id("com.google.devtools.ksp")
}
dependencies {
    val roomVersion = "2.6.1"
    implementation("androidx.room:room-runtime:$roomVersion")
    implementation("androidx.room:room-ktx:$roomVersion")
    ksp("androidx.room:room-compiler:$roomVersion")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.8.1")
}
```

## 表结构

### conversations
| 列 | 类型 | 说明 |
|---|---|---|
| id | Long (PK, auto) | 主键 |
| turnIndex | Long | 对话轮次编号（一对 user+assistant 共享同一轮次） |
| role | String | "user" 或 "assistant" |
| content | String | 消息文本 |
| createdAt | Long | 时间戳 |

### memories
| 列 | 类型 | 说明 |
|---|---|---|
| id | Long (PK, auto) | 主键 |
| summary | String | 记忆摘要 |
| detail | String | 详情（可选） |
| importance | Float | 0.0~1.0，越高越优先 |
| sourceTurnIndex | Long | 来源对话轮次 |
| createdAt | Long | 创建时间 |
| lastUsedAt | Long | 最后检索时间 |

## 核心 API

```kotlin
// 保存一轮对话
memoryManager.saveTurn(userText, assistantReply)

// 构建完整 LLM 上下文（system + memories + recent history）
val messages = memoryManager.buildMessages(systemPrompt)

// 手动保存记忆
memoryManager.saveMemory("用户喜欢蓝色", importance = 0.8f)

// 检索
val memories = memoryManager.searchMemories("蓝色")
val stats = memoryManager.getStats()
```
