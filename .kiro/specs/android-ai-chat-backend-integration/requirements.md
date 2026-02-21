# Requirements Document

## Introduction

本需求文档定义了Android应用中AI聊天功能与后端API的集成。目前Android应用已有AI聊天界面（AiChatActivitySafe.kt），但使用的是模拟数据。本功能将集成真实的后端API，实现与Web前端（hy-front-end）相同的AI对话能力，包括流式响应、会话管理、历史消息加载等功能。

## Glossary

- **AI Chat System**: AI聊天系统，提供智能对话和旅行规划建议的功能模块
- **Session ID**: 会话标识符，格式为"用户ID_手机号"，用于标识和管理用户的对话会话
- **Streaming Response**: 流式响应，服务器逐步返回AI生成的内容，而不是等待完整响应
- **Chat History**: 聊天历史，存储在后端数据库中的用户与AI的对话记录
- **Travel Plan**: 旅行计划，AI根据用户需求生成的旅游行程安排
- **Retrofit**: Android平台的HTTP客户端库，用于API调用
- **OkHttp**: HTTP客户端库，Retrofit的底层实现，支持流式响应
- **Coroutine**: Kotlin协程，用于异步编程和流式数据处理

## Requirements

### Requirement 1

**User Story:** 作为Android应用用户，我希望能够与AI助手进行对话，以便获得旅行建议和规划帮助。

#### Acceptance Criteria

1. WHEN 用户打开AI聊天页面 THEN 系统 SHALL 自动初始化会话并加载历史消息
2. WHEN 用户发送消息 THEN 系统 SHALL 调用后端流式API并实时显示AI回复
3. WHEN 用户发送消息 THEN 系统 SHALL 在输入框清空后禁用发送按钮直到AI回复完成
4. WHEN AI回复完成 THEN 系统 SHALL 将消息保存到本地状态并自动滚动到最新消息
5. WHEN 网络请求失败 THEN 系统 SHALL 显示友好的错误提示并允许用户重试

### Requirement 2

**User Story:** 作为Android应用用户，我希望看到AI的回复以流式方式逐步显示，以便获得更好的交互体验。

#### Acceptance Criteria

1. WHEN AI开始回复 THEN 系统 SHALL 创建一个空的AI消息气泡并显示加载状态
2. WHEN 接收到流式数据块 THEN 系统 SHALL 实时更新AI消息气泡的内容
3. WHEN 流式响应包含JSON对象 THEN 系统 SHALL 正确解析并提取文本内容
4. WHEN 流式响应完成 THEN 系统 SHALL 移除加载状态并显示完整消息
5. WHEN 流式响应中断 THEN 系统 SHALL 保留已接收的部分内容并显示错误提示

### Requirement 3

**User Story:** 作为Android应用用户，我希望能够查看之前的聊天记录，以便回顾AI的建议和规划。

#### Acceptance Criteria

1. WHEN 用户打开AI聊天页面 THEN 系统 SHALL 从后端加载该会话的历史消息
2. WHEN 历史消息加载中 THEN 系统 SHALL 显示骨架屏加载动画
3. WHEN 历史消息加载成功 THEN 系统 SHALL 按时间顺序显示所有消息
4. WHEN 历史消息为空 THEN 系统 SHALL 显示欢迎消息和背景图片
5. WHEN 历史消息加载失败 THEN 系统 SHALL 显示空状态并允许用户继续对话

### Requirement 4

**User Story:** 作为Android应用用户，我希望系统能够正确管理我的会话，以便在不同时间打开应用时能够继续之前的对话。

#### Acceptance Criteria

1. WHEN 用户首次打开AI聊天 THEN 系统 SHALL 创建格式为"用户ID_手机号"的会话ID
2. WHEN 会话ID已存在 THEN 系统 SHALL 验证格式并使用现有会话ID
3. WHEN 会话ID格式错误 THEN 系统 SHALL 清除错误ID并创建新的正确格式会话ID
4. WHEN 用户清除聊天记录 THEN 系统 SHALL 生成新的会话ID并清空本地消息
5. WHEN 会话ID保存到本地 THEN 系统 SHALL 在应用重启后能够恢复会话

