# 登录注册功能Android转换方案

## 项目结构建议

```
app/
├── src/main/
│   ├── java/com/haoyou/
│   │   ├── activities/
│   │   │   ├── LoginActivity.kt      # 登录页面
│   │   │   └── RegisterActivity.kt   # 注册页面
│   │   ├── api/
│   │   │   ├── ApiService.kt         # API接口定义
│   │   │   └── RetrofitClient.kt     # Retrofit配置
│   │   ├── models/
│   │   │   ├── LoginResponse.kt      # 登录响应模型
│   │   │   ├── RegisterResponse.kt   # 注册响应模型
│   │   │   └── VerificationCodeRequest.kt # 验证码请求模型
│   │   ├── utils/
│   │   │   ├── SharedPreferencesManager.kt # 本地存储管理
│   │   │   └── ValidationUtils.kt    # 验证工具类
│   │   └── App.kt                    # 应用入口
│   └── res/
│       ├── layout/
│       │   ├── activity_login.xml    # 登录页面布局
│       │   └── activity_register.xml # 注册页面布局
│       └── values/
│           ├── colors.xml            # 颜色配置
│           └── strings.xml           # 字符串资源
└── build.gradle                      # 项目依赖
```

## 1. 依赖配置 (build.gradle)

```gradle
plugins {
    id 'com.android.application'
    id 'org.jetbrains.kotlin.android'
}

android {
    compileSdk 34

    defaultConfig {
        applicationId "com.haoyou"
        minSdk 24
        targetSdk 34
        versionCode 1
        versionName "1.0"

        testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"
    }

    buildTypes {
        release {
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_1_8
        targetCompatibility JavaVersion.VERSION_1_8
    }
    kotlinOptions {
        jvmTarget = '1.8'
    }
    viewBinding {
        enabled = true
    }
}

dependencies {
    implementation 'androidx.core:core-ktx:1.12.0'
    implementation 'androidx.appcompat:appcompat:1.6.1'
    implementation 'com.google.android.material:material:1.11.0'
    implementation 'androidx.constraintlayout:constraintlayout:2.1.4'
    
    // Retrofit for API calls
    implementation 'com.squareup.retrofit2:retrofit:2.9.0'
    implementation 'com.squareup.retrofit2:converter-gson:2.9.0'
    implementation 'com.squareup.okhttp3:okhttp:4.12.0'
    implementation 'com.squareup.okhttp3:logging-interceptor:4.12.0'
    
    // Coroutines for asynchronous operations
    implementation 'org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3'
    
    testImplementation 'junit:junit:4.13.2'
    androidTestImplementation 'androidx.test.ext:junit:1.1.5'
    androidTestImplementation 'androidx.test.espresso:espresso-core:3.5.1'
}
```

## 2. API接口定义 (ApiService.kt)

```kotlin
package com.haoyou.api

import com.haoyou.models.*
import retrofit2.Response
import retrofit2.http.Body
import retrofit2.http.POST

interface ApiService {
    // 发送验证码
    @POST("/api/auth/send-code")
    suspend fun sendVerificationCode(@Body request: VerificationCodeRequest): Response<BaseResponse>
    
    // 用户注册
    @POST("/api/auth/register")
    suspend fun registerUser(@Body request: RegisterRequest): Response<RegisterResponse>
    
    // 密码登录
    @POST("/api/auth/login")
    suspend fun loginWithPassword(@Body request: LoginRequest): Response<LoginResponse>
    
    // 验证码登录
    @POST("/api/auth/login-by-code")
    suspend fun loginWithCode(@Body request: LoginWithCodeRequest): Response<LoginResponse>
    
    // 检查七天免密登录状态
    @POST("/api/auth/check-auto-login")
    suspend fun checkAutoLogin(@Body request: CheckAutoLoginRequest): Response<CheckAutoLoginResponse>
}
```

## 3. Retrofit配置 (RetrofitClient.kt)

```kotlin
package com.haoyou.api

import okhttp3.Interceptor
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.Response
import okhttp3.logging.HttpLoggingInterceptor
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory

object RetrofitClient {
    private const val BASE_URL = "http://your-api-base-url/" // 替换为实际API地址
    
    private val loggingInterceptor = HttpLoggingInterceptor().apply {
        level = HttpLoggingInterceptor.Level.BODY
    }
    
    private val authInterceptor = object : Interceptor {
        override fun intercept(chain: Interceptor.Chain): Response {
            val request = chain.request()
            val newRequest: Request = request.newBuilder()
                .addHeader("Content-Type", "application/json")
                // 添加token如果存在
                .build()
            return chain.proceed(newRequest)
        }
    }
    
    private val okHttpClient = OkHttpClient.Builder()
        .addInterceptor(loggingInterceptor)
        .addInterceptor(authInterceptor)
        .build()
    
    val apiService: ApiService by lazy {
        Retrofit.Builder()
            .baseUrl(BASE_URL)
            .client(okHttpClient)
            .addConverterFactory(GsonConverterFactory.create())
            .build()
            .create(ApiService::class.java)
    }
}
```

