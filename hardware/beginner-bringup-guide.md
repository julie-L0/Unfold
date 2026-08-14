# ESP32 + PAJ7620U2 + MAX30102 零基础调试指南

## 0. 先确认你手上有什么

你需要准备：

```txt
ESP32 开发板 x1
PAJ7620U2 手势识别模块 x1
MAX30102 心率/血氧模块 x1
杜邦线若干
USB 数据线 x1
电脑 x1
```

注意：USB 线必须是“能传数据”的线，不是只能充电的线。

如果你不确定 ESP32 是哪一款，先拍照给我看板子正反面，尤其是引脚文字和 USB 口附近。

## 1. 基础概念

这两个传感器都走 I2C。

I2C 只需要四类线：

```txt
VCC  -> 电源
GND  -> 地线
SDA  -> 数据线
SCL  -> 时钟线
```

多个 I2C 设备可以共用同一组 SDA / SCL，所以 PAJ7620U2 和 MAX30102 可以并联到 ESP32 的同一组 I2C 引脚上。

ESP32 常用 I2C 默认引脚：

```txt
SDA -> GPIO 21
SCL -> GPIO 22
```

## 2. 接线规则

优先全部使用 3.3V，不要先接 5V。

ESP32 逻辑电平是 3.3V，很多模块虽然标 3V3/5V 都能用，但第一次调试用 3.3V 更稳。

### 2.1 PAJ7620U2 单独接线

```txt
PAJ7620U2 VCC  -> ESP32 3V3
PAJ7620U2 GND  -> ESP32 GND
PAJ7620U2 SDA  -> ESP32 GPIO 21
PAJ7620U2 SCL  -> ESP32 GPIO 22
```

如果模块上还有 INT、VL、NC 之类引脚，第一轮先不要接。

### 2.2 MAX30102 单独接线

```txt
MAX30102 VIN / VCC -> ESP32 3V3
MAX30102 GND       -> ESP32 GND
MAX30102 SDA       -> ESP32 GPIO 21
MAX30102 SCL       -> ESP32 GPIO 22
```

如果模块上有 INT，第一轮也先不要接。

### 2.3 两个传感器一起接线

```txt
ESP32 3V3  -> PAJ7620U2 VCC  + MAX30102 VCC
ESP32 GND  -> PAJ7620U2 GND  + MAX30102 GND
ESP32 21   -> PAJ7620U2 SDA  + MAX30102 SDA
ESP32 22   -> PAJ7620U2 SCL  + MAX30102 SCL
```

这就是并联：两个模块的 SDA 都接到 21，两个模块的 SCL 都接到 22。

## 3. 推荐调试顺序

不要一开始就把两个传感器都接上。

按这个顺序来：

```txt
1. 只接 ESP32，确认电脑能识别串口
2. 只接 PAJ7620U2，确认能读到手势
3. 只接 MAX30102，确认能读到心率原始数据
4. 两个传感器一起接，确认 I2C 地址都能扫到
5. 再考虑发给网页
```

这样出问题时更容易定位。

## 4. 安装 Arduino IDE

### 4.1 安装软件

下载并安装 Arduino IDE。

打开后进入：

```txt
Arduino IDE -> Settings / Preferences
```

在 Additional Boards Manager URLs 里添加：

```txt
https://espressif.github.io/arduino-esp32/package_esp32_index.json
```

然后进入：

```txt
Tools -> Board -> Boards Manager
```

搜索并安装：

```txt
esp32 by Espressif Systems
```

### 4.2 选择开发板

连接 ESP32 到电脑。

Arduino IDE 里选择：

```txt
Tools -> Board -> ESP32 Arduino -> ESP32 Dev Module
```

如果你的板子是明确型号，比如 ESP32-S3、ESP32-C3，不要盲选，先把型号发给我。

### 4.3 选择串口

进入：

```txt
Tools -> Port
```

macOS 上通常类似：

```txt
/dev/cu.usbserial-xxxx
/dev/cu.usbmodem-xxxx
```

如果没有端口：

```txt
1. 换一根 USB 数据线
2. 换一个 USB 口
3. 按一下 ESP32 上的 EN / RESET
4. 如果还是没有，可能需要安装 USB 串口驱动，先把板子照片发我
```

## 5. 第一个程序：确认串口能用

新建一个 Arduino sketch，写入：

```cpp
void setup() {
  Serial.begin(115200);
  delay(1000);
  Serial.println("ESP32 serial ready");
}

void loop() {
  Serial.println("tick");
  delay(1000);
}
```

点击 Upload。

如果上传卡住，Arduino IDE 下方提示 connecting，可以试：

```txt
按住 BOOT
点击 Upload
看到开始上传后松开 BOOT
```

上传成功后打开：

```txt
Tools -> Serial Monitor
```

右下角波特率选择：

```txt
115200
```

你应该看到：

```txt
ESP32 serial ready
tick
tick
tick
```

看到这个，说明 ESP32、USB、Arduino IDE、串口都通了。

## 6. 第二个程序：I2C 地址扫描

这个程序用来确认 ESP32 能不能看到传感器。

先只接一个传感器，比如 PAJ7620U2。

```cpp
#include <Wire.h>

void setup() {
  Serial.begin(115200);
  delay(1000);

  Wire.begin(21, 22);
  Serial.println("I2C scanner start");
}

void loop() {
  byte error;
  int count = 0;

  Serial.println("Scanning...");

  for (byte address = 1; address < 127; address++) {
    Wire.beginTransmission(address);
    error = Wire.endTransmission();

    if (error == 0) {
      Serial.print("I2C device found at 0x");
      if (address < 16) Serial.print("0");
      Serial.println(address, HEX);
      count++;
    }
  }

  if (count == 0) {
    Serial.println("No I2C devices found");
  }

  delay(3000);
}
```

