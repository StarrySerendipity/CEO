---
name: mobile-digital-life-android
description: "移动端数字生命 Android 应用构建技能——基于 PIXI.js + pixi-live2d-display + Android WebView 的 Live2D 虚拟伴侣应用。支持 emo猫猫模型、情感系统、唇形同步、聊天交互。"
version: 1.0
---

# 移动端数字生命 Android 应用

## 项目概述
基于 Live2D Cubism SDK 的安卓原生数字伴侣应用，通过 WebView + WebGL 渲染 Live2D 模型。

## 技术栈
- **前端渲染**: PIXI.js v7 + pixi-live2d-display v0.4.0
- **Live2D 核心**: Cubism SDK for Web 5 (live2dcubismcore.min.js)
- **构建工具**: Vite 6.x + TypeScript
- **安卓壳**: Kotlin + WebView + WebGL
- **构建系统**: Gradle 8.x + AGP 8.x

## 项目路径
- 项目根目录: `D:\N.E.K.O自强之路\2026.05.28\移动端数字生命\outputs\`
- 源码: `outputs/src/main.ts`
- 安卓项目: `outputs/android/`
- 模型资源: `outputs/public/models/emo/`

## 构建流程

### 1. 安装依赖
```bash
cd outputs
npm install
```

### 2. 构建 Web 应用
```bash
npm run build
```

### 3. 修复脚本加载顺序（关键！）
构建后必须修复 `dist/index.html` 中的脚本加载顺序：
- Cubism Core 必须在主脚本之前加载
- 将 `<script src="./live2dcubismcore.min.js">` 移到 `<script type="module" ...>` 之前

### 4. 复制资源到 Android
```bash
rm -rf android/app/src/main/assets/www
mkdir -p android/app/src/main/assets/www
cp -r dist/* android/app/src/main/assets/www/
```

### 5. 构建 Android APK
```bash
cd android
export ANDROID_HOME="C:/Users/Yanfq/AppData/Local/Android/Sdk"
./gradlew assembleDebug
```

### 6. 安装到手机
```bash
# 使用完整路径的 adb
"C:/Users/Yanfq/AppData/Local/Android/Sdk/platform-tools/adb.exe" install -r app/build/outputs/apk/debug/app-debug.apk

# 启动应用（注意 debug 后缀）
"C:/Users/Yanfq/AppData/Local/Android/Sdk/platform-tools/adb.exe" shell am start -n com.neko.digitallife.debug/com.neko.digitallife.MainActivity
```

## 关键 Pitfalls

### 1. Cubism Core 加载顺序（P0 崩溃修复）
**问题**: 模型加载卡住，一直显示"正在唤醒数字生命..."
**根因**: pixi-live2d-display 依赖 Cubism Core，但主脚本先于 Cubism Core 加载
**修复**: 确保 `live2dcubismcore.min.js` 在主 JS 文件之前加载

### 2. Android debug 包名后缀
**问题**: `adb shell am start` 报错 "Activity class does not exist"
**根因**: debug 构建自动添加 `.debug` 后缀到 applicationId
**修复**: 使用 `com.neko.digitallife.debug/com.neko.digitallife.MainActivity` 启动

### 3. Gradle 中文路径检查
**问题**: 构建失败 "project path contains non-ASCII characters"
**修复**: 在 `gradle.properties` 添加 `android.overridePathCheck=true`

### 4. Adaptive Icon 版本要求
**问题**: `<adaptive-icon>` 元素需要 SDK 26+
**修复**: 将 `ic_launcher.xml` 放在 `mipmap-anydpi-v26/` 目录，密度目录放 PNG

### 5. Gradle Wrapper 缺失
**问题**: `gradle-wrapper.jar` 不存在导致下载失败
**修复**: 从其他项目复制或使用本地已缓存的 Gradle 版本

## 模型配置

### emo猫猫模型
- 路径: `models/emo/豪华套餐猫猫.model3.json`
- 贴图: 12 张 4096px PNG
- 表情: 60+ 个 .exp3.json 文件
- 动作: 3 个 .motion3.json 文件（待机、变身、打瞌睡）
- 物理: 豪华套餐猫猫.physics3.json

### 情感映射
```typescript
const EMOTION_MAP = {
  happy:     ['表情-花花.exp3.json', '表情-钱钱.exp3.json'],
  sad:       ['表情-泪汪汪.exp3.json', '表情-流泪.exp3.json'],
  angry:     ['表情-生气.exp3.json', '表情-怨气.exp3.json'],
  surprised: ['表情-？.exp3.json', '表情-流汗.exp3.json'],
  love:      ['表情-脸红.exp3.json', '举牌-喜欢你.exp3.json'],
  neutral:   ['expression2.exp3.json'],
};
```

## 一键构建脚本

### Windows (build-android.bat)
```batch
@echo off
cd /d "%~dp0"

echo === Step 1: Build web app ===
call npm run build
if errorlevel 1 exit /b 1

echo === Step 2: Fix script order in dist/index.html ===
:: 手动或脚本修复 Cubism Core 加载顺序

echo === Step 3: Copy to Android ===
if exist "android\app\src\main\assets\www" rmdir /s /q "android\app\src\main\assets\www"
mkdir "android\app\src\main\assets\www"
xcopy /s /e /y "dist\*" "android\app\src\main\assets\www\"

echo === Step 4: Build APK ===
cd android
set ANDROID_HOME=C:\Users\%USERNAME%\AppData\Local\Android\Sdk
call gradlew assembleDebug

echo === Step 5: Install ===
"%ANDROID_HOME%\platform-tools\adb.exe" install -r app\build\outputs\apk\debug\app-debug.apk
"%ANDROID_HOME%\platform-tools\adb.exe" shell am start -n com.neko.digitallife.debug/com.neko.digitallife.MainActivity
```

## 开发调试

### 浏览器预览
```bash
cd outputs
npm run dev
# 访问 http://localhost:3000
```

### 查看手机日志
```bash
"C:/Users/Yanfq/AppData/Local/Android/Sdk/platform-tools/adb.exe" logcat | grep -i "neko\|live2d\|error"
```

## 文件结构
```
outputs/
├── index.html              # Web 入口
├── package.json            # Node.js 配置
├── vite.config.ts          # Vite 构建配置
├── tsconfig.json           # TypeScript 配置
├── src/
│   └── main.ts             # 主脚本（PIXI + Live2D + 聊天）
├── public/
│   ├── live2dcubismcore.min.js  # Cubism 核心（必须）
│   └── models/emo/        # emo猫猫模型文件
└── android/
    ├── build.gradle        # 根 Gradle
    ├── gradle.properties   # 含 android.overridePathCheck=true
    └── app/
        ├── build.gradle    # 应用 Gradle
        └── src/main/
            ├── AndroidManifest.xml
            ├── java/com/neko/digitallife/
            │   ├── MainActivity.kt
            │   └── WebBridge.kt
            └── assets/www/   # Web 构建产物
```