## 4. 数据模型定义

### 基础响应模型

```kotlin
package com.haoyou.models

open class BaseResponse {
    val code: Int? = null
    val message: String? = null
}
```

### 登录请求模型

```kotlin
package com.haoyou.models

data class LoginRequest(
    val phone: String,
    val password: String,
    val userType: String = "user"
)
```

### 验证码登录请求模型

```kotlin
package com.haoyou.models

data class LoginWithCodeRequest(
    val phone: String,
    val verificationCode: String,
    val userType: String = "user"
)
```

### 登录响应模型

```kotlin
package com.haoyou.models

data class LoginResponse(
    val code: Int,
    val message: String,
    val data: LoginData?
)

data class LoginData(
    val token: String,
    val phone: String,
    val userType: String,
    val userId: String,
    val username: String
)
```

### 注册请求模型

```kotlin
package com.haoyou.models

data class RegisterRequest(
    val phone: String,
    val username: String,
    val verificationCode: String,
    val password: String,
    val confirmPassword: String,
    val userProfilePic: String? = null,
    val userType: String = "user"
)
```

### 注册响应模型

```kotlin
package com.haoyou.models

data class RegisterResponse(
    val code: Int,
    val message: String,
    val data: RegisterData?
)

data class RegisterData(
    val token: String,
    val phone: String,
    val userType: String,
    val userId: String,
    val username: String
)
```

### 验证码请求模型

```kotlin
package com.haoyou.models

data class VerificationCodeRequest(
    val phone: String
)
```

### 检查免密登录请求模型

```kotlin
package com.haoyou.models

data class CheckAutoLoginRequest(
    val phone: String,
    val userType: String = "user"
)
```

### 检查免密登录响应模型

```kotlin
package com.haoyou.models

data class CheckAutoLoginResponse(
    val code: Int,
    val message: String,
    val data: CheckAutoLoginData?
)

data class CheckAutoLoginData(
    val canAutoLogin: Boolean
)
```

## 5. 本地存储管理 (SharedPreferencesManager.kt)

```kotlin
package com.haoyou.utils

import android.content.Context
import android.content.SharedPreferences

class SharedPreferencesManager(context: Context) {
    private val sharedPreferences: SharedPreferences = 
        context.getSharedPreferences("haoyou_prefs", Context.MODE_PRIVATE)
    
    companion object {
        private const val KEY_TOKEN = "auth_token"
        private const val KEY_PHONE = "user_phone"
        private const val KEY_USER_TYPE = "user_type"
        private const val KEY_USER_ID = "user_id"
        private const val KEY_USERNAME = "username"
        private const val KEY_LOGIN_TIME = "login_time"
        private const val KEY_LOGIN_TYPE = "login_type"
    }
    
    fun saveLoginData(token: String, phone: String, userType: String, userId: String, username: String) {
        sharedPreferences.edit()
            .putString(KEY_TOKEN, token)
            .putString(KEY_PHONE, phone)
            .putString(KEY_USER_TYPE, userType)
            .putString(KEY_USER_ID, userId)
            .putString(KEY_USERNAME, username)
            .putLong(KEY_LOGIN_TIME, System.currentTimeMillis())
            .apply()
    }
    
    fun getToken(): String? {
        return sharedPreferences.getString(KEY_TOKEN, null)
    }
    
    fun getPhone(): String? {
        return sharedPreferences.getString(KEY_PHONE, null)
    }
    
    fun getUserType(): String? {
        return sharedPreferences.getString(KEY_USER_TYPE, "user")
    }
    
    fun clearLoginData() {
        sharedPreferences.edit()
            .remove(KEY_TOKEN)
            .remove(KEY_PHONE)
            .remove(KEY_USER_TYPE)
            .remove(KEY_USER_ID)
            .remove(KEY_USERNAME)
            .remove(KEY_LOGIN_TIME)
            .apply()
    }
    
    fun isLoggedIn(): Boolean {
        return getToken() != null
    }
}
```

## 6. 登录页面实现

