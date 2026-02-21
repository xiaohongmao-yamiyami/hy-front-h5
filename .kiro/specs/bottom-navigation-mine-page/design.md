# Design Document

## Overview

本设计文档描述了Android旅游应用的底部导航栏和"我的"页面的技术实现方案。系统采用Kotlin语言和Jetpack Compose框架开发，遵循Material Design 3设计规范，实现模块化、可复用的UI组件。

## Architecture

### 整体架构

```
MainActivity
├── HomeScreen (Composable)
├── DiscoverScreen (Composable)
├── ChatScreen (Composable)
├── MineScreen (Composable)
└── BottomNavigationBar (Composable)
```

### 组件层次

1. **Activity层**：MainActivity作为主容器，管理页面状态和导航
2. **Screen层**：各个页面的Composable函数，负责UI展示和用户交互
3. **Component层**：可复用的UI组件（如BottomNavigationBar、StatisticsCard等）
4. **Data层**：API接口、数据模型、本地存储

## Components and Interfaces

### 1. MainActivity

**职责**：
- 管理应用的主要导航状态
- 协调各个Screen之间的切换
- 处理底部导航栏的点击事件

**状态管理**：
```kotlin
var selectedTab by remember { mutableStateOf(0) }
var showAiModal by remember { mutableStateOf(false) }
```

**页面索引**：
- 0: HomeScreen
- 1: DiscoverScreen
- 2: AI功能（弹窗）
- 3: ChatScreen
- 4: MineScreen

### 2. BottomNavigationBar Composable

**函数签名**：
```kotlin
@Composable
fun BottomNavigationBar(
    selectedTab: Int,
    onTabSelected: (Int) -> Unit,
    modifier: Modifier = Modifier
)
```

**布局结构**：
- 使用Box组件实现背景图片和内容叠加
- 使用Row组件排列5个导航按钮
- 中间AI按钮使用特殊样式（圆形突出）

**样式规范**：
- 高度：64.dp
- 背景：bg_bootm.png图片
- 未选中颜色：Color.Gray
- 选中颜色：Color(0xFF724B10)
- AI按钮大小：72.dp圆形

### 3. MineScreen Composable

**函数签名**：
```kotlin
@Composable
fun MineScreen(
    onNavigateToNotification: () -> Unit,
    onNavigateToSettings: () -> Unit,
    onNavigateToMyPosts: () -> Unit,
    onNavigateToMyFavorites: () -> Unit,
    onNavigateToMyFootprints: () -> Unit,
    onNavigateToActivityManagement: () -> Unit,
    modifier: Modifier = Modifier
)
```

**布局结构**：
```
Scaffold
├── TopAppBar
│   ├── NotificationIcon (左)
│   └── SettingsIcon (右)
└── LazyColumn
    ├── UserProfileCard
    ├── StatisticsGrid
    │   ├── MyPlanCard (左侧大卡片，2行高)
    │   ├── MyFootprintsCard (右上)
    │   └── TotalDistanceCard (右下)
    ├── MyPostsCard
    └── Row
        ├── MyFavoritesCard (左)
        └── ActivityManagementCard (右)
```

### 4. UserProfileCard Composable

**功能**：
- 显示用户头像、用户名、游号、实名认证状态
- 支持点击更换背景图片
- 支持点击头像跳转到个人资料编辑

**布局**：
- 使用Card组件
- 背景图片：bg1.png
- 头像：圆形，64.dp
- 信息区域：Column布局

### 5. StatisticsCard Composable

**函数签名**：
```kotlin
@Composable
fun StatisticsCard(
    title: String,
    value: String,
    backgroundImage: Int,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
)
```

**样式**：
- 圆角：16.dp
- 内边距：16.dp
- 点击动画：scale效果
- 文字颜色：白色（带阴影）

## Data Models

### UserProfile

```kotlin
data class UserProfile(
    val userId: String,
    val username: String,
    val phone: String,
    val gender: String?,
    val realName: String?,
    val realNameVerified: Boolean,
    val avatarUrl: String?,
    val backgroundUrl: String?
)
```

### UserStatistics

```kotlin
data class UserStatistics(
    val totalTravelPlans: Int,
    val totalTrips: Int,
    val totalDistance: Double,
    val favoriteSpots: Int
)
```

### LatestPost

```kotlin
data class LatestPost(
    val id: String,
    val title: String,
    val summary: String?,
    val coverImage: String?,
    val images: List<String>?,
    val createdAt: String
)
```

## API Interfaces

### UserApi

