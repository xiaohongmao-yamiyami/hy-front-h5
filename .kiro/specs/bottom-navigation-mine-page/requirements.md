# Requirements Document

## Introduction

本文档定义了一个Android原生旅游应用的底部导航栏组件和"我的"页面的功能需求。该系统使用Kotlin和Jetpack Compose开发，旨在为用户提供便捷的页面导航和个人信息管理功能，包括用户资料展示、统计数据查看、快捷功能入口等。

## Glossary

- **BottomNavigation**: 底部导航栏组件，使用Jetpack Compose实现，固定在页面底部，提供主要页面的快速切换功能
- **MinePage**: "我的"页面，使用Composable函数实现，展示用户个人信息、统计数据和功能入口
- **MainActivity**: 主Activity，登录成功后的主界面，包含底部导航栏和页面切换逻辑
- **UserProfile**: 用户资料，包括用户名、头像、背景图片等个人信息
- **StatisticsCard**: 统计卡片，使用Card组件展示用户的旅行计划、足迹、里程等数据
- **NavigationIcon**: 导航图标，底部导航栏中的可点击图标，使用drawable资源
- **AIButton**: AI按钮，底部导航栏中间的突出圆形按钮
- **BackendAPI**: 后端接口，使用Retrofit实现，提供用户数据和功能服务
- **PreferenceManager**: 本地存储管理器，用于保存用户登录信息和偏好设置

## Requirements

### Requirement 1

**User Story:** 作为用户，我希望在登录或注册成功后能够看到底部导航栏，以便快速切换到不同的页面。

#### Acceptance Criteria

1. WHEN 用户登录或注册成功 THEN THE System SHALL 从LoginActivity跳转到MainActivity并显示包含底部导航栏的首页
2. THE BottomNavigation SHALL 使用 bg_bootm.png 图片作为背景（存放在res/drawable目录）
3. THE BottomNavigation SHALL 包含五个导航图标：home_icon.png（首页）、discover_icon.png（发现）、ai_icon.png（AI）、chat_icon.png（消息）、mine_icon.png（我的）
4. WHEN 导航图标未被选中 THEN THE System SHALL 显示灰色字体（Color.Gray）
5. WHEN 导航图标被点击选中 THEN THE System SHALL 显示棕色字体（Color(0xFF724B10)）

### Requirement 2

**User Story:** 作为用户，我希望AI按钮在底部导航栏中突出显示，以便快速访问AI功能。

#### Acceptance Criteria

1. THE AIButton SHALL 位于底部导航栏的中间位置
2. THE AIButton SHALL 呈现圆形突出样式，高于其他导航图标
3. THE AIButton SHALL 使用 ai_icon 图标
4. WHEN 用户点击AI按钮 THEN THE System SHALL 打开AI功能入口弹窗
5. THE AIButton SHALL 具有悬停和点击动画效果

### Requirement 3

**User Story:** 作为开发者，我希望底部导航栏是一个独立的可复用Composable函数，以便在其他页面中调用。

#### Acceptance Criteria

1. THE BottomNavigation SHALL 被实现为独立的Composable函数
2. THE BottomNavigation SHALL 接受当前选中页面索引作为参数
3. THE BottomNavigation SHALL 接受页面切换回调函数作为参数
4. THE BottomNavigation SHALL 使用Modifier.fillMaxWidth()和固定高度
5. THE BottomNavigation SHALL 使用Box组件实现背景图片和内容的叠加布局

### Requirement 4

**User Story:** 作为用户，我希望点击"我的"导航图标后能够进入我的个人页面，以便查看和管理个人信息。

#### Acceptance Criteria

1. WHEN 用户点击"我的"导航图标 THEN THE System SHALL 在MainActivity中切换到MineScreen Composable
2. THE MineScreen SHALL 在顶部左上角显示通知图标（使用Icon组件）
3. THE MineScreen SHALL 在顶部右上角显示设置图标（使用Icon组件）
4. WHEN 用户点击通知图标 THEN THE System SHALL 跳转到NotificationActivity
5. WHEN 用户点击设置图标 THEN THE System SHALL 显示设置下拉菜单（使用DropdownMenu组件）

### Requirement 5

**User Story:** 作为用户，我希望在"我的"页面看到我的个人信息卡片，以便了解我的基本资料。

#### Acceptance Criteria

1. THE UserProfile Card SHALL 使用 bg1.png 图片作为默认背景图片（存放在res/drawable目录）
2. THE UserProfile Card SHALL 使用 login_ren.png 图片作为默认头像（存放在res/drawable目录）
3. THE UserProfile Card SHALL 显示用户名、游号和实名认证状态（使用Text组件）
4. WHEN 用户点击背景图片区域 THEN THE System SHALL 打开图片选择器允许用户上传新的背景图片
5. WHEN 用户点击头像 THEN THE System SHALL 跳转到ProfileEditActivity

### Requirement 6

**User Story:** 作为用户，我希望在"我的"页面看到我的统计数据卡片，以便了解我的旅行情况。

#### Acceptance Criteria

1. THE MineScreen SHALL 显示"我的计划"卡片，使用 bg2.png 图片作为背景（存放在res/drawable目录）
2. THE MineScreen SHALL 显示"我的足迹"卡片，使用 bg3.png 图片作为背景（存放在res/drawable目录）
3. THE MineScreen SHALL 显示"总里程"卡片，使用 bg4.png 图片作为背景（存放在res/drawable目录）
4. THE MineScreen SHALL 显示"我的发布"卡片，使用 bg5.png 图片作为背景（存放在res/drawable目录）
5. THE MineScreen SHALL 显示"我的收藏"卡片，使用 bg_7.png 图片作为背景（存放在res/drawable目录）