### XML布局 (activity_login.xml)

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="@drawable/chat_background">

    <com.google.android.material.appbar.MaterialToolbar
        android:id="@+id/toolbar"
        android:layout_width="match_parent"
        android:layout_height="?attr/actionBarSize"
        android:background="@android:color/transparent"
        app:layout_constraintTop_toTopOf="parent"
        app:title="登录"
        app:titleTextColor="@color/text_primary"
        app:titleTextAppearance="@style/TextAppearance.TitleLarge" />

    <androidx.cardview.widget.CardView
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_margin="16dp"
        android:background="@color/card_background"
        app:cardCornerRadius="16dp"
        app:cardElevation="4dp"
        app:layout_constraintTop_toBottomOf="@+id/toolbar"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent">

        <androidx.constraintlayout.widget.ConstraintLayout
            android:layout_width="match_parent"
            android:layout_height="match_parent"
            android:padding="20dp">

            <!-- 登录模式切换 -->
            <com.google.android.material.tabs.TabLayout
                android:id="@+id/tab_layout"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                app:layout_constraintTop_toTopOf="parent"
                app:tabMode="fixed"
                app:tabGravity="fill">
                <com.google.android.material.tabs.TabItem
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="密码登录" />
                <com.google.android.material.tabs.TabItem
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="验证码登录" />
            </com.google.android.material.tabs.TabLayout>

            <!-- 登录身份选择 -->
            <com.google.android.material.radiogroup.MaterialRadioGroup
                android:id="@+id/user_type_group"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:orientation="horizontal"
                android:layout_marginTop="16dp"
                app:layout_constraintTop_toBottomOf="@+id/tab_layout">

                <com.google.android.material.radiobutton.MaterialRadioButton
                    android:id="@+id/radio_user"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="普通用户"
                    android:checked="true" />

                <com.google.android.material.radiobutton.MaterialRadioButton
                    android:id="@+id/radio_admin"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="管理员"
                    android:layout_marginStart="24dp" />
            </com.google.android.material.radiogroup.MaterialRadioGroup>

            <!-- 手机号输入 -->
            <com.google.android.material.textfield.TextInputLayout
                android:id="@+id/input_phone"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="16dp"
                app:layout_constraintTop_toBottomOf="@+id/user_type_group"
                app:hint="手机号">

                <com.google.android.material.textfield.TextInputEditText
                    android:id="@+id/edit_phone"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:inputType="phone"
                    android:maxLength="11" />
            </com.google.android.material.textfield.TextInputLayout>

            <!-- 密码输入 -->
            <com.google.android.material.textfield.TextInputLayout
                android:id="@+id/input_password"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="16dp"
                app:layout_constraintTop_toBottomOf="@+id/input_phone"
                app:hint="密码"
                app:passwordToggleEnabled="true">

                <com.google.android.material.textfield.TextInputEditText
                    android:id="@+id/edit_password"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:inputType="textPassword" />
            </com.google.android.material.textfield.TextInputLayout>

            <!-- 验证码输入 -->
            <androidx.constraintlayout.widget.ConstraintLayout
                android:id="@+id/code_layout"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="16dp"
                android:visibility="gone"
                app:layout_constraintTop_toBottomOf="@+id/input_phone">

                <com.google.android.material.textfield.TextInputLayout
                    android:id="@+id/input_code"
                    android:layout_width="0dp"
                    android:layout_height="wrap_content"
                    app:layout_constraintTop_toTopOf="parent"
                    app:layout_constraintStart_toStartOf="parent"
                    app:layout_constraintEnd_toStartOf="@+id/btn_send_code"
                    app:hint="验证码">

                    <com.google.android.material.textfield.TextInputEditText
                        android:id="@+id/edit_code"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:inputType="number"
                        android:maxLength="6" />
                </com.google.android.material.textfield.TextInputLayout>

                <com.google.android.material.button.MaterialButton
                    android:id="@+id/btn_send_code"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="获取验证码"
                    app:layout_constraintTop_toTopOf="parent"
                    app:layout_constraintEnd_toEndOf="parent"
                    android:layout_marginStart="8dp" />
            </androidx.constraintlayout.widget.ConstraintLayout>

            <!-- 登录按钮 -->
            <com.google.android.material.button.MaterialButton
                android:id="@+id/btn_login"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:text="登录"
                android:textAllCaps="false"
                app:layout_constraintTop_toBottomOf="@+id/input_password"
                app:backgroundTint="@color/login_button"
                android:layout_marginTop="24dp" />

            <!-- 注册链接 -->
            <TextView
                android:id="@+id/tv_register"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:text="没有账号？去注册"
                android:textColor="@color/login_primary"
                android:textAlignment="textEnd"
                android:layout_marginTop="16dp"
                app:layout_constraintTop_toBottomOf="@+id/btn_login" />
        </androidx.constraintlayout.widget.ConstraintLayout>
    </androidx.cardview.widget.CardView>

    <!-- 加载对话框 -->
    <ProgressBar
        android:id="@+id/progress_bar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:visibility="gone"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>
