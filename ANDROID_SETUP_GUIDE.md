# Android开发环境设置与项目初始化指南

## 一、环境准备

### 1. 安装Android Studio

1. 下载最新版本的Android Studio：[https://developer.android.com/studio](https://developer.android.com/studio)
2. 运行安装程序，按照向导完成安装
3. 首次启动时，选择"Standard"安装类型
4. 安装完成后，打开Android Studio

### 2. 配置Android SDK

1. 打开Android Studio，点击"Configure" > "SDK Manager"
2. 在"SDK Platforms"标签页中，勾选最新的Android SDK版本（建议API 34）
3. 在"SDK Tools"标签页中，勾选以下工具：
   - Android SDK Build-Tools
   - Android Emulator
   - Android SDK Platform-Tools
   - Android SDK Command-Line Tools
   - Intel x86 Emulator Accelerator (HAXM installer)
   - Kotlin Gradle Plugin
4. 点击"Apply"安装所选工具

### 3. 创建Android Virtual Device (AVD)

1. 点击"Configure" > "AVD Manager"
2. 点击"Create Virtual Device"
3. 选择一个设备配置（如Pixel 6），点击"Next"
4. 选择一个系统镜像（建议使用最新的Android版本），点击"Next"
5. 配置AVD名称和其他选项，点击"Finish"

## 二、创建项目

1. 打开Android Studio，点击"New Project"
2. 选择"Empty Activity"模板，点击"Next"
3. 配置项目信息：
   - **Name**: 好游 (或其他名称)
   - **Package name**: com.haoyou
   - **Save location**: 选择项目保存路径
   - **Language**: Kotlin
   - **Minimum SDK**: API 24 (Android 7.0)
4. 点击"Finish"创建项目

## 三、项目结构设置

按照之前提供的方案，创建以下目录结构：

```
app/src/main/java/com/haoyou/
├── activities/    # 存放Activity文件
├── api/           # 存放API相关文件
├── models/        # 存放数据模型
└── utils/         # 存放工具类
```

## 四、导入代码

### 1. 修改build.gradle文件

打开`app/build.gradle`文件，添加以下依赖：

```gradle
dependencies {
    // Retrofit for API calls
    implementation 'com.squareup.retrofit2:retrofit:2.9.0'
    implementation 'com.squareup.retrofit2:converter-gson:2.9.0'
    implementation 'com.squareup.okhttp3:okhttp:4.12.0'
    implementation 'com.squareup.okhttp3:logging-interceptor:4.12.0'
    
    // Coroutines for asynchronous operations
    implementation 'org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3'
}
```

### 2. 创建API相关文件

1. 在`api/`目录下创建：
   - `ApiService.kt` - API接口定义
   - `RetrofitClient.kt` - Retrofit配置

### 3. 创建数据模型

在`models/`目录下创建：
- `BaseResponse.kt` - 基础响应模型
- `LoginRequest.kt` - 登录请求模型
- `LoginResponse.kt` - 登录响应模型
- `RegisterRequest.kt` - 注册请求模型
- `RegisterResponse.kt` - 注册响应模型
- `VerificationCodeRequest.kt` - 验证码请求模型

### 4. 创建工具类

在`utils/`目录下创建：
- `SharedPreferencesManager.kt` - 本地存储管理
- `ValidationUtils.kt` - 验证工具类

### 5. 创建Activity

在`activities/`目录下创建：
- `LoginActivity.kt` - 登录页面
- `RegisterActivity.kt` - 注册页面

### 6. 创建布局文件

在`res/layout/`目录下创建：
- `activity_login.xml` - 登录页面布局
- `activity_register.xml` - 注册页面布局

### 7. 配置资源文件

1. 在`res/values/`目录下创建/修改：
   - `colors.xml` - 颜色配置
   - `strings.xml` - 字符串资源

2. 在`res/values/styles.xml`中配置主题：
   ```xml
   <style name="AppTheme.NoActionBar">
       <item name="windowActionBar">false</item>
       <item name="windowNoTitle">true</item>
   </style>
   ```

3. 修改`AndroidManifest.xml`：
   - 添加`INTERNET`权限
   - 配置Activity

## 五、运行项目

1. 点击工具栏中的"Run"按钮（绿色三角形）
2. 选择之前创建的AVD
3. 等待应用安装并启动

## 六、常见问题与解决方案

### 1. 网络请求失败

**问题**：应用无法连接到API
**解决方案**：
- 确保API地址正确（修改`RetrofitClient.kt`中的`BASE_URL`）
- 检查网络连接
- 确保设备/模拟器可以访问互联网
- 检查API服务器是否正常运行

### 2. 编译错误

**问题**：代码编译失败
**解决方案**：
- 检查依赖版本是否兼容
- 确保所有导入语句正确
- 检查语法错误
- 点击"File" > "Invalidate Caches / Restart"清理缓存并重启

### 3. 布局显示异常

**问题**：页面布局与预期不符
**解决方案**：
- 使用Android Studio的布局编辑器检查布局
- 确保所有约束条件正确
- 检查资源文件是否正确引用

### 4. 运行时错误

**问题**：应用运行时崩溃
**解决方案**：
- 查看Logcat中的错误信息
- 检查空指针异常
- 确保所有必要的权限已添加

## 七、调试技巧

1. **使用Logcat**：在Android Studio中查看应用运行日志
2. **断点调试**：在代码中设置断点，逐行调试
3. **Network Inspector**：检查网络请求和响应
4. **Layout Inspector**：实时查看和修改布局

## 八、后续步骤

1. 实现主页面功能
2. 集成地图功能（如果需要）
3. 添加更多功能模块
4. 进行测试和优化
5. 准备发布应用

## 九、参考资源

- [Android官方文档](https://developer.android.com/)
- [Retrofit官方文档](https://square.github.io/retrofit/)
- [Kotlin官方文档](https://kotlinlang.org/docs/home.html)
- [Material Components for Android](https://material.io/develop/android)

---

按照以上步骤，您应该能够成功创建并运行Android登录注册功能。如果遇到任何问题，请参考常见问题部分或查阅相关文档。