### Requirement 5

**User Story:** 作为Android应用用户，我希望能够保存AI生成的旅行计划，以便后续查看和使用。

#### Acceptance Criteria

1. WHEN AI回复包含旅行计划 THEN 系统 SHALL 在消息下方显示"保存"按钮
2. WHEN 用户点击保存按钮 THEN 系统 SHALL 发送"保存"指令到后端
3. WHEN 保存成功 THEN 系统 SHALL 显示简化的成功消息"保存成功!请稍后在首页查看。"
4. WHEN 保存失败 THEN 系统 SHALL 显示错误提示并允许用户重试
5. WHEN 检测到保存相关关键词 THEN 系统 SHALL 自动显示保存按钮

### Requirement 6

**User Story:** 作为Android应用用户，我希望能够分享旅行计划给AI进行讨论，以便获得更多建议和优化。

#### Acceptance Criteria

1. WHEN 用户从其他页面分享旅行计划 THEN 系统 SHALL 接收旅行计划ID并预填充分享消息
2. WHEN 分享消息预填充 THEN 系统 SHALL 在输入框显示分享文本但不自动发送
3. WHEN 用户发送分享消息 THEN 系统 SHALL 将旅行计划ID作为参数传递给后端
4. WHEN 分享消息发送成功 THEN 系统 SHALL 清除分享状态并正常显示AI回复
5. WHEN 分享消息发送失败 THEN 系统 SHALL 保留输入框内容并显示错误提示

### Requirement 7

**User Story:** 作为Android应用开发者，我希望API调用代码结构清晰且易于维护，以便后续功能扩展和问题排查。

#### Acceptance Criteria

1. WHEN 定义API接口 THEN 系统 SHALL 使用Retrofit注解声明所有端点
2. WHEN 处理流式响应 THEN 系统 SHALL 使用OkHttp的ResponseBody.source()读取数据流
3. WHEN 解析JSON数据 THEN 系统 SHALL 使用Gson或Moshi进行序列化和反序列化
4. WHEN 管理网络请求 THEN 系统 SHALL 使用Kotlin协程处理异步操作
5. WHEN 处理错误 THEN 系统 SHALL 统一捕获异常并提供有意义的错误信息

### Requirement 8

**User Story:** 作为Android应用用户，我希望在网络不稳定时能够看到清晰的状态提示，以便了解当前的连接情况。

#### Acceptance Criteria

1. WHEN 网络请求开始 THEN 系统 SHALL 显示加载指示器
2. WHEN 网络请求超时 THEN 系统 SHALL 显示超时错误并提供重试选项
3. WHEN 网络连接断开 THEN 系统 SHALL 显示网络错误提示
4. WHEN 服务器返回错误 THEN 系统 SHALL 解析错误信息并显示给用户
5. WHEN 用户点击重试 THEN 系统 SHALL 重新发送最后一条消息

### Requirement 9

**User Story:** 作为Android应用用户，我希望消息显示支持富文本格式，以便更好地阅读AI的回复内容。

#### Acceptance Criteria

1. WHEN AI回复包含Markdown格式 THEN 系统 SHALL 解析并渲染为富文本
2. WHEN 消息包含链接 THEN 系统 SHALL 将链接渲染为可点击的超链接
3. WHEN 消息包含列表 THEN 系统 SHALL 正确显示有序或无序列表
4. WHEN 消息包含代码块 THEN 系统 SHALL 使用等宽字体和背景色显示
5. WHEN 消息包含图片URL THEN 系统 SHALL 加载并显示图片

### Requirement 10

**User Story:** 作为Android应用用户，我希望能够看到消息的发送时间，以便了解对话的时间线。

#### Acceptance Criteria

1. WHEN 消息显示 THEN 系统 SHALL 在消息气泡下方显示时间戳
2. WHEN 时间戳格式化 THEN 系统 SHALL 使用"HH:mm"格式显示时间
3. WHEN 消息是今天的 THEN 系统 SHALL 只显示时间不显示日期
4. WHEN 消息是昨天或更早 THEN 系统 SHALL 显示日期和时间
5. WHEN 多条消息时间相近 THEN 系统 SHALL 合并显示时间戳避免重复