</androidx.constraintlayout.widget.ConstraintLayout>
```

### Kotlin代码 (LoginActivity.kt)

```kotlin
package com.haoyou.activities

import android.content.Intent
import android.os.Bundle
import android.text.Editable
import android.text.TextWatcher
import android.util.Log
import android.view.View
import android.widget.CompoundButton
import androidx.appcompat.app.AppCompatActivity
import androidx.core.widget.addTextChangedListener
import com.google.android.material.tabs.TabLayout
import com.haoyou.R
import com.haoyou.api.RetrofitClient
import com.haoyou.models.LoginRequest
import com.haoyou.models.LoginWithCodeRequest
import com.haoyou.models.VerificationCodeRequest
import com.haoyou.utils.SharedPreferencesManager
import com.haoyou.utils.ValidationUtils
import kotlinx.android.synthetic.main.activity_login.*
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

class LoginActivity : AppCompatActivity() {

    private val TAG = "LoginActivity"
    private var isPasswordLogin = true
    private var userType = "user"
    private var countdown = 0
    private lateinit var sharedPreferencesManager: SharedPreferencesManager

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_login)
        sharedPreferencesManager = SharedPreferencesManager(this)
        
        // 自动填充上次登录的手机号
        val lastPhone = sharedPreferencesManager.getPhone()
        if (lastPhone != null && ValidationUtils.isValidPhone(lastPhone)) {
            edit_phone.setText(lastPhone)
        }

        // 登录模式切换
        tab_layout.addOnTabSelectedListener(object : TabLayout.OnTabSelectedListener {
            override fun onTabSelected(tab: TabLayout.Tab?) {
                isPasswordLogin = tab?.position == 0
                updateLoginMode()
            }

            override fun onTabUnselected(tab: TabLayout.Tab?) {}
            override fun onTabReselected(tab: TabLayout.Tab?) {}
        })

        // 用户类型选择
        radio_user.setOnCheckedChangeListener { _, isChecked ->
            if (isChecked) userType = "user"
        }
        radio_admin.setOnCheckedChangeListener { _, isChecked ->
            if (isChecked) userType = "admin"
        }

        // 发送验证码按钮点击
        btn_send_code.setOnClickListener {
            sendVerificationCode()
        }

        // 登录按钮点击
        btn_login.setOnClickListener {
            if (isPasswordLogin) {
                loginWithPassword()
            } else {
                loginWithCode()
            }
        }

        // 注册链接点击
        tv_register.setOnClickListener {
            startActivity(Intent(this, RegisterActivity::class.java))
        }
    }

    private fun updateLoginMode() {
        if (isPasswordLogin) {
            input_password.visibility = View.VISIBLE
            code_layout.visibility = View.GONE
        } else {
            input_password.visibility = View.GONE
            code_layout.visibility = View.VISIBLE
        }
    }

    private fun sendVerificationCode() {
        val phone = edit_phone.text.toString().trim()
        if (!ValidationUtils.isValidPhone(phone)) {
            input_phone.error = "请输入正确的手机号"
            return
        }

        CoroutineScope(Dispatchers.IO).launch {
            try {
                val response = RetrofitClient.apiService.sendVerificationCode(
                    VerificationCodeRequest(phone)
                )

                withContext(Dispatchers.Main) {
                    if (response.isSuccessful && response.body()?.code == 200) {
                        startCountdown()
                        showToast("验证码已发送")
                    } else {
                        showToast(response.body()?.message ?: "发送验证码失败")
                    }
                }
            } catch (e: Exception) {
                Log.e(TAG, "发送验证码失败: ${e.message}")
                withContext(Dispatchers.Main) {
                    showToast("网络错误，请稍后重试")
                }
            }
        }
    }

    private fun startCountdown() {
        countdown = 60
        btn_send_code.isEnabled = false
        btn_send_code.text = "重试(${countdown}s)"

        val timer = kotlin.concurrent.timer(period = 1000) { 
            countdown--
            runOnUiThread { 
                btn_send_code.text = "重试(${countdown}s)"
                if (countdown <= 0) {
                    cancel()
                    btn_send_code.isEnabled = true
                    btn_send_code.text = "获取验证码"
                }
            }
        }
    }

    private fun loginWithPassword() {
        val phone = edit_phone.text.toString().trim()
        val password = edit_password.text.toString().trim()

        if (!ValidationUtils.isValidPhone(phone)) {
            input_phone.error = "请输入正确的手机号"
            return
        }

        if (password.length < 6) {
            input_password.error = "密码长度至少为6位"
            return
        }

        progress_bar.visibility = View.VISIBLE

        CoroutineScope(Dispatchers.IO).launch {
            try {
                val response = RetrofitClient.apiService.loginWithPassword(
                    LoginRequest(phone, password, userType)
                )

                withContext(Dispatchers.Main) {
                    progress_bar.visibility = View.GONE
                    if (response.isSuccessful && response.body()?.code == 200) {
                        val loginData = response.body()?.data
                        if (loginData != null) {
                            sharedPreferencesManager.saveLoginData(
                                loginData.token,
                                loginData.phone,
                                loginData.userType,
                                loginData.userId,
                                loginData.username
                            )
                            showToast("登录成功")
                            // 跳转到主页面
                            // startActivity(Intent(this@LoginActivity, MainActivity::class.java))
                            finish()
                        }
                    } else {
                        showToast(response.body()?.message ?: "登录失败")
                    }
                }
            } catch (e: Exception) {
                Log.e(TAG, "登录失败: ${e.message}")
                withContext(Dispatchers.Main) {
                    progress_bar.visibility = View.GONE
                    showToast("网络错误，请稍后重试")
                }
            }
        }
    }

    private fun loginWithCode() {
        val phone = edit_phone.text.toString().trim()
        val code = edit_code.text.toString().trim()

        if (!ValidationUtils.isValidPhone(phone)) {
            input_phone.error = "请输入正确的手机号"
            return
        }

        if (!ValidationUtils.isValidCode(code)) {
            input_code.error = "请输入6位验证码"
            return
        }

        progress_bar.visibility = View.VISIBLE

        CoroutineScope(Dispatchers.IO).launch {
            try {
                val response = RetrofitClient.apiService.loginWithCode(
                    LoginWithCodeRequest(phone, code, userType)
                )

                withContext(Dispatchers.Main) {
                    progress_bar.visibility = View.GONE
                    if (response.isSuccessful && response.body()?.code == 200) {
                        val loginData = response.body()?.data
                        if (loginData != null) {
                            sharedPreferencesManager.saveLoginData(
                                loginData.token,
                                loginData.phone,
                                loginData.userType,
                                loginData.userId,
                                loginData.username
                            )
                            showToast("登录成功")
                            // 跳转到主页面
                            // startActivity(Intent(this@LoginActivity, MainActivity::class.java))
                            finish()
                        }
                    } else {
                        showToast(response.body()?.message ?: "登录失败")
                    }
                }
            } catch (e: Exception) {
                Log.e(TAG, "登录失败: ${e.message}")
                withContext(Dispatchers.Main) {
                    progress_bar.visibility = View.GONE
                    showToast("网络错误，请稍后重试")
                }
            }
        }
    }

    private fun showToast(message: String) {
        com.google.android.material.snackbar.Snackbar.make(
            findViewById(android.R.id.content),
            message,
            com.google.android.material.snackbar.Snackbar.LENGTH_SHORT
        ).show()
    }
}
```

## 7. 注册页面实现

### XML布局 (activity_register.xml)

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="@drawable/chat_background">

    <com.google.android.material.appbar.MaterialToolbar
        android:id="@+id/toolbar"
        android:layout_width="match_parent"
        android:layout_height="?attr/actionBarSize"
        android:background="@android:color/transparent"
        app:layout_constraintTop_toTopOf="parent"
        app:title="注册"
        app:titleTextColor="@color/text_primary"
        app:titleTextAppearance="@style/TextAppearance.TitleLarge" />

    <androidx.cardview.widget.CardView
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_margin="16dp"
        android:background="@color/card_background"
        app:cardCornerRadius="16dp"
        app:cardElevation="4dp"
        app:layout_constraintTop_toBottomOf="@+id/toolbar"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent">

        <androidx.constraintlayout.widget.ConstraintLayout
            android:layout_width="match_parent"
            android:layout_height="match_parent"
            android:padding="20dp">

            <!-- 用户名输入 -->
            <com.google.android.material.textfield.TextInputLayout
                android:id="@+id/input_username"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                app:layout_constraintTop_toTopOf="parent"
                app:hint="用户名">

                <com.google.android.material.textfield.TextInputEditText
                    android:id="@+id/edit_username"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content" />
            </com.google.android.material.textfield.TextInputLayout>

            <!-- 手机号输入 -->
            <com.google.android.material.textfield.TextInputLayout
                android:id="@+id/input_phone"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="16dp"
                app:layout_constraintTop_toBottomOf="@+id/input_username"
                app:hint="手机号">

                <com.google.android.material.textfield.TextInputEditText
                    android:id="@+id/edit_phone"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:inputType="phone"
                    android:maxLength="11" />
            </com.google.android.material.textfield.TextInputLayout>

            <!-- 验证码输入 -->
            <androidx.constraintlayout.widget.ConstraintLayout
                android:id="@+id/code_layout"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="16dp"
                app:layout_constraintTop_toBottomOf="@+id/input_phone">

                <com.google.android.material.textfield.TextInputLayout
                    android:id="@+id/input_code"
                    android:layout_width="0dp"
                    android:layout_height="wrap_content"
                    app:layout_constraintTop_toTopOf="parent"
                    app:layout_constraintStart_toStartOf="parent"
                    app:layout_constraintEnd_toStartOf="@+id/btn_send_code"
                    app:hint="验证码">

                    <com.google.android.material.textfield.TextInputEditText
                        android:id="@+id/edit_code"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:inputType="number"
                        android:maxLength="6" />
                </com.google.android.material.textfield.TextInputLayout>

                <com.google.android.material.button.MaterialButton
                    android:id="@+id/btn_send_code"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="获取验证码"
                    app:layout_constraintTop_toTopOf="parent"
                    app:layout_constraintEnd_toEndOf="parent"
                    android:layout_marginStart="8dp" />
            </androidx.constraintlayout.widget.ConstraintLayout>

            <!-- 密码输入 -->
            <com.google.android.material.textfield.TextInputLayout
                android:id="@+id/input_password"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="16dp"
                app:layout_constraintTop_toBottomOf="@+id/code_layout"
                app:hint="设置密码"
                app:passwordToggleEnabled="true">

                <com.google.android.material.textfield.TextInputEditText
                    android:id="@+id/edit_password"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:inputType="textPassword" />
            </com.google.android.material.textfield.TextInputLayout>

            <!-- 确认密码输入 -->
            <com.google.android.material.textfield.TextInputLayout
                android:id="@+id/input_confirm_password"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="16dp"
                app:layout_constraintTop_toBottomOf="@+id/input_password"
                app:hint="确认密码"
                app:passwordToggleEnabled="true">

                <com.google.android.material.textfield.TextInputEditText
                    android:id="@+id/edit_confirm_password"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:inputType="textPassword" />
            </com.google.android.material.textfield.TextInputLayout>

            <!-- 注册按钮 -->
            <com.google.android.material.button.MaterialButton
                android:id="@+id/btn_register"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:text="注册"
                android:textAllCaps="false"
                app:layout_constraintTop_toBottomOf="@+id/input_confirm_password"
                app:backgroundTint="@color/register_button"
                android:layout_marginTop="24dp" />

            <!-- 登录链接 -->
            <TextView
                android:id="@+id/tv_login"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:text="已有账号？去登录"
                android:textColor="@color/login_primary"
                android:textAlignment="textEnd"
                android:layout_marginTop="16dp"
                app:layout_constraintTop_toBottomOf="@+id/btn_register" />
        </androidx.constraintlayout.widget.ConstraintLayout>
    </androidx.cardview.widget.CardView>

    <!-- 加载对话框 -->
    <ProgressBar
        android:id="@+id/progress_bar"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:visibility="gone"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>
```