```kotlin
interface UserApi {
    @GET("/api/user/profile")
    suspend fun getUserProfile(
        @Header("Authorization") token: String
    ): Response<ApiResponse<UserProfile>>
    
    @GET("/api/user/avatar")
    suspend fun getUserAvatar(
        @Header("Authorization") token: String
    ): Response<ApiResponse<AvatarResponse>>
    
    @GET("/api/user/background")
    suspend fun getBackgroundImage(
        @Header("Authorization") token: String
    ): Response<ApiResponse<BackgroundResponse>>
    
    @GET("/api/user/travel-plans/total")
    suspend fun getTotalTravelPlans(
        @Header("Authorization") token: String
    ): Response<ApiResponse<TotalResponse>>
    
    @GET("/api/user/favorites/count")
    suspend fun getFavoritesCount(
        @Header("Authorization") token: String
    ): Response<ApiResponse<CountResponse>>
    
    @GET("/api/user/posts/latest")
    suspend fun getLatestPost(
        @Header("Authorization") token: String
    ): Response<ApiResponse<LatestPost>>
    
    @Multipart
    @POST("/api/user/background/upload")
    suspend fun uploadBackgroundImage(
        @Header("Authorization") token: String,
        @Part image: MultipartBody.Part
    ): Response<ApiResponse<UploadResponse>>
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Navigation State Consistency

*For any* navigation state change, the selected tab index should always be between 0 and 4 (inclusive), and the corresponding screen should be displayed.

**Validates: Requirements 1.1, 1.5**

### Property 2: Bottom Navigation Visual Feedback

*For any* tab selection, exactly one tab should display the selected color (Color(0xFF724B10)), and all other tabs should display the unselected color (Color.Gray).

**Validates: Requirements 1.4, 1.5**

### Property 3: AI Button Prominence

*For any* bottom navigation bar rendering, the AI button should always be positioned at the center (index 2) and should have a larger size (72.dp) than other navigation buttons.

**Validates: Requirements 2.1, 2.2, 2.3**

### Property 4: User Profile Data Integrity

*For any* successful API response from getUserProfile, the displayed username, userId, and realNameVerified status should match the response data exactly.

**Validates: Requirements 5.3, 8.1**

### Property 5: Statistics Data Accuracy

*For any* successful API responses from statistics endpoints, the displayed numbers on statistics cards should match the API response values exactly.

**Validates: Requirements 6.5, 7.5, 8.4, 8.5**

### Property 6: Image Loading Fallback

*For any* image loading operation (avatar, background, post cover), if the network image fails to load, the system should display the corresponding default image from drawable resources.

**Validates: Requirements 5.1, 5.2, 9.5**

### Property 7: Settings Menu Visibility

*For any* settings icon click, the dropdown menu should toggle its visibility state, and clicking outside the menu should close it.

**Validates: Requirements 4.5, 12.1**

### Property 8: Navigation Callback Execution

*For any* navigation button click, the corresponding callback function should be invoked exactly once with the correct parameters.

**Validates: Requirements 3.3, 4.1**

### Property 9: Loading State Consistency

*For any* asynchronous data loading operation, the UI should display a loading indicator until the operation completes (success or failure), and then update to show either the data or an error message.

**Validates: Requirements 11.1, 11.2, 11.3**

### Property 10: Authentication Token Presence

*For any* API request, the Authorization header should contain a valid token retrieved from PreferenceManager, or the request should not be sent.

**Validates: Requirements 8.1, 8.2, 8.3, 8.4, 8.5**

## Error Handling

### Network Errors

1. **连接超时**：显示Toast提示"网络连接超时，请检查网络设置"
2. **服务器错误**：显示Toast提示"服务器错误，请稍后重试"
3. **认证失败**：清除本地token，跳转到登录页面

### Data Errors

1. **空数据**：显示默认占位内容（如"暂无数据"）
2. **数据格式错误**：使用默认值并记录日志
3. **图片加载失败**：显示默认图片

### User Input Errors

1. **无效操作**：显示Toast提示具体错误信息
2. **权限不足**：显示Dialog说明需要的权限

## Testing Strategy

### Unit Testing

使用JUnit和Mockito进行单元测试：

1. **ViewModel测试**：测试数据加载逻辑和状态管理
2. **API接口测试**：使用MockWebServer模拟API响应
3. **数据模型测试**：测试数据类的序列化和反序列化

### UI Testing

使用Compose Testing框架进行UI测试：

1. **导航测试**：验证点击导航按钮后页面正确切换
2. **交互测试**：验证点击卡片后正确跳转
3. **状态测试**：验证加载状态和数据显示正确

### Integration Testing

1. **端到端测试**：从登录到查看"我的"页面的完整流程
2. **API集成测试**：使用真实后端环境测试API调用
3. **图片加载测试**：测试网络图片和本地图片的加载

### Property-Based Testing

使用Kotest进行属性测试：

1. **导航状态属性测试**：生成随机的tab索引，验证导航状态一致性
2. **数据完整性属性测试**：生成随机的API响应，验证数据显示正确性
3. **UI状态属性测试**：生成随机的用户操作序列，验证UI状态正确

## Implementation Notes

### 图片资源准备

在开始实现前，需要准备以下图片资源并放置在 `app/src/main/res/drawable/` 目录：

1. **导航相关**：bg_bootm.png, home_icon.png, discover_icon.png, ai_icon.png, chat_icon.png, mine_icon.png
2. **背景图片**：bg1.png, bg2.png, bg3.png, bg4.png, bg5.png, bg_7.png
3. **默认头像**：login_ren.png

### 依赖库

需要在 `build.gradle.kts` 中添加以下依赖：

```kotlin
// Coil for image loading
implementation("io.coil-kt:coil-compose:2.5.0")

// Retrofit for networking
implementation("com.squareup.retrofit2:retrofit:2.9.0")
implementation("com.squareup.retrofit2:converter-gson:2.9.0")

// Coroutines
implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3")
```

### 颜色定义

在 `ui/theme/Color.kt` 中添加：

```kotlin
val BrownPrimary = Color(0xFF724B10)
val GrayUnselected = Color.Gray
```

### 状态管理

使用 `remember` 和 `mutableStateOf` 管理UI状态：
- 简单状态直接在Composable中管理
- 复杂业务逻辑考虑使用ViewModel

### 图片加载

使用Coil库加载网络图片：

```kotlin
AsyncImage(
    model = imageUrl,
    contentDescription = null,
    placeholder = painterResource(R.drawable.default_image),
    error = painterResource(R.drawable.default_image)
)
```