### Requirement 7

**User Story:** 作为用户，我希望在"我的"页面看到"活动管理"入口，以便管理我的活动。

#### Acceptance Criteria

1. THE MineScreen SHALL 显示"活动管理"卡片，使用 bg1.png 图片作为背景（存放在res/drawable目录）
2. WHEN 用户点击"活动管理"卡片 THEN THE System SHALL 跳转到ActivityManagementActivity
3. THE MineScreen SHALL 按照参考图片的布局样式排列所有卡片（使用Column和Row组件）
4. THE MineScreen SHALL 为每个卡片提供点击缩放动画效果（使用Modifier.clickable和animateFloatAsState）
5. THE MineScreen SHALL 在卡片上显示相应的统计数字（使用Text组件）

### Requirement 8

**User Story:** 作为用户，我希望"我的"页面能够从后端接口获取真实数据，以便看到准确的个人信息和统计数据。

#### Acceptance Criteria

1. WHEN MineScreen加载 THEN THE System SHALL 调用 /api/user/profile 接口获取用户资料（使用Retrofit）
2. WHEN MineScreen加载 THEN THE System SHALL 调用 /api/user/avatar 接口获取用户头像（Base64格式）
3. WHEN MineScreen加载 THEN THE System SHALL 调用 /api/user/background 接口获取背景图片（Base64格式）
4. WHEN MineScreen加载 THEN THE System SHALL 调用 /api/user/travel-plans/total 接口获取旅行计划总数
5. WHEN MineScreen加载 THEN THE System SHALL 调用 /api/user/favorites/count 接口获取收藏景点数量

### Requirement 9

**User Story:** 作为用户，我希望"我的"页面能够显示我最近发布的帖子，以便快速查看我的内容。

#### Acceptance Criteria

1. WHEN MineScreen加载 THEN THE System SHALL 调用 /api/user/posts/latest 接口获取最近发布的帖子
2. WHEN 用户有已发布的帖子 THEN THE System SHALL 在"我的发布"卡片中显示帖子缩略图和标题（使用AsyncImage加载网络图片）
3. WHEN 用户没有已发布的帖子 THEN THE System SHALL 在"我的发布"卡片中显示"暂无帖子"提示
4. WHEN 用户点击"我的发布"卡片 THEN THE System SHALL 跳转到MyPostsActivity
5. THE System SHALL 显示帖子的封面图片或第一张图片作为缩略图（使用Coil库加载图片）

### Requirement 10

**User Story:** 作为用户，我希望"我的"页面不包含沉浸式按钮，以便保持界面简洁。

#### Acceptance Criteria

1. THE MineScreen SHALL NOT 包含任何沉浸式模式切换按钮
2. THE MineScreen SHALL NOT 包含全屏切换功能
3. THE MineScreen SHALL 保持标准的Android页面布局（使用Scaffold组件）
4. THE MineScreen SHALL 在底部预留足够空间给底部导航栏（使用Modifier.padding）
5. THE MineScreen SHALL 使用固定的顶部导航栏布局（使用TopAppBar组件）

### Requirement 11

**User Story:** 作为用户，我希望页面加载时能够看到加载指示器，以便知道内容正在加载。

#### Acceptance Criteria

1. WHEN MineScreen初始加载 THEN THE System SHALL 显示CircularProgressIndicator组件
2. WHEN 用户数据加载完成 THEN THE System SHALL 隐藏加载指示器并显示实际内容
3. THE System SHALL 在统计数据加载时显示加载动画图标（使用CircularProgressIndicator）
4. THE System SHALL 在背景图片上传时显示上传进度提示（使用Toast或Snackbar）
5. THE System SHALL 使用LaunchedEffect和rememberCoroutineScope处理所有异步操作

### Requirement 12

**User Story:** 作为用户，我希望能够通过设置菜单访问各种功能，以便管理我的账户和应用设置。

#### Acceptance Criteria

1. WHEN 用户点击设置图标 THEN THE System SHALL 显示包含以下选项的DropdownMenu：帮助与反馈、关于我们、实名认证、隐私设置、退出登录
2. WHEN 用户点击"帮助与反馈" THEN THE System SHALL 跳转到FeedbackActivity
3. WHEN 用户点击"关于我们" THEN THE System SHALL 跳转到AboutActivity
4. WHEN 用户点击"实名认证" THEN THE System SHALL 跳转到RealNameVerificationActivity
5. WHEN 用户点击"退出登录" THEN THE System SHALL 清除PreferenceManager中的用户登录状态并返回LoginActivity

### Requirement 13

**User Story:** 作为开发者，我希望所有图片资源都正确放置在drawable目录中，以便应用能够正常显示。

#### Acceptance Criteria

1. THE System SHALL 在res/drawable目录中包含以下图片资源：bg_bootm.png, home_icon.png, discover_icon.png, ai_icon.png, chat_icon.png, mine_icon.png
2. THE System SHALL 在res/drawable目录中包含以下背景图片：bg1.png, bg2.png, bg3.png, bg4.png, bg5.png, bg_7.png
3. THE System SHALL 在res/drawable目录中包含默认头像：login_ren.png
4. THE System SHALL 使用painterResource函数加载所有drawable资源
5. THE System SHALL 为所有图片提供合适的contentDescription以支持无障碍功能
