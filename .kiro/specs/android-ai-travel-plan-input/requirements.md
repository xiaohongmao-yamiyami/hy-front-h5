# Requirements Document

## Introduction

本文档定义了Android应用中AI旅行规划输入页面的需求。该功能允许用户通过点击底部导航栏的加号按钮，选择"小精灵生成旅行规划"后，进入一个专门的表单页面，用户可以输入目的地、选择日期、人数和旅行偏好标签，然后将这些信息整理后发送到AI对话页面进行智能规划。

## Glossary

- **System**: Android应用中的AI旅行规划输入模块
- **User**: 使用Android应用的终端用户
- **AMap POI Search**: 高德地图的地点搜索服务，用于提供目的地搜索建议
- **AiChatActivity**: AI对话页面Activity，用于显示AI聊天界面
- **CreateTravelPlanActivity**: 新建的旅行规划输入页面Activity
- **Travel Preference Tags**: 旅行偏好标签，如"景点必玩"、"吃吃喝喝"等
- **Calendar Dialog**: 日历选择弹窗，用于选择出发和结束日期

## Requirements

### Requirement 1

**User Story:** 作为用户，我想通过点击导航栏加号并选择"小精灵生成旅行规划"后进入专门的输入页面，以便我可以填写旅行信息。

#### Acceptance Criteria

1. WHEN 用户在AiSelectionDialog中点击"小精灵生成旅行规划"选项 THEN System SHALL 启动CreateTravelPlanActivity并显示旅行规划输入页面
2. WHEN CreateTravelPlanActivity启动 THEN System SHALL 显示ai1_bg.jpg作为页面背景图片
3. WHEN 页面加载完成 THEN System SHALL 显示顶部导航栏，包含返回按钮和"AI旅行规划"标题
4. WHEN 用户点击返回按钮 THEN System SHALL 关闭当前Activity并返回上一页面

### Requirement 2

**User Story:** 作为用户，我想输入目的地并看到高德地图的搜索建议，以便我可以准确选择想去的地方。

#### Acceptance Criteria

1. WHEN 页面加载完成 THEN System SHALL 显示目的地输入框，提示文字为"请输入城市或景点名称"
2. WHEN 用户在目的地输入框中输入文字 THEN System SHALL 调用高德地图POI搜索API进行模糊搜索
3. WHEN 高德地图返回搜索结果 THEN System SHALL 在输入框下方显示搜索建议列表，每条建议包含地点名称和详细地址
4. WHEN 用户点击某个搜索建议 THEN System SHALL 将该地点名称填入输入框，关闭建议列表，并标记目的地已确认
5. WHEN 目的地已确认 THEN System SHALL 显示日期选择区域

### Requirement 3

**User Story:** 作为用户，我想选择出行日期，以便AI可以根据我的时间安排规划行程。

#### Acceptance Criteria

1. WHEN 目的地已确认 THEN System SHALL 显示日期选择区域，包含"开始日期"和"结束日期"两个输入框
2. WHEN 用户点击日期输入框 THEN System SHALL 显示日历选择弹窗
3. WHEN 日历弹窗显示 THEN System SHALL 高亮显示当前日期，并允许用户选择开始日期
4. WHEN 用户选择开始日期 THEN System SHALL 将日期填入"开始日期"输入框，并自动切换到选择结束日期模式
5. WHEN 用户选择结束日期 THEN System SHALL 验证结束日期不早于开始日期，填入"结束日期"输入框，并关闭日历弹窗
6. WHEN 开始日期和结束日期都已选择 THEN System SHALL 显示人数选择区域

### Requirement 4

**User Story:** 作为用户，我想选择出行人数，以便AI可以根据人数规划合适的行程。

#### Acceptance Criteria

1. WHEN 日期已选择完成 THEN System SHALL 显示人数选择区域，包含减号按钮、人数显示和加号按钮
2. WHEN 页面初始化 THEN System SHALL 将人数默认设置为1
3. WHEN 用户点击加号按钮 THEN System SHALL 将人数增加1
4. WHEN 用户点击减号按钮且人数大于1 THEN System SHALL 将人数减少1
5. WHEN 人数等于1 THEN System SHALL 禁用减号按钮

### Requirement 5

**User Story:** 作为用户，我想选择旅行偏好标签，以便AI可以根据我的喜好定制行程。

#### Acceptance Criteria

1. WHEN 日期和人数都已选择 THEN System SHALL 显示旅行偏好标签选择区域
2. WHEN 旅行偏好区域显示 THEN System SHALL 显示所有可用标签：景点必玩、吃吃喝喝、小众探索、出片拍照、自然风光、历史人文、文艺展览、citywalk、经济型、富豪型
3. WHEN 用户点击某个标签 THEN System SHALL 切换该标签的选中状态（选中/未选中）
4. WHEN 标签被选中 THEN System SHALL 改变标签的背景色和边框色以显示选中状态
5. WHEN 用户可以选择多个标签 THEN System SHALL 允许同时选中多个旅行偏好标签

### Requirement 6

**User Story:** 作为用户，我想点击生成按钮后跳转到AI对话页面，以便开始与AI交流并获取旅行规划。

#### Acceptance Criteria

1. WHEN 目的地、日期和人数都已填写完整 THEN System SHALL 显示"小精灵生成旅行规划"按钮
2. WHEN 用户点击生成按钮 THEN System SHALL 将用户输入的信息整理成自然语言提示词
3. WHEN 生成提示词 THEN System SHALL 包含目的地、出发日期、结束日期和人数信息
4. WHEN 用户选择了旅行偏好标签 THEN System SHALL 在提示词中包含所选标签信息
5. WHEN 提示词生成完成 THEN System SHALL 启动AiChatActivity并通过Intent传递提示词
6. WHEN AiChatActivity接收到提示词 THEN System SHALL 自动发送该提示词到AI对话接口

### Requirement 7

**User Story:** 作为用户，我想在输入过程中看到清晰的视觉反馈，以便我知道当前的输入状态。

#### Acceptance Criteria

1. WHEN 某个必填项未完成 THEN System SHALL 隐藏该项之后的所有输入区域
2. WHEN 用户完成某个输入项 THEN System SHALL 显示下一个输入区域
3. WHEN 用户点击生成按钮 THEN System SHALL 显示加载状态，防止重复点击
4. WHEN 页面背景图片加载失败 THEN System SHALL 使用默认背景色作为降级方案
5. WHEN 高德地图API调用失败 THEN System SHALL 显示错误提示信息

### Requirement 8

**User Story:** 作为用户，我想使用高德地图的POI搜索功能，以便获得准确的地点信息。

#### Acceptance Criteria

1. WHEN System初始化 THEN System SHALL 加载高德地图SDK并配置API密钥
2. WHEN 用户输入搜索关键词 THEN System SHALL 使用防抖机制（300ms延迟）调用高德POI搜索
3. WHEN 高德POI搜索返回结果 THEN System SHALL 解析结果并提取地点名称、地址和坐标信息
4. WHEN 搜索结果为空 THEN System SHALL 显示"未找到相关地点"提示
5. WHEN 用户选择搜索结果 THEN System SHALL 保存地点的名称和坐标信息供后续使用