### Kotlin代码 (RegisterActivity.kt)

```kotlin
package com.haoyou.activities

import android.content.Intent
import android.os.Bundle
import android.util.Log
import android.view.View
import androidx.appcompat.app.AppCompatActivity
import com.haoyou.R
import com.haoyou.api.RetrofitClient
import com.haoyou.models.RegisterRequest
import com.haoyou.models.VerificationCodeRequest
import com.haoyou.utils.SharedPreferencesManager
import com.haoyou.utils.ValidationUtils
import kotlinx.android.synthetic.main.activity_register.*
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

class RegisterActivity : AppCompatActivity() {

    private val TAG = "RegisterActivity"
    private var countdown = 0
    private lateinit var sharedPreferencesManager: SharedPreferencesManager

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_register)
        sharedPreferencesManager = SharedPreferencesManager(this)

        // 发送验证码按钮点击
        btn_send_code.setOnClickListener {
            sendVerificationCode()
        }

        // 注册按钮点击
        btn_register.setOnClickListener {
            registerUser()
        }

        // 登录链接点击
        tv_login.setOnClickListener {
            startActivity(Intent(this, LoginActivity::class.java))
            finish()
        }
    }

    private fun sendVerificationCode() {
        val phone = edit_phone.text.toString().trim()
        if (!ValidationUtils.isValidPhone(phone)) {
            input_phone.error = "请输入正确的手机号"
            return
        }

        CoroutineScope(Dispatchers.IO).launch {
            try {
                val response = RetrofitClient.apiService.sendVerificationCode(
                    VerificationCodeRequest(phone)
                )

                withContext(Dispatchers.Main) {
                    if (response.isSuccessful && response.body()?.code == 200) {
                        startCountdown()
                        showToast("验证码已发送")
                    } else {
                        showToast(response.body()?.message ?: "发送验证码失败")
                    }
                }
            } catch (e: Exception) {
                Log.e(TAG, "发送验证码失败: ${e.message}")
                withContext(Dispatchers.Main) {
                    showToast("网络错误，请稍后重试")
                }
            }
        }
    }

    private fun startCountdown() {
        countdown = 60
        btn_send_code.isEnabled = false
        btn_send_code.text = "重试(${countdown}s)"

        val timer = kotlin.concurrent.timer(period = 1000) { 
            countdown--
            runOnUiThread { 
                btn_send_code.text = "重试(${countdown}s)"
                if (countdown <= 0) {
                    cancel()
                    btn_send_code.isEnabled = true
                    btn_send_code.text = "获取验证码"
                }
            }
        }
    }

    private fun registerUser() {
        val username = edit_username.text.toString().trim()
        val phone = edit_phone.text.toString().trim()
        val code = edit_code.text.toString().trim()
        val password = edit_password.text.toString()
        val confirmPassword = edit_confirm_password.text.toString()

        // 验证输入
        if (username.isEmpty()) {
            input_username.error = "用户名不能为空"
            return
        }

        if (!ValidationUtils.isValidPhone(phone)) {
            input_phone.error = "请输入正确的手机号"
            return
        }

        if (!ValidationUtils.isValidCode(code)) {
            input_code.error = "请输入6位验证码"
            return
        }

        if (password.length < 6) {
            input_password.error = "密码长度至少为6位"
            return
        }

        if (password != confirmPassword) {
            input_confirm_password.error = "两次输入的密码不一致"
            return
        }

        progress_bar.visibility = View.VISIBLE

        CoroutineScope(Dispatchers.IO).launch {
            try {
                val response = RetrofitClient.apiService.registerUser(
                    RegisterRequest(
                        phone = phone,
                        username = username,
                        verificationCode = code,
                        password = password,
                        confirmPassword = confirmPassword
                    )
                )

                withContext(Dispatchers.Main) {
                    progress_bar.visibility = View.GONE
                    if (response.isSuccessful && response.body()?.code == 200) {
                        val registerData = response.body()?.data
                        if (registerData != null) {
                            sharedPreferencesManager.saveLoginData(
                                registerData.token,
                                registerData.phone,
                                registerData.userType,
                                registerData.userId,
                                registerData.username
                            )
                            showToast("注册成功！")
                            // 跳转到主页面
                            // startActivity(Intent(this@RegisterActivity, MainActivity::class.java))
                            finish()
                        }
                    } else {
                        showToast(response.body()?.message ?: "注册失败")
                    }
                }
            } catch (e: Exception) {
                Log.e(TAG, "注册失败: ${e.message}")
                withContext(Dispatchers.Main) {
                    progress_bar.visibility = View.GONE
                    showToast("网络错误，请稍后重试")
                }
            }
        }
    }

    private fun showToast(message: String) {
        com.google.android.material.snackbar.Snackbar.make(
            findViewById(android.R.id.content),
            message,
            com.google.android.material.snackbar.Snackbar.LENGTH_SHORT
        ).show()
    }
}
```