常见地址：

```txt
MAX30102  -> 0x57
PAJ7620U2 -> 常见为 0x73，不同模块可能不同
```

如果只接 MAX30102，通常应该看到：

```txt
I2C device found at 0x57
```

如果两个都接上，应该看到两个地址。

如果显示 `No I2C devices found`：

```txt
1. 检查 VCC 有没有接到 3V3
2. 检查 GND 有没有共地
3. 检查 SDA/SCL 有没有接反
4. 确认 SDA 是 GPIO21，SCL 是 GPIO22
5. 换一组杜邦线
6. 拍接线照片给我
```

## 7. 单独调 PAJ7620U2

目标：先确认手势能被识别。

### 7.1 安装库

Arduino IDE 里进入：

```txt
Tools -> Manage Libraries
```

搜索 PAJ7620U2。

优先根据你买的模块品牌安装对应库：

```txt
DFRobot 模块 -> DFRobot_PAJ7620U2
Seeed / Grove 模块 -> Seeed PAJ7620 / Grove Gesture
其他模块 -> 先发购买链接或模块照片给我
```

PAJ7620U2 的 Arduino 库不如 MAX30102 统一，所以不要硬套示例。你的模块品牌会影响库名和示例代码。

### 7.2 调试目标

串口日志至少要能打印：

```txt
gesture: left
gesture: right
gesture: up
gesture: down
```

如果库能给速度或置信度，也打印出来：

```txt
gesture: left, speed: 620
gesture: right, speed: 810
gesture: up, speed: 540
```

如果库不给速度，就打印连续识别次数，后续用它模拟 strength：

```txt
gesture: left, repeated: 1
gesture: left, repeated: 2
gesture: left, repeated: 3
```

### 7.3 手势测试方法

把手放在传感器正前方，不要贴太近。

从这些距离试：

```txt
5cm
10cm
15cm
20cm
```

每个方向做 10 次，记录：

```txt
左挥 10 次，识别成功几次
右挥 10 次，识别成功几次
上挥 10 次，识别成功几次
下挥 10 次，识别成功几次
哪两个方向最容易混
```

## 8. 单独调 MAX30102

目标：先确认能读到稳定信号，不急着算准心率。

### 8.1 安装库

Arduino IDE Library Manager 搜索并安装：

```txt
SparkFun MAX3010x Pulse and Proximity Sensor Library
```

这个库常用于 MAX30102。

### 8.2 第一轮先看原始 IR 值

MAX30102 心率计算容易受手指位置影响。第一轮先看 `IR` 原始值最重要。

你要确认三种状态：

```txt
没放手指 -> IR 很低或明显不同
放上手指 -> IR 明显升高并相对稳定
手指移动 -> IR 波动明显
```

如果 IR 都没变化，通常是：

```txt
1. 线接错
2. I2C 没通
3. 手指没有覆盖传感器窗口
4. 模块供电不稳
```

### 8.3 调试记录

打开串口，记录 30 秒：

```txt
静止放手指 30 秒 bpm 大概范围
signal 是否经常丢
手指移开时日志是什么
轻微移动手指时 bpm 是否乱跳
```

产品上我们不会把它当医疗测量，只需要能生成大致稳定的 `guidanceIntensity`。

## 9. 两个传感器一起接

两个都单独通过后，再一起接。

先重新跑 I2C scanner。

你应该看到类似：

```txt
I2C device found at 0x57
I2C device found at 0x73
```

如果单独能识别，一起不能识别：

```txt
1. 检查供电是否不稳
2. 检查 SDA/SCL 并联是否松动
3. 检查两个模块是否都有上拉电阻，过多上拉有时会影响 I2C
4. 先降低 I2C 速度，后续我可以帮你改代码
```

## 10. 怎么看串口日志

Arduino IDE：

```txt
Tools -> Serial Monitor
```

确认右下角：

```txt
115200 baud
```

你需要复制给我的日志格式可以是：

```txt
[PAJ] gesture=left speed=640 strength=0.68 confirmed=false
[PAJ] gesture=left speed=890 strength=0.91 confirmed=true
[MAX] bpm=92 baseline=78 variability=8 signal=good guidance=0.71
```

如果现在还没有整理过，就直接贴原始串口输出也可以。

## 11. 第一次接网页前要达到的状态

先不要急着连主站。

至少达到：

```txt
PAJ7620U2:
  left/right/up/down 都能识别
  左右上三个方向误识别不严重
  能拿到 speed，或者能用重复次数模拟 strength

MAX30102:
  能扫到 0x57
  放手指时 IR 有明显变化
  bpm 不需要医疗级准确，但不能每秒乱跳几十

ESP32:
  串口稳定输出
  不频繁重启
```

达到这些，再接 `hardware/web-debug/`。

## 12. 常见问题

### 上传失败

```txt
- 换 USB 数据线
- 按住 BOOT 再上传
- 确认选了正确 Port
- 确认选了 ESP32 Dev Module 或你的具体板型
```

### 串口乱码

```txt
- Serial.begin 和 Serial Monitor 波特率必须一致
- 先统一用 115200
```

### 扫不到 I2C

```txt
- SDA/SCL 可能接反
- GND 没共地
- VCC 接错
- 杜邦线松
- 模块方向插反
```

### MAX30102 心率乱跳

```txt
- 手指没盖住传感器
- 手指按太轻或太重
- 环境光太强
- 手势操作时手指移位
- 需要更长时间平滑，不要直接用瞬时 bpm
```

### PAJ7620U2 方向乱识别

```txt
- 手离太近或太远
- 挥动太快超出识别范围
- 模块朝向不符合预期
- 上/下手势最容易和前后移动混淆，需要实测调整
```
