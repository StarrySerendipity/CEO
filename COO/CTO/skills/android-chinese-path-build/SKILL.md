---
name: android-chinese-path-build
description: "Android数字生命应用开发技能——为荣耀90手机构建Live2D虚拟形象+摄像头+语音交互+记忆系统的完整Android应用。使用Kotlin+Compose+Cubism SDK+Room+CameraX。"
version: 3.0
---

# Android 数字生命应用开发

## 项目概述
为荣耀90安卓手机开发数字生命应用，包含Live2D虚拟形象、摄像头实景背景、语音交互、记忆系统、人设系统。

## 项目路径
- Windows: `D:\xixuexinyuan\DigitalLife`
- WSL: `/mnt/d/xixuexinyuan/DigitalLife`
- Live2D模型: `D:\xixuexinyuan\DigitalLife\app\src\main\assets\xixuexinyuan\` (昔涟模型)
- Cubism SDK: `D:\xixuexinyuan\DigitalLife\CubismSdkForJava-5-r.4.1\`

## 技术栈
- Kotlin + Jetpack Compose
- MinSDK 28, TargetSDK 35
- Live2D Cubism SDK for Java 5-r.4.1
- CameraX 1.4.1
- Room (记忆数据库)
- Android SpeechRecognizer + TextToSpeech
- OpenAI-compatible LLM API (via OkHttp + SSE)

## 架构
- MVVM + Clean Architecture
- 包结构: `com.digitallife`
  - `ui/` — Compose UI (screens, components, theme)
  - `live2d/` — Live2D渲染
  - `camera/` — CameraX
  - `voice/` — STT/TTS
  - `ai/` — LlmClient (OpenAI-compatible)
  - `memory/` — Room数据库 + 记忆管理
  - `persona/` — 人设系统 (JSON配置)
  - `di/` — 依赖注入

## 开发阶段
| 阶段 | 内容 | 状态 |
|------|------|------|
| 0 | 环境准备 | ✅ |
| 1 | 项目骨架 | ✅ |
| 2 | Live2D渲染 | ✅ (透明叠加修复) |
| 3 | CameraX背景 | ✅ (实时取景) |
| 4 | STT→LLM→TTS语音闭环 | ✅ (线程安全修复) |
| 5 | 记忆系统+人设注入 | ✅ |
| 6 | 系统整合与优化 | ✅ (v3.0全面修复) |
| 7 | 打包上线 | ✅ (全自动安装) |

## 当前架构说明
- MainActivity 使用三层叠加：Camera预览 → Live2D GLSurfaceView(透明) → Compose UI
- LlmClient 通过 OkHttp + SSE 调用 OpenAI-compatible API，支持图片上传
- PersonaManager 从 `assets/persona/default_persona.json` 加载人设
- BuildConfig 注入 LLM_API_KEY, LLM_BASE_URL, LLM_MODEL
- VoiceInteractionManager 使用 Handler(Looper.getMainLooper()) 确保线程安全

## 关键注意事项
- 项目在WSL2中通过 /mnt/d/ 访问Windows文件系统
- Cubism SDK的framework通过相对路径 `../CubismSdkForJava-5-r.4.1/Framework/framework` 引用
- Core AAR通过 `../../CubismSdkForJava-5-r.4.1/Core/android/Live2DCubismCore.aar` 引用（从app/目录出发）
- 编译需要在Windows的Android Studio中进行（Gradle不支持WSL路径）
- 中文路径文件名在assets中需要正确处理

## Pitfalls

### Live2D 模型发现机制（P0 崩溃修复）
- `LAppLive2DManager.setUpModel()` 扫描 `assets/` 根目录下的每个子目录
- 对每个子目录 `X`，查找 `X/X.model3.json`（目录名=模型名）
- **正确结构**: `assets/豪华套餐猫猫/豪华套餐猫猫.model3.json`
- **错误结构**: `assets/xixuexinyuan/豪华套餐猫猫.model3.json` → 找不到模型 → IndexOutOfBoundsException 崩溃
- 原因: 模型文件夹名必须与 model3.json 文件名相同（不含扩展名）

### Live2D 透明渲染修复（v3.0）
- **问题**: Live2D模型不显示，屏幕有白色横条
- **根因**: GLSurfaceView背景不透明，glClearColor未设为透明
- **修复**:
  1. `LAppView.java`: `GLES20.glClearColor(0.0f, 0.0f, 0.0f, 0.0f)` — 透明清屏
  2. `LAppView.java`: 移除背景sprite渲染
  3. `LAppDelegate.java`: `glClearColor` 设为 `(0,0,0,0)`
  4. `MainActivity.kt`: GLSurfaceView使用 `RGBA8888` EGL配置
  5. `MainActivity.kt`: 移除 `GL_COLOR_BUFFER_BIT` 清除

### 语音交互线程安全修复（v3.0）
- **问题**: 一开语音整个画面卡住然后闪退
- **根因**: SpeechRecognizer操作在非主线程执行
- **修复**: `VoiceInteractionManager.kt` 中所有STT/TTS操作包装在 `Handler(Looper.getMainLooper())` 中
- 所有回调添加 try-catch 防止崩溃
- 添加音量控制避免回声

### Room + KSP 插件配置
- Room 需要 KSP（不是 kapt）来做注解处理
- KSP 插件必须同时出现在 **两个** build.gradle.kts 中：
  - 根目录: `id("com.google.devtools.ksp") version "2.0.21-1.0.27" apply false`
  - app: `id("com.google.devtools.ksp")`
- KSP 版本必须与 Kotlin 版本严格匹配（如 Kotlin 2.0.21 → KSP 2.0.21-x.x.x）
- Room 依赖用 `ksp()` 而不是 `implementation()` 来引入 compiler

### LlmClient 多轮对话 + 图片上传
- 不要手动拼接 conversation history 字符串——构建 `List<ConversationMessage>` 传给 API
- 记忆保存失败不应阻断 LLM 回复（catch and ignore）
- `kotlinx.coroutines.runBlocking` 在 executor 线程中是可接受的，因为 executor 是单线程
- 图片上传使用 Base64 编码，JPEG 压缩率 85%
- SSE 流式响应使用 OkHttp Eventsource

### Cubism SDK 委托模式 → 自定义模式（v3.0）
- **旧**: `MainActivity` 继承 `com.live2d.demo.full.MainActivity()`，所有 Live2D/OpenGL 逻辑由 SDK demo 处理
- **新**: MainActivity 自己管理三层叠加（Camera→Live2D→Compose）
- `LAppDelegate.onStart()` 必须在 `onCreate()` 中调用，在 GLSurfaceView 创建之前
- `LAppDelegate.onResume()` 需要手动添加
- `LAppDelegate.getView()` getter 需要手动添加

### 依赖注入
- AppContainer 是手动 DI 单例，不是 Hilt/Koin
- 初始化顺序: Context → PersonaManager → MemoryManager → LlmClient
- 必须在 `init(context)` 之后才能使用 `AppContainer.llmClient` 等
- Java 中访问: `AppContainer.INSTANCE.getLlmClient()`
- `AppContainer.INSTANCE.init(this)` 必须在 `VoiceConversationController` 创建之前调用

### Gradle 构建路径
- `app/build.gradle.kts` 中 Core AAR 路径相对于 `app/` 目录，需用 `../../CubismSdkForJava-5-r.4.1/Core/android/Live2DCubismCore.aar`
- `settings.gradle.kts` 中 framework 路径相对于根项目目录 `digital-life/`，用 `../CubismSdkForJava-5-r.4.1/Framework/framework` 是正确的
- Cubism SDK 的 `PROP_COMPILE_SDK_VERSION` 等属性需要在根项目的 `gradle.properties` 中定义（Gradle 不会自动读取子项目父目录的 properties）

### Java-Kotlin 互操作
- `VoiceConversationController.java` 中 `textToSpeech` 字段不能声明为 `final`（在 lambda 中引用时尚未完成赋值）
- 从 Java 调用 Kotlin `object` 单例: `AppContainer.INSTANCE.getXxx()`

### 线程安全
- TTS (`textToSpeech.speak()`) 必须在主线程调用
- LLM 回调在 executor 后台线程，需要用 `Handler(Looper.getMainLooper()).post()` 包装 TTS 调用
- `LAppDelegate.run()` 中 `activity.finishAndRemoveTask()` 是 UI 操作，需用 `activity.runOnUiThread()` 包装
- **SpeechRecognizer 所有操作必须在主线程**（v3.0 关键修复）

### APK 文件锁问题
- Windows 下旧 APK 可能被进程锁定，导致 `packageDebug` 任务失败
- 解决方案: 使用 `-PbuildDir=app/build2` 构建到替代目录
- 后续构建命令: `gradle assembleDebug --no-daemon -PbuildDir=app/build2`

### 使用系统已缓存的 Gradle 构建（无需下载 wrapper）
- 系统已有 Gradle 9.0.0 缓存: `C:\Users\Yanfq\.gradle\wrapper\dists\gradle-9.0.0-bin\`
- 可直接用 `gradle.bat assembleDebug --no-daemon` 构建
- 需设置 `JAVA_HOME=C:\Program Files\Java\jdk-21.0.11`（v3.0 更新）
- 通过批处理文件调用可避免 WSL UNC 路径问题

### 模型交互
- HitAreas 需要在 model3.json 的 FileReferences 中定义，否则点击检测永远返回 false
- MotionGroup.TAP_BODY 需要映射到模型实际有的动作组（如 `surprised`），否则动作播放静默失败
- 生产环境应关闭 `DEBUG_LOG_ENABLE` 和 `cubismLoggingLevel`（设为 `LogLevel.OFF`）

### 全自动安装脚本（v3.0 新增）
**重要：直接弹窗安装，无需用户手动找文件**
```batch
@echo off
chcp 65001 >nul
echo ==========================================
echo 数字生命APP - 全自动安装脚本
echo ==========================================