## 8. 工具类

### 验证工具类 (ValidationUtils.kt)

```kotlin
package com.haoyou.utils

object ValidationUtils {
    // 验证手机号
    fun isValidPhone(phone: String): Boolean {
        return Regex("^1[3-9]\\d{9}$").matches(phone)
    }

    // 验证验证码
    fun isValidCode(code: String): Boolean {
        return Regex("^\\d{6}$").matches(code)
    }

    // 验证密码
    fun isValidPassword(password: String): Boolean {
        return password.length >= 6
    }
}
```

## 9. 资源文件

### 颜色配置 (colors.xml)

```xml
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="colorPrimary">@color/login_primary</color>
    <color name="colorPrimaryDark">@color/login_primary_dark</color>
    <color name="colorAccent">@color/login_primary</color>
    
    <!-- 登录相关颜色 -->
    <color name="login_primary">#a8b78c</color>
    <color name="login_primary_dark">#8d9a75</color>
    <color name="login_secondary">#e0c6c4</color>
    
    <!-- 文本颜色 -->
    <color name="text_primary">#724B10</color>
    <color name="text_secondary">#9E7D45</color>
    
    <!-- 背景颜色 -->
    <color name="card_background">#FFFFFF</color>
    <color name="button_background">#a8b78c</color>
    <color name="register_button">#a8b78c</color>
    <color name="login_button">#a8b78c</color>
</resources>
```

