---
name: "video-editing-preferences"
description: "User's video editing preferences learned from experience. Invoke when user asks to edit videos, create montages, or process game footage. Remember: long continuous clips, keep audio, high quality, multiple formats."
---

# 用户视频剪辑偏好

## 用户信息

- **用户语言**: 中文
- **操作系统**: Windows
- **主要用途**: 自媒体视频剪辑（游戏为主）
- **素材位置**: `D:\自媒体赛道\原素材\`
- **输出位置**: `D:\自媒体赛道\输出视频\`

## 成功 vs 失败经验总结

### ❌ 失败经验（OpenCV方案）

**问题**:
1. **片段太碎** - 切成8个10-20秒的碎片，看起来像预告片而不是完整内容
2. **没有声音** - OpenCV只处理图像帧，完全丢失音频
3. **画质差** - 使用mp4v编码器，输出质量低
4. **理解偏差** - 以为是做"精彩集锦"所以切碎，但用户要的是连贯内容

**教训**: 不要用OpenCV做视频剪辑，它不支持音频！

### ✅ 成功经验（MoviePy方案）

**正确做法**:
1. **长片段** - 选择45-60秒的连续片段，不是碎片
2. **保留音频** - 使用MoviePy完整保留原始音频
3. **高质量编码** - libx264视频 + aac音频
4. **多格式输出** - 同时生成竖屏(9:16)和横屏(16:9)两个版本
5. **连贯体验** - 用户要看到的是"完整的游戏内容"，不是碎片化的集锦

**关键参数**:
```python
from moviepy.editor import VideoFileClip, concatenate_videoclips

# 加载片段（每个45-60秒）
clip = VideoFileClip(path).subclip(start, end)

# 拼接
final = concatenate_videoclips(clips, method="compose")

# 高质量导出
final.write_videofile(
    path,
    codec='libx264',
    audio_codec='aac',
    preset='medium',
    bitrate='8000k',
    fps=30
)

# 竖屏裁切（中心裁切9:16）
w, h = final.size
new_w = int(h * 9/16)
x1 = (w - new_w) // 2
vertical = final.crop(x1=x1, width=new_w).resize(height=1280)
```

## 用户偏好总结

### 视频风格
- **不要**：碎片化的精彩集锦/预告片
- **要**：连贯的长片段，让观众看到完整的游戏内容
- **片段长度**：每个片段45-60秒，总时长3-5分钟
- **片段数量**：3-5个片段即可，不要太碎

### 技术要求
- **必须保留音频** - 这是硬性要求
- **高质量输出** - bitrate >= 8000k
- **多格式适配** - 同时输出竖屏和横屏
- **编码格式** - libx264 + aac

### 内容理解
- 用户做的是自媒体内容，需要能在各平台发布
- 游戏类视频需要保留原始声音（BGM、音效、角色语音）
- 观众喜欢看连贯的游戏过程，不是碎片化的"精彩瞬间"

### 发布平台适配
- **竖屏 (9:16)**: 抖音、小红书、TikTok、快手、视频号
- **横屏 (16:9)**: B站、YouTube、西瓜视频、爱奇艺

## 工作流程

当用户说"帮我剪个视频"时：

1. **确认素材** - 检查素材文件夹中的视频文件
2. **分析素材** - 读取每个视频的时长、分辨率、帧率
3. **选择长片段** - 每个视频选择45-60秒的连续片段
4. **使用MoviePy** - 不要用OpenCV（不支持音频）
5. **保留音频** - 确保所有原始音频都保留
6. **输出双格式** - 竖屏+横屏两个版本
7. **高质量编码** - libx264 + aac, bitrate 8000k

## 记忆点

> "片段不要太碎，要连贯的长内容，必须有声音！"

## 相关技能

- `video-editing` - 专业视频剪辑工作流
- `beat-sync-video-editing` - 音乐节拍剪辑
- `social-media-automation` - 自媒体发布
- `ai-image-generation` - 封面图生成