:: 检查ADB
where adb >nul 2>nul
if %errorlevel% neq 0 (
    set "ADB=C:\Users\%USERNAME%\AppData\Local\Android\Sdk\platform-tools\adb.exe"
) else (
    set "ADB=adb"
)

echo [1/3] 等待设备连接...
:wait_device
%ADB% devices | findstr "device$" >nul
if %errorlevel% neq 0 (
    echo 请连接手机并开启USB调试...
    timeout /t 2 /nobreak >nul
    goto wait_device
)
echo 设备已连接！

echo [2/3] 直接安装APK（弹窗提示）...
%ADB% install -r app\build\outputs\apk\debug\app-debug.apk
if %errorlevel% neq 0 (
    echo 安装失败，请检查是否允许安装未知应用
    pause
    exit /b 1
)

echo [3/3] 启动应用...
%ADB% shell am start -n com.digitallife.app/.MainActivity

echo ==========================================
echo 安装完成！
echo ==========================================
pause
```

**禁止做法（已废弃）**：
- ~~`adb push /sdcard/Download/` 推送文件让用户自己找~~
- ~~让用户手动进入文件管理器点击安装~~

**正确做法**：
- 使用 `adb install -r` 直接安装，手机会弹窗提示用户授权
- 用户只需在手机上点击"安装"即可，无需手动找文件

## 构建与安装命令
```batch
# 设置Java环境（使用Android Studio内置JDK）
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"

# 标准构建
gradle assembleDebug --no-daemon

# 替代目录构建（避免文件锁）
gradle assembleDebug --no-daemon -PbuildDir=app/build2

# 直接安装到设备（弹窗提示用户授权）
adb install -r app/build/outputs/apk/debug/app-debug.apk

# 启动应用
adb shell am start -n com.digitallife.app/.MainActivity
```

**安装流程规范**：
1. 构建完成后，使用 `adb install -r` 直接安装
2. 手机会自动弹窗显示"是否安装此应用？"
3. 用户只需点击"安装"按钮即可
4. 安装完成后自动启动应用
5. **严禁**使用 `adb push` 到Download文件夹让用户手动找文件安装

## 参考文档
- `references/room-implementation.md` — Room 数据库实现细节和文件清单
- `references/memory-architecture.md` — 记忆系统架构与数据流