### 字符串资源 (strings.xml)

```xml
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">好游</string>
    
    <!-- 登录页面 -->
    <string name="title_login">登录</string>
    <string name="hint_phone">手机号</string>
    <string name="hint_password">密码</string>
    <string name="hint_code">验证码</string>
    <string name="btn_login">登录</string>
    <string name="btn_send_code">获取验证码</string>
    <string name="tab_password_login">密码登录</string>
    <string name="tab_code_login">验证码登录</string>
    <string name="radio_user">普通用户</string>
    <string name="radio_admin">管理员</string>
    <string name="link_register">没有账号？去注册</string>
    
    <!-- 注册页面 -->
    <string name="title_register">注册</string>
    <string name="hint_username">用户名</string>
    <string name="hint_confirm_password">确认密码</string>
    <string name="btn_register">注册</string>
    <string name="link_login">已有账号？去登录</string>
    
    <!-- 错误提示 -->
    <string name="error_invalid_phone">请输入正确的手机号</string>
    <string name="error_invalid_code">请输入6位验证码</string>
    <string name="error_invalid_password">密码长度至少为6位</string>
    <string name="error_password_mismatch">两次输入的密码不一致</string>
    <string name="error_empty_username">用户名不能为空</string>
    
    <!-- 成功提示 -->
    <string name="success_login">登录成功</string>
    <string name="success_register">注册成功</string>
    <string name="success_code_sent">验证码已发送</string>
    
    <!-- 网络错误 -->
    <string name="error_network">网络错误，请稍后重试</string>
</resources>
```

