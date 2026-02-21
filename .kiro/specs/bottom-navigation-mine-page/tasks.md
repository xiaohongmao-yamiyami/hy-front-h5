# Implementation Plan

- [x] 1. 准备图片资源和项目配置


  - 将所有需要的图片资源放置到res/drawable目录
  - 在build.gradle.kts中添加Coil图片加载库依赖
  - 在Color.kt中添加棕色主题色定义
  - _Requirements: 1.2, 1.3, 5.1, 5.2, 6.1-6.5, 7.1, 13.1-13.3_





- [ ] 2. 创建API接口和数据模型
  - [x] 2.1 创建UserApi接口

    - 定义getUserProfile、getUserAvatar、getBackgroundImage等API方法
    - 使用Retrofit注解配置请求
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_
  


  - [ ] 2.2 创建数据模型类
    - 创建UserProfile、UserStatistics、LatestPost数据类




    - 添加JSON序列化注解
    - _Requirements: 8.1-8.5_
  
  - [x] 2.3 在RetrofitClient中注册UserApi

    - 创建UserApi实例
    - 配置Authorization拦截器
    - _Requirements: 8.1-8.5_




- [ ] 3. 实现BottomNavigationBar组件
  - [ ] 3.1 创建BottomNavigationBar Composable函数
    - 实现Box布局，加载bg_bootm背景图片
    - 使用Row排列5个导航按钮
    - 实现选中/未选中状态的颜色切换

    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 3.1-3.5_
  
  - [ ] 3.2 实现AI按钮的特殊样式
    - 创建圆形突出按钮

    - 设置更大的尺寸和特殊位置

    - 添加点击动画效果
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [ ] 4. 实现MineScreen基础布局
  - [x] 4.1 创建MineScreen Composable函数

    - 使用Scaffold组件创建页面结构
    - 实现TopAppBar，添加通知和设置图标
    - 使用LazyColumn作为主内容容器
    - _Requirements: 4.1, 4.2, 4.3, 10.3, 10.4, 10.5_
  

  - [ ] 4.2 实现设置下拉菜单
    - 创建DropdownMenu组件
    - 添加菜单项：帮助与反馈、关于我们、实名认证、隐私设置、退出登录

    - 实现点击外部关闭菜单的逻辑

    - _Requirements: 4.5, 12.1, 12.2, 12.3, 12.4, 12.5_

- [ ] 5. 实现UserProfileCard组件
  - [ ] 5.1 创建UserProfileCard Composable函数
    - 使用Card组件，设置bg1背景图片

    - 显示圆形头像（默认login_ren）
    - 显示用户名、游号、实名认证状态
    - _Requirements: 5.1, 5.2, 5.3_

  

  - [ ] 5.2 实现背景图片上传功能
    - 添加点击背景区域的监听
    - 使用ActivityResultContract打开图片选择器
    - 调用uploadBackgroundImage API上传图片
    - _Requirements: 5.4_
  

  - [ ] 5.3 实现头像点击跳转
    - 添加头像点击监听
    - 跳转到ProfileEditActivity
    - _Requirements: 5.5_


- [ ] 6. 实现StatisticsCard组件
  - [ ] 6.1 创建StatisticsCard Composable函数
    - 接受title、value、backgroundImage、onClick参数
    - 使用Card组件，设置圆角和内边距
    - 实现背景图片和文字叠加布局

    - _Requirements: 6.1-6.5, 7.1-7.5_
  
  - [ ] 6.2 添加点击动画效果
    - 使用Modifier.clickable添加点击监听

    - 使用animateFloatAsState实现缩放动画

    - _Requirements: 7.4_

- [ ] 7. 实现统计数据卡片布局
  - [ ] 7.1 实现"我的计划"卡片
    - 使用bg2背景图片

    - 左侧大卡片，占2行高度
    - 显示旅行计划总数
    - 点击跳转到MyTravelPlansActivity
    - _Requirements: 6.1, 7.5_
  

  - [ ] 7.2 实现"我的足迹"和"总里程"卡片
    - 使用bg3和bg4背景图片
    - 右侧两个小卡片，各占1行
    - 显示足迹数和总里程数

    - _Requirements: 6.2, 6.3, 7.5_
  
  - [ ] 7.3 实现"我的发布"卡片
    - 使用bg5背景图片

    - 显示最近发布的帖子缩略图和标题

    - 点击跳转到MyPostsActivity
    - _Requirements: 6.4, 9.1-9.5_
  
  - [x] 7.4 实现"我的收藏"和"活动管理"卡片

    - 使用bg_7和bg1背景图片
    - 底部两个卡片，左右并排
    - 点击分别跳转到对应Activity
    - _Requirements: 6.5, 7.1, 7.2_