## 10. 配置文件

### AndroidManifest.xml 配置

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.haoyou">

    <uses-permission android:name="android.permission.INTERNET" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme">
        
        <!-- 登录页面 -->
        <activity
            android:name=".activities.LoginActivity"
            android:label="@string/title_login"
            android:theme="@style/AppTheme.NoActionBar">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
        
        <!-- 注册页面 -->
        <activity
            android:name=".activities.RegisterActivity"
            android:label="@string/title_register"
            android:theme="@style/AppTheme.NoActionBar" />
    </application>

</manifest>
```

### 主题配置 (styles.xml)

```xml
<resources>
    <!-- Base application theme. -->
    <style name="AppTheme" parent="Theme.MaterialComponents.Light.DarkActionBar">
        <!-- Customize your theme here. -->
        <item name="colorPrimary">@color/login_primary</item>
        <item name="colorPrimaryDark">@color/login_primary_dark</item>
        <item name="colorAccent">@color/login_primary</item>
        <item name="android:windowBackground">@color/card_background</item>
    </style>

    <style name="AppTheme.NoActionBar">
        <item name="windowActionBar">false</item>
        <item name="windowNoTitle">true</item>
        <item name="android:windowBackground">@color/card_background</item>
    </style>
</resources>
```

## 11. 实现注意事项

1. **API地址配置**：需要将 `RetrofitClient.kt` 中的 `BASE_URL` 替换为实际的API地址。

2. **权限配置**：确保在 `AndroidManifest.xml` 中添加了 `INTERNET` 权限。

3. **背景图片**：需要将前端的背景图片添加到Android项目的 `res/drawable` 目录下，并在XML布局中引用。

4. **证书验证**：在生产环境中，建议配置SSL证书验证，以确保通信安全。

5. **错误处理**：当前实现中的错误处理较为简单，在实际项目中可以进一步完善，包括更详细的错误提示和重试机制。

6. **性能优化**：可以考虑添加输入防抖、缓存机制等优化措施。

7. **用户体验**：可以添加更多的加载状态提示和动画效果，提升用户体验。

8. **安全考虑**：
   - 密码应该进行加密存储
   - Token应该妥善保管，避免泄露
   - 敏感信息不应该明文传输

## 12. 后续扩展

1. **添加生物识别登录**：支持指纹或面容ID登录。

2. **密码找回功能**：实现忘记密码功能。

3. **多语言支持**：添加中英文切换功能。

4. **深色模式支持**：实现深色主题。

5. **社交账号登录**：支持微信、QQ、微博等第三方登录。

## 总结

本方案提供了一个完整的Android登录注册功能实现，包括：

- 登录页面（密码登录、验证码登录、管理员登录）
- 注册页面
- API接口调用
- 数据模型定义
- 本地存储管理
- 验证工具类
- 资源文件配置

实现了与前端相同的功能和样式，保持了一致性，同时充分利用了Android平台的特性和最佳实践。