- [ ] 8. 实现数据加载逻辑
  - [ ] 8.1 实现用户资料加载
    - 使用LaunchedEffect在页面加载时调用API
    - 使用rememberCoroutineScope处理异步请求

    - 更新UI状态显示用户信息
    - _Requirements: 8.1, 11.5_
  
  - [x] 8.2 实现头像和背景图片加载

    - 调用getUserAvatar和getBackgroundImage API

    - 使用Coil的AsyncImage组件加载Base64图片
    - 设置默认图片作为placeholder和error
    - _Requirements: 8.2, 8.3, 11.5_

  
  - [ ] 8.3 实现统计数据加载
    - 调用getTotalTravelPlans和getFavoritesCount API

    - 更新各个统计卡片的数字显示
    - _Requirements: 8.4, 8.5, 11.5_
  

  - [ ] 8.4 实现最新帖子加载
    - 调用getLatestPost API
    - 在"我的发布"卡片中显示帖子信息

    - 处理无帖子的情况
    - _Requirements: 9.1, 9.2, 9.3, 11.5_


- [ ] 9. 实现加载状态和错误处理
  - [x] 9.1 添加加载指示器

    - 使用CircularProgressIndicator显示加载状态

    - 在数据加载完成后隐藏指示器
    - _Requirements: 11.1, 11.2, 11.3_
  
  - [x] 9.2 实现错误处理

    - 捕获网络异常，显示Toast提示
    - 处理API错误响应，显示错误信息
    - 实现认证失败时跳转到登录页
    - _Requirements: 11.4_


- [ ] 10. 更新MainActivity集成底部导航
  - [ ] 10.1 修改MainActivity的UI结构
    - 添加selectedTab状态管理

    - 使用when表达式根据selectedTab显示不同Screen
    - 在底部添加BottomNavigationBar组件
    - _Requirements: 1.1, 3.1-3.5_


  
  - [ ] 10.2 实现页面切换逻辑
    - 实现onTabSelected回调函数
    - 处理AI按钮的特殊逻辑（显示弹窗）
    - 确保页面切换时状态正确保存
    - _Requirements: 1.5, 2.4_

- [ ] 11. 创建其他必要的Activity
  - [ ] 11.1 创建NotificationActivity
    - 显示用户通知列表
    - _Requirements: 4.4_
  
  - [ ] 11.2 创建ProfileEditActivity
    - 编辑用户资料
    - _Requirements: 5.5_
  
  - [ ] 11.3 创建MyPostsActivity
    - 显示用户发布的帖子列表
    - _Requirements: 9.4_
  
  - [ ] 11.4 创建MyFavoritesActivity
    - 显示用户收藏的内容
    - _Requirements: 7.2_
  
  - [ ] 11.5 创建ActivityManagementActivity
    - 管理用户的活动
    - _Requirements: 7.2_
  
  - [ ] 11.6 创建FeedbackActivity、AboutActivity、RealNameVerificationActivity
    - 实现设置菜单中的各个功能页面
    - _Requirements: 12.2, 12.3, 12.4_

- [ ] 12. 测试和优化
  - [ ] 12.1 测试底部导航功能
    - 测试各个tab的切换
    - 测试选中状态的视觉反馈
    - 测试AI按钮的特殊样式
  
  - [ ] 12.2 测试"我的"页面功能
    - 测试数据加载和显示
    - 测试各个卡片的点击跳转
    - 测试设置菜单的功能
  
  - [ ] 12.3 测试错误处理
    - 测试网络错误的提示
    - 测试空数据的显示
    - 测试图片加载失败的fallback
  
  - [ ] 12.4 性能优化
    - 优化图片加载性能
    - 优化列表滚动性能
    - 减少不必要的重组

- [ ] 13. 最终检查
  - 确保所有图片资源正确显示
  - 确保所有API接口正常工作
  - 确保页面布局符合设计要求
  - 确保没有沉浸式按钮
  - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 13.4, 13.5_
