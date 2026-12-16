---
# You can also start simply with 'default'
theme: academic
# random image from a curated Unsplash collection by Anthony
# like them? see https://unsplash.com/collections/94734566/slidev
# background: bg.jpg
# some information about your slides (markdown enabled)
title: "08-Network"
highlighter: shiki
info: |
  ICS 2026 Fall Slides
# apply unocss classes to the current slide
presenter: true
class: text-center
# https://sli.dev/features/drawing
titleTemplate: '%s'
drawings:
  persist: false
# slide transition: https://sli.dev/guide/animations.html#slide-transitions
transition: fade-out
# enable MDC Syntax: https://sli.dev/features/mdc
mdc: true
fonts:
  sans: '"", "华文中宋", "宋体"'
  serif: '"Consolas", "华文中宋", "宋体"'
  mono: '"Consolas", "华文中宋", "宋体"'

lineNumbers: true

layout: cover
coverBackgroundUrl: /08-Network/cover.jpg
---
# 网络编程

Menghong Yu, EECS, PKU

<style>
  div{
   @apply text-gray-2;
  }
</style>


---

# 客户端 - 服务端模型

Client - Server Model

![client-server](/08-Network/client_server.png){.mx-auto}

客户端和服务端是 **进程**{.text-sky-5}，而不是 **主机**，它们可以在同一台主机上，也可以在不同的主机上。

<span class="text-sm text-gray-5">

但是一般而言，你可以这么理解网络：到另一台计算机上获取文件（资源）

</span>

---

# 网络

Network

<div grid="~ cols-2 gap-8">
<div>

网络是一种 **I/O**{.text-sky-5} 设备，通常使用 DMA 传输。

网络是按照地理远近组成的层次系统。

</div>

<div>

![network_io](/08-Network/network_io.png){.mx-auto}

</div>
</div>

---

<div grid="~ cols-2 gap-8">
<div text-sm>


# 网络

Network

#### **局域网**（Local Area Network，LAN）

以太网（Ethernet）是一种 LAN 技术

- 主机
- 集线器（Hub）：不加分辨地转发到所有端口
- 桥（Bridge）：存在分配算法，有选择性地转发

LAN 帧 = LAN 帧头 + 互联网络包（有效载荷）

<div mt-4/>

#### **广域网**（Wide Area Network，WAN）

WAN 由路由器连接若干 LAN 组成。

- 路由器（Router）：每台路由器对它所连接到的每个网络都有一个适配器（端口）

互联网络包 = 互联网络包头 + 用户数据（有效载荷）


</div>

<div flex flex-col justify-center items-center h-full>

![lan](/08-Network/lan.png){.mx-auto}

<div class="text-sm text-gray-5 mx-auto">
桥接 LAN
</div>

![wan](/08-Network/wan.png){.mx-auto}

<div class="text-sm text-gray-5 mx-auto">
WAN
</div>

</div>
</div>

---

# 互联网的重要组成部分

Components of the Internet

<div grid="~ cols-2 gap-8">
<div>

可以从“社会”类比理解互联网的构成：

- **实体**：终端主机（PC、手机、服务器）、路由器、交换机、AP 等
- **服务**：Web、视频、邮件、网盘、网游、云服务、物联网……
- **规则**：协议和标准（RFC、IETF），规定这些实体如何通信、协作

一个“Internet” = 实体 + 服务 + 规则 共同构成的“网络社会”。

</div>

<div flex items-center justify-center>

<!-- ![internet-components](/08-Network/internet_components_placeholder.png){.mx-auto} -->

</div>
</div>

<div class="text-sm text-gray-5 mt-4">

研讨题 Q2：基于 ICS22 课件第 5 页，你会怎样用一句话向没学过的同学概括——“互联网都包含了哪些重要组成部分”？试着在纸上画一张你眼中的“网络社会”结构图。

</div>

---

# 互联网

Internet

互联网（<span class="text-sky-5">i</span>nternet）：路由器连接若干 LAN 和 WAN

全球 IP 因特网（<span class="text-sky-5">I</span>nternet）：是互联网（internet）的具体实现

### 协议软件{.mb-2.mt-8}

协议软件：让主机能够跨过不兼容的网络发送数据

- 命名机制
- 传送机制：运行在主机和路由器上，控制主机和路由器协同工作。<br>一个包是由 **包头** 和 **有效载荷** 组成的，包头包括了传输所需信息，如源主机地址、目的主机地址


---

# 讨论：Internet vs internet

Internet vs internet

<v-clicks>

- **internet（小写）**：泛指“由多个网络互联而成的网络之网络”
  - 比如：学校内部把多个院系的 LAN 互联起来，也可以说是一个 internet
- **Internet（大写）**：我们日常说的 **全球 IP 因特网**
  - 使用标准的 TCP/IP 协议族
  - 由全球各地的 ISP、数据中心、路由器共同构成
  - 通过统一的 IP 地址和 DNS 域名系统互联

</v-clicks>

<div class="text-sm text-gray-5 mt-4">

研讨题 Q1：试着举出一个“小写 internet” 的例子（不一定连到全球 Internet）。如果一个局域网 **完全与外界隔绝**，它算 Internet 吗？算 internet 吗？为什么？

</div>

---

# 互联网协议栈：分层结构

Internet protocol stack

<div grid="~ cols-2 gap-8">
<div text-sm>

我们通常用一个 **五层模型** 来理解互联网里的协议是怎么配合工作的：

- **应用层**（Application）传什么样的数据？要完成什么应用功能？例：HTTP/HTTPS、SMTP、IMAP、DNS 等。
- **传输层**（Transport）在“哪两个进程之间”传？要不要确认、要不要可靠？例：TCP、UDP。
- **网络层**（Network）在“哪两台主机之间”传？中间经过哪些路由器？例：IP 以及各种路由协议。
- **链路层**（Link）在“相邻节点之间”传一帧数据，用的是有线还是无线链路？例：以太网、WiFi（802.11）、4G/5G、PPP。
- **物理层**（Physical）比特到底是怎么变成电信号 / 光脉冲 / 无线电波在介质上传输的？例：双绞线、同轴电缆、光纤、无线电。

每一层都向上一层提供一个 **抽象服务**，向下一层请求“帮我把这些比特送到某个地方”。

</div>

<div>

<!-- 占位图，后面可以换成 ICS22 那张五层图 -->
![layers](/08-Network/layers.png){.mx-auto}

<div class="text-sm text-gray-5 mt-2">
示意图：从上到下依次是 应用 / 传输 / 网络 / 链路 / 物理 五层
</div>

</div>
</div>

<div class="text-sm text-gray-5 mt-4">
后面出现的“传输层 TCP/UDP”、“网络层 IP”、“链路层 以太网 / WiFi”等术语，都是这个分层模型中的角色。
</div>


---

# 什么是网络协议？

What is a protocol?

<div grid="~ cols-2 gap-8">
<div text-sm>

类比“人类协议”：

- “老师点名 → 学生回答在 / 到”
- “提问时先举手，再发言”

**网络协议**：

- 参与者：主机、路由器上的程序（网络实体）
- 内容：规定
  - **报文格式**（有哪些字段、以什么顺序出现）
  - **发送顺序**（什么时候发、先发谁后发谁）
  - **收到后的动作**（丢弃 / 回复 / 建立连接 / 记录日志……）

</div>

<div text-sm>

日常上网常见协议（按层大致分类）：

- 应用层：HTTP/HTTPS（浏览网页）、SMTP/IMAP（邮件）、DNS（域名解析）
- 传输层：TCP（可靠字节流）、UDP（尽力而为数据报）
- 链路层：以太网、WiFi（802.11）、4G/5G 蜂窝网络

</div>
</div>

<div class="text-sm text-gray-5 mt-4">

研讨题 Q3：回忆你今天使用手机 / 电脑做过的 3 件事（比如刷小红书、打网游、视频会议），分别涉及到了哪些网络协议？试着按层把它们归类。

</div>


---

# 居家访问互联网：典型拓扑


<div grid="~ cols-2 gap-8">
<div text-sm>

Home network

典型家庭 / 宿舍网络中常见设备：

1. **终端设备**  
   电脑、手机、平板、智能电视、游戏机、IoT 设备等
2. **无线路由器（家用“路由器”一体机）**
   - 以太网交换机：负责有线 LAN
   - WiFi 接入点（AP）：负责无线 LAN
   - NAT + 简单防火墙：把家里的私有地址映射到运营商给的公网地址
3. **宽带调制解调器（Modem / 光猫）**
   - 光纤到户：光猫连接到运营商（ISP）的接入网
   - 或者 Cable / DSL Modem

数据路径大致是：**终端 → 路由器/AP → Modem/光猫 → ISP → 互联网**。

</div>

<div>

![home-network](/08-Network/home_network.png){.mx-auto}

</div>
</div>

<div class="text-sm text-gray-5 mt-4">

研讨题 Q4：画出你自己家里（或寝室）的网络拓扑图，标出每类设备。想一想：如果路由器坏了 / 光猫断电了 / 运营商侧出现故障，各自会带来什么现象？

</div>

---

# 连接到网络的物理媒介

Physical media

<div grid="~ cols-2 gap-8">
<div text-sm>

常见链路物理媒介：

- **双绞线（Twisted Pair）**
  - 两根铜线绞在一起，抗干扰
  - 常见于以太网网线（Cat5e/Cat6），1Gbps / 10Gbps
- **同轴电缆（Coaxial Cable）**
  - 有线电视、Cable 宽带常用
  - 可做频分复用，一根线多个“频道”
- **光纤（Fiber Optic）**
  - 用光脉冲传输，带宽高、损耗低、抗电磁干扰
  - 城域网 / 骨干网 / 数据中心中广泛使用


</div>

<div text-sm>

- **无线电（Radio）**
  - WiFi、4G/5G、蓝牙、卫星通信等
  - 不需要线缆，但受噪声、遮挡、干扰影响

一些小观察：

- 家里“最后一段”通常是 **铜线 + WiFi**，
  学校 / 机房常用 **光纤 + 以太网**
- 物理媒介决定了链路的
  **带宽、误码率、覆盖范围和成本**

</div>
</div>

<div class="text-sm text-gray-5 mt-4">

研讨题 Q5：你日常使用的终端，从你手里到最近的路由器 / 交换机之间，使用的是哪种物理媒介？再往后的几跳（到宿舍楼机房 / 校园骨干网 / ISP）呢？

</div>


---

# 互联网络传输

internet transfer

<div flex gap-4>

<div>

你可能会疑惑：“网络”在哪里？

注意这是一个 internet 而不是 Internet，它只有两个 LAN。

- 帧的有效载荷是互联网络包
- 互联网络包的有效载荷是数据


</div>

<img src="/08-Network/internet_transfer.png" class="h-80 shrink-0"/>

</div>


---

# 全球 IP 因特网

Internet

<div grid="~ cols-2 gap-8">
<div>


### TCP / IP 协议

- 内核模式运行
- 是协议族，提供不同的功能

Key points：

- 网络接口使用 32 位的 **IPv4 地址**{.text-sky-5} 标识
- 这组 IP 地址被映射为一组称为因特网 **域名**{.text-sky-5}（Internet domain name）的标识符
- 因特网主机上的进程能够通过连接（connection）和任何其他因特网主机上的进程通信。

</div>

<div>


![internet](/08-Network/internet.png){.mx-auto}


</div>
</div>

---

# 全球 IP 因特网

Internet


**IP协议**（Internet Protocol，互联网协议）：

- 它提供了一种基本的寻址和传递机制（用 32 位 IPv4 地址标识网络接口，并负责把数据包，也叫数据报 Datagram，送往目的地址）
- 它是不可靠的（不保证数据包一定会到达目的地，也不负责重传丢失的数据包）

**UDP协议**（User Datagram Protocol，用户数据报协议）是对 IP 协议的扩展：

- 它允许数据包在不同的进程之间传送（就像允许不同的程序之间直接发送数据）
- 它也不保证数据的可靠传输

**TCP协议**（Transmission Control Protocol，传输控制协议）是构建在 IP 协议之上的更复杂的工具：

- 它提供了可靠的 **全双工连接**（就像在两个程序之间建立一条可靠的双向通道，确保数据准确无误地传输）

---

# IP 协议：尽力而为的分组转发

IP protocol

<div grid="~ cols-2 gap-8">
<div text-sm>

**层次位置**：网络层（host-to-host）

核心功能：

- 给每台主机分配 **IP 地址**
- 根据“目的 IP 地址”在路由器之间 **转发数据报（datagram）**
- 负责把一个数据报从源主机送到目的主机

特点：

- **无连接**：每个 IP 数据报彼此独立，网络不维护“会话状态”
- **不可靠**：可能丢包、乱序、重复，不重传、不排序
- **尽力而为（best effort）**：能送则送，送不到就丢

IP 只负责“送到那台主机”，不关心“送到主机上的哪一个进程”。

</div>

<div text-sm>

一些重要观念（概念级）：

- IP 头里有：源 IP、目的 IP、TTL、上层协议号等字段
- 路由器根据路由表和目的 IP 选择“下一跳”
- **上层协议号** 告诉操作系统：这个数据报的内容应该交给 TCP / UDP / ICMP 等哪一层继续处理

</div>
</div>

---

# UDP 协议：无连接的尽力而为服务

UDP protocol

<div grid="~ cols-2 gap-8">
<div text-sm>

**层次位置**：传输层（process-to-process）

功能：

- 在 IP 之上加上 **端口号**，把数据交给正确的进程
- 提供简单的 **数据报服务（datagram service）**

特点：

- **无连接**：发送前无需握手，`sendto()` 直接发
- **不可靠**：不重传、不排序、不去重
- **保留报文边界**：一次发送对应一次接收（要么整条报文到，要么整个丢）


</div>

<div text-sm>


适合场景：

- DNS 查询（53/UDP）
- 语音 / 视频实时通话、直播
- 网络游戏等对延迟敏感的应用
- 简单的请求-应答协议（DHCP、TFTP 等）

使用 UDP 的典型理由：

- 头部开销小，处理开销也小
- 可以让应用“自己决定”重传策略、超时时间
- 某些场景下，“偶尔丢几个包”比“增加延迟和抖动”更可以接受

</div>
</div>

---

# TCP 协议：面向连接的可靠字节流

TCP protocol

<div grid="~ cols-2 gap-8">
<div text-sm>

**层次位置**：传输层（process-to-process）

对应用程序抽象出一条：

- **面向连接** 的
- **可靠、有序、不重复**
- **全双工** 的
- **字节流** 通道

内部机制（概念级）：

- 序号（sequence number） + 确认号（ACK）
- 超时重传、重排序、去重
- 接收窗口 / 发送窗口 → 流量控制
- 拥塞窗口 → 拥塞控制（慢启动、拥塞避免等）

</div>

<div text-sm>

常见使用场景：

- HTTP / HTTPS（Web）
- SMTP / IMAP / POP3（邮件）
- SSH（远程登录）
- 各种数据库连接、RPC、文件传输等

注意：TCP 看到的是“字节流”，一次 `write()` 和对方的几次 `read()` 不一定一一对应。

</div>
</div>

---

# TCP 连接建立与终止

TCP handshake & teardown

<div grid="~ cols-2 gap-8">
<div text-sm>

### 建立连接：三次握手

1. **SYN**：客户端 → 服务器  
   `SYN = 1, Seq = x`

2. **SYN + ACK**：服务器 → 客户端  
   `SYN = 1, ACK = 1, Seq = y, Ack = x + 1`

3. **ACK**：客户端 → 服务器  
   `ACK = 1, Seq = x + 1, Ack = y + 1`

此时双方确认：

- 对方“收得到”自己的报文
- 双方都同意了起始序号（x 和 y）

</div>

<div text-sm>

### 终止连接：四次挥手（以客户端主动关闭为例）

1. 客户端发送 `FIN`，表示“我这边不再发送了”
2. 服务器回 `ACK`，确认客户端这个方向关闭
3. 服务器在发送完剩余数据后，也发送 `FIN`
4. 客户端回 `ACK`，确认服务器这个方向关闭

主动关闭的一方会进入 **TIME\_WAIT** 状态一段时间：

- 防止旧的重复报文影响后续“新连接”
- 确保对方确实收到了最后一个 ACK

</div>
</div>

---

# 常见应用层协议速览

Application protocols

<div text-sm>

<style scoped>
table {
  line-height: 1.8;
}
th, td {
  padding: 0.25rem 0.5rem;
}
</style>

| 协议  | 端口 (典型) | 传输层 | 主要用途                          |
|-------|-------------|--------|-----------------------------------|
| HTTP  | 80/TCP      | TCP    | Web 浏览、REST API                |
| HTTPS | 443/TCP     | TCP    | 加密的 Web（HTTP over TLS）       |
| SMTP  | 25/587/TCP  | TCP    | 发送电子邮件（客户端/服务器/中继）|
| POP3  | 110/TCP     | TCP    | 客户端从服务器拉取邮件            |
| IMAP  | 143/TCP     | TCP    | 客户端与服务器同步邮件            |
| DNS   | 53/UDP/TCP  | UDP/TCP| 域名解析（查询/区域传输等）       |
| SSH   | 22/TCP      | TCP    | 安全远程登录、命令执行、端口转发  |
| FTP   | 21/TCP      | TCP    | 早期文件传输（明文，现少用）      |

</div>

<div class="text-sm text-gray-5 mt-4">

可以看到：绝大多数“不能丢数据”的应用协议（Web、邮件、远程登录、文件传输）都跑在 **TCP** 上，  
而像 DNS、流媒体、游戏等对延迟敏感、允许少量丢包的场景则更偏好 **UDP** 或在 UDP 上叠加自定义机制。

</div>


---

# 全球 IP 因特网

Internet

网络字节顺序：**大端法**{.text-sky-5}（可能需要相关函数进行转换）

IP 地址：点分十进制表示法（如 `128.2.194.242`）/ 十六进制 IP 地址（`0x8002c2f2`）

Linux 命令 `hostname -i` 可以查看主机的点分十进制地址

注意：**点分十进制表示法是以字符串形式存储的**

---

# 因特网域名

Internet domain name

<div grid="~ cols-2 gap-8">
<div>

域名是多层次的：`blog.imyangty.com` `imyangty.com` `com`

DNS（Domain Name System，域名系统）维护域名集合和 IP 地址的映射

</div>

<div>

![domain](/08-Network/domain.png){.mx-auto}

</div>
</div>

---

# 因特网域名

Internet domain name

<div grid="~ cols-2 gap-8">
<div>

### 域名{.mb-4}

- 一个域名可以解析到多个 IP 地址
- 一个 IP 地址可以对应多个域名
- 某些合法的域名没有映射到任何 IP 地址
- `localhost` 回送地址 `127.0.0.1`

### 端口{.my-4}

端口号用于标识主机上的服务端点；`/etc/services` 记录常见服务名与端口号的对应关系

- 22：SSH 远程登录
- 80：HTTP Web 端口
- 443：HTTPS Web 端口

</div>

<div>

![domain](/08-Network/domain.png){.mx-auto}

</div>
</div>


---
clicks: 10
class: network-journey-slide
---

# 访问网页 1/3：DHCP 分配地址

<NetworkJourneyLesson mode="dhcp" :step="$clicks">

管理员先规划子网，并为 DHCP 服务配置可分配的 **IP 地址池**。家用路由器通常也运行 DHCP 服务。

1. **发现服务（Discover）**：设备刚接入子网，还没有可用 IP，先广播寻找 DHCP 服务器。
2. **提供地址（Offer）**：服务器从地址池中选出一个地址，向设备提供租约及配置。
3. **申请使用（Request）**：设备选择一个 Offer，发出请求，表示希望使用这个地址。
4. **确认分配（ACK）**：服务器确认租约。设备配置好本机 IP、子网掩码、默认网关和 DNS 服务器。

<div class="journey-protocol">DHCP（应用） / UDP（传输） / IP（网络）<br>WiFi 或 Ethernet（链路） / 物理信号</div>

<div class="journey-result">现在设备有了自己的 IP，知道如何访问本地网络和网关。</div>

</NetworkJourneyLesson>

<!--
正文讲解完整的地址租用流程，右侧演示一份 DHCP 请求的封装与解封装。D 表示完整的 DHCP 应用报文，并不表示纯用户正文。DHCP 使用 UDP，传输层、网络层和链路层依次加入相应包头。物理层编码和传送比特，不在这幅抽象图中添加新的“物理层包头”。
实际 DHCP IPv4 初始配置包含 Discover、Offer、Request、ACK；由管理员规划地址池，DHCP 服务管理租约，家用路由器可集成 DHCP 服务。这里不再逐条展开地址、端口和租约字段，响应交换发送、接收角色后走同样的层次。
所有包块只示结构与载荷关系，链路层帧尾等细节省略。DHCP 服务器按同一子网举例，接入点和交换机在中间链路中合并表示。
参考：RFC 2131：https://datatracker.ietf.org/doc/html/rfc2131 。
-->

---
clicks: 10
class: network-journey-slide
---

# 访问网页 2/3：DNS 查找服务器 IP

<NetworkJourneyLesson mode="dns" :step="$clicks">

浏览器想访问 <code>http://lwlaymh.github.io</code>，先查询域名 <code>lwlaymh.github.io</code> 对应的 **服务器 IP**。

1. **设备发起查询**：把 DNS 请求交给配置好的递归解析器。本例经过本地链路和网关，到达远端解析器。
2. **问根服务器**：若没有缓存，递归解析器先问根 DNS，得到 <code>.io</code> 顶级域服务器的线索。
3. **继续逐级查询**：问 <code>.io</code>，找到 <code>github.io</code> 所在区域的权威 DNS，再向权威服务器查询目标 IP。
4. **把结果交还设备**：递归解析器缓存查询结果，并向设备返回 IP。后续连接就可以使用这个地址。

<div class="journey-protocol">DNS（应用） / UDP（传输，本例） / IP（网络）<br>WiFi 或 Ethernet（链路） / 物理信号</div>

<div class="journey-result">现在设备知道服务器的 IP，可以开始建立连接。</div>

</NetworkJourneyLesson>

<!--
本页简化为设备向递归 DNS 解析器发送一次查询的封装与解封装，D 是完整的 DNS 应用报文。采用常见的 UDP 查询作例子，DNS 也可以使用 TCP 等传输。
递归解析器在缓存未命中时，可继续向根 DNS、.io 顶级域 DNS、github.io 区域的权威服务器发起迭代查询，取得 lwlaymh.github.io 的 A 记录。正文展示逐级查询过程，右侧仅演示设备到递归解析器的一份查询报文。答案返回时，服务器成为发送方，设备成为接收方。
图示聚焦端点的层次处理。中间网络可含路由器，跨路由时链路层会逐跳拆除并重建帧头；左右两侧同名的“帧头”只代表同类字段，不表示它们的实际比特始终相同。链路层帧尾、路由查找、ARP、缓存等细节省略。
参考：RFC 1034：https://datatracker.ietf.org/doc/html/rfc1034 ；RFC 1035：https://datatracker.ietf.org/doc/html/rfc1035 ；RFC 7766：https://datatracker.ietf.org/doc/html/rfc7766 。
-->

---
clicks: 10
class: network-journey-slide
---

# 访问网页 3/3：TCP 建连与 HTTP

<NetworkJourneyLesson mode="http" :step="$clicks">

设备已经有本机 IP，也通过 DNS 得到了服务器 IP。下面以 **HTTP/1.1** 访问网页为例。

1. **先建立 TCP 连接**：设备向服务器发送 SYN，服务器回复 SYN+ACK，设备再回复 ACK，完成三次握手。
2. **再发送 HTTP 请求**：浏览器发送 GET 等请求，指明要访问的资源和主机名，交给 TCP 传输。
3. **经网络送到服务器**：请求经 IP 和链路层封装，通过网关与路由器到达服务器，再逐层解封装。
4. **返回 HTTP 响应**：Web 服务处理请求，返回状态码、响应头和网页内容。浏览器接收后解析并显示。

<div class="journey-protocol">HTTP（应用） / TCP（传输） / IP（网络）<br>WiFi 或 Ethernet（链路） / 物理信号</div>

<div class="journey-result">HTTP 规定请求与响应，TCP 负责可靠传输。</div>

</NetworkJourneyLesson>

<!--
正文先讲 TCP 三次握手，再讲 HTTP 请求与响应。右侧演示从握手完成后开始，展示一份 HTTP 请求如何交给 TCP、再通过 IP 与链路传输，最后交给 Web 应用。D 是完整的 HTTP 请求报文，可能包括起始行、HTTP 头和可选消息体；不把 D 误当成必须存在的 GET 请求正文。
没有把 HTTP 放进普通 TCP SYN 中。TCP 分段、重组、重传、逐跳链路处理，以及链路帧尾在这里省略。物理层传输的是帧编码后的信号，不是又套了一个抽象的物理层包头。接收侧每层只处理和移除属于本层的头，剩余部分继续向上。
HTTP 响应交换两端角色后采用相同的封装和解封装流程。HTTPS 还需在 TCP 之后使用 TLS，本页只示 HTTP 请求在协议栈中的基本流程。
参考：RFC 9293：https://datatracker.ietf.org/doc/html/rfc9293 ；RFC 9112：https://datatracker.ietf.org/doc/html/rfc9112 。
-->

---

# 网络安全与常见攻击

Network security

<div grid="~ cols-2 gap-8">
<div text-sm>

典型攻击方式：

- **恶意软件（Malware）**
  - 病毒、蠕虫、木马、间谍软件
  - 感染主机、窃取数据、加入僵尸网络（botnet）
- **窃听与嗅探（Sniffing）**
  - 在共享介质（早期以太网、WiFi）上抓取所有经过的包
  - 未加密的密码、Cookie 等都有可能被看到
- **伪造（Spoofing）**
  - 伪造源 IP 或域名，假装是“可信对象”
- **拒绝服务攻击（DoS / DDoS）**
  - 用大量恶意流量淹没服务器或链路
  - 导致正常请求无法被处理

</div>

<div text-sm>

典型防御手段：

- **机密性**：加密（HTTPS / TLS、VPN）
- **认证**：密码、双因素、数字证书，确认“你是谁”
- **完整性校验**：数字签名、防止内容被悄悄篡改
- **访问控制 / 防火墙**：只允许可信来源 / 端口通过
- **入侵检测 / 流量监控**：及时发现 DoS、扫描等异常行为

</div>
</div>

<div class="text-sm text-gray-5 mt-4">

研讨题 Q6：回想一下最近新闻里的某一次网络攻击事件，你能从上面的分类中，给它“归类”吗？如果你是网站运维，你会采取哪些防御措施？

</div>

---
class: crypto-lesson-slide
---

# 现代密码学与网络安全

<!-- modern-crypto-section:start -->

<CryptoLesson>

Alice 想向 Bob 发送一条转账请求，Eve 控制两人之间的网络。

<div class="crypto-spaced">

| 我们希望保证什么 | 面对什么威胁 |
| --- | --- |
| **机密性**：内容不被旁人读懂 | 窃听 |
| **完整性**：内容没有被偷偷改动 | 截短、替换、拼接 |
| **身份认证**：知道在和谁通信 | 冒充、中间人 |
| **新鲜性**：确认这是本次交互 | 旧报文重放 |

</div>

<div class="crypto-takeaway">沿着 RSA、MAC、签名、nonce 和 DH，逐步组成一条安全通道。</div>

</CryptoLesson>

<!--
本节沿用 Alice 发送请求、Bob 接收请求、Eve 控制中间网络的角色。RSA 算术例子由接收方 Bob 生成加密密钥，签名例子由发送方 Alice 使用自己另一套签名密钥。身份与密钥角色不混用。
参考：https://bblanche.gitlabpages.inria.fr/proverif/ 与 https://datatracker.ietf.org/doc/html/rfc8446，§1、§2、§4、§5。
-->

---
class: crypto-lesson-slide
---

# 攻击者模型：把网络交给 Eve

<CryptoDiagram mode="adversary" />

<!--
Dolev–Yao 是安全协议形式化分析中常见的符号模型，不代表现代密码学只有一种攻击者模型。密码操作理想化，攻击者可以用已知材料构造消息、分解公开结构，持有正确密钥时也能解密。这里设诚实端点及其秘密密钥未被攻陷。攻击者控制网络时，密码学本身无法保证报文最终送达。重放和消息拼接在理想密码假设下仍可能发生。
参考：https://bblanche.gitlabpages.inria.fr/proverif/，官网 Example 中公有信道、符号加密、签名和中间人攻击的模型。原始文献：Dolev & Yao, On the Security of Public Key Protocols (1983), DOI 10.1109/TIT.1983.1056650。
-->

---
class: crypto-lesson-slide
---

# RSA：怎样生成一对密钥？

<CryptoLesson>

<div class="crypto-cols">
<div>

### Bob 生成密钥

1. 选择两个不同的大质数 $p,q$。
2. 计算 $n=pq$，$\varphi(n)=(p-1)(q-1)$。
3. 选 $1<e<\varphi(n)$，且与 $\varphi(n)$ 互质。
4. 求逆元 $d$，满足 $ed\equiv1\pmod{\varphi(n)}$。

公开 $(n,e)$，保密 $d$ 以及 $p,q$。

</div>
<div>

### 加密与解密的数学骨架

把消息编码为 $0\le m<n$ 的整数。

<div class="crypto-formula">

$$c=m^e\bmod n$$

$$c^d\bmod n=m^{ed}\bmod n=m$$

</div>

知道 $p,q$，就能算出 $\varphi(n)$ 和 $d$。大整数分解的困难性，为 RSA 提供了重要的安全基础。

</div>
</div>

</CryptoLesson>

<!--
参考：https://datatracker.ietf.org/doc/html/rfc8017，§3.1–3.2、§5.1。标准可用 λ(n)=lcm(p−1,q−1) 定义 d；用 φ(n) 求逆是教学中常用且正确的充分条件。RSA 正确性对所有 0≤m<n 成立，可用中国剩余定理证明，不要求额外把消息限制为与 n 互质。分解 n 足以恢复私钥，不声称一般 RSA 求逆问题已被证明等价于分解。公式展示原语，实际安全编码见下一页后的工程说明。
-->

---
class: crypto-lesson-slide
---

# RSA：从公钥加密到私钥解密

<CryptoDiagram mode="rsa" />

<!--
玩具参数：p=61、q=53、n=3233、φ(n)=3120、e=17、d=2753；17×2753=46801=15×3120+1。65^17 mod 3233=2790；2790^2753 mod 3233=65。这些小数值只用于演示。Bob 是接收者，所以使用 Bob 的加密公钥；后续 Alice 的签名密钥是另一套密钥。这里暂时假设 Bob 公钥归属可信，证书页再展开。
参考：https://datatracker.ietf.org/doc/html/rfc8017，§5.1。
-->

---
class: crypto-lesson-slide
---

# 把 RSA 公式变成安全的加密方案

<CryptoLesson>

<div class="crypto-cols">
<div>

### 先加入安全编码

直接计算 $m^e\bmod n$ 的“裸 RSA”是确定性的，还保留可被利用的代数结构。

实际 RSA 加密使用 **RSA-OAEP** 等方案，引入规范的随机化编码。

同一条消息多次加密，可以得到不同的密文。

</div>
<div>

### 混合加密的一种结构

1. Alice 随机生成会话密钥 $k$。
2. 用 Bob 的公钥和 RSA-OAEP 保护 $k$。
3. 用对称的 **AEAD** 算法保护大量消息。

AEAD 同时提供内容的加密与完整性保护，适合传输实际数据。

</div>
</div>

<div class="crypto-takeaway">任何人都能用 Bob 的公钥发密文。要确认发送者是 Alice，还需要鉴别机制。</div>

</CryptoLesson>

<!--
参考：https://datatracker.ietf.org/doc/html/rfc8017，§7.1，RSAES-OAEP。AEAD 接口参考 RFC 5116 §2：https://datatracker.ietf.org/doc/html/rfc5116 。此页是混合加密的一种结构，不把裸 RSA 描述成安全的加密方案，也不把 RSA-OAEP 说成现代 TLS 1.3 的密钥交换流程。AEAD 的 nonce、关联数据和密钥使用必须按标准处理；这与后面用新鲜挑战抵抗重放的协议层 nonce 有不同角色。
-->

---
class: crypto-lesson-slide
---

# 量子计算为什么威胁 RSA？

<CryptoLesson>

<div class="crypto-cols">
<div>

### Shor 算法

在足够大的可容错量子计算机上，Shor 算法能在输入位数的多项式时间内完成：

- 大整数的质因数分解。
- 相应群中的离散对数计算。

一旦分解 $n=pq$，攻击者就能恢复 RSA 私钥。经典 DH 也面临量子威胁。

</div>
<div>

### 后量子密码

后量子密码改用其他数学问题，目标是在已知量子攻击下仍保持安全。

- **ML-KEM**：用于建立共享密钥。
- **ML-DSA、SLH-DSA**：用于数字签名。

这些算法可以运行在普通的经典计算机上，不要求使用量子通信网络。

</div>
</div>

<div class="crypto-takeaway">RSA 不具备后量子安全性。换成经典 DH，也不能解决 Shor 算法带来的问题。</div>

</CryptoLesson>

<!--
参考：Peter Shor, Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer，https://arxiv.org/abs/quant-ph/9508027 。多项式的输入规模是 n 的位数，即 log n，而不是整数 n 本身。需要足够大且能纠错的量子计算机，不把这一结论写成现有任意量子设备都能破解部署中的 RSA。
NIST 标准：https://csrc.nist.gov/pubs/fips/203/final ；https://csrc.nist.gov/pubs/fips/204/final ；https://csrc.nist.gov/pubs/fips/205/final 。KEM 是密钥封装机制，不把它误称为通用数字签名或直接消息加密接口。
-->

---
class: crypto-lesson-slide
---

# MAC：给完整报文附上鉴别标签

<CryptoLesson>

先假设 Alice、Bob 已经安全共享秘密鉴别密钥 $s$。

<div class="crypto-cols crypto-spaced">
<div>

### 发送方

对约定格式的完整报文 $m$ 计算：

<div class="crypto-formula">

$$t=\operatorname{HMAC}_s(m)$$

</div>

发送 $(m,t)$，密钥 $s$ 不进入网络。

</div>
<div>

### 接收方

用同一个密钥重新计算 $t'$：

<div class="crypto-formula">

$$t'=\operatorname{HMAC}_s(m)$$

</div>

比较 $t'$ 与收到的 $t$，不匹配就拒绝。

</div>
</div>

<div class="crypto-takeaway">普通 H(m) 人人都能重算。MAC 需要秘密密钥，HMAC 是标准的构造。</div>

<p class="crypto-small">直觉上可以说“带密钥的哈希”，工程中使用 HMAC，而非随意计算 H(m ‖ s)。‖ 表示拼接。</p>

</CryptoLesson>

<!--
参考：https://datatracker.ietf.org/doc/html/rfc2104 ，§2、§6。HMAC 的结构为 H((s' XOR opad) || H((s' XOR ipad) || m))，s' 是规范化的密钥。原提纲 h(m+s) 中的 + 若表达拼接，应写 ||，且不能把任意秘密后缀哈希当成通用安全 MAC；这里不错误地宣称秘密后缀 H(m||s) 直接遭受通常的秘密前缀长度扩展攻击。
MAC 本身不隐藏 m。公开标签不损害基本设计，但完整性保护要覆盖所有有语义的字段、长度和结构，且验证成功后才能执行。HMAC 提供共享密钥持有者之间的消息鉴别，不能让第三方区分是哪个共享者生成了标签。
-->

---
class: crypto-lesson-slide
---

# MAC：截短报文后还能通过吗？

<CryptoDiagram mode="mac" />

<!--
参考：https://datatracker.ietf.org/doc/html/rfc2104，§2、§6。统一消息 m=to=Bob&amount=100&memo=loan，示意截短为 m'=to=Bob&amount=100。静态图展示附上完整报文 MAC 后的检测能力，标签对 m 与 m' 不同是此例选定密钥下的结果；安全要求是攻击者难以伪造改动后仍通过的标签，不承诺 MAC 数学上对所有不同消息绝无碰撞。
Eve 无须理解密文，也能拦截、删除或改写字节，但截短密文是否仍能被某种加密格式或应用接受取决于具体协议。本页 MAC-only 图故意显示明文，未声称它具有保密性。与加密组合应采用安全协议，现实常用 AEAD。
-->

---
class: crypto-lesson-slide
---

# 数字签名：私钥签名，公钥验签

<CryptoLesson>

<div class="crypto-cols">
<div>

### 两个不同的接口

Alice 保管签名私钥 $sk_A$，验证者持有可信公钥 $pk_A$。

<div class="crypto-formula">

$$\sigma=\operatorname{Sign}_{sk_A}(m)$$

$$\operatorname{Verify}_{pk_A}(m,\sigma)$$

</div>

验签通常返回成功或失败。消息 $m$ 可以随签名一起公开发送。

</div>
<div>

### RSA 签名的数学直觉

先对消息摘要进行签名编码，得到 $u$：

<div class="crypto-formula">

$$u=\operatorname{Encode}(H(m))$$

$$\sigma=u^{d_A}\bmod n_A$$

</div>

验签检查 $\sigma^{e_A}\bmod n_A$ 是否符合消息 $m$ 的签名编码。实际可用 **RSA-PSS**。

</div>
</div>

</CryptoLesson>

<!--
参考：https://datatracker.ietf.org/doc/html/rfc8017 ，§5.2、§8.1、§9.1。Encode 表示规定的摘要与随机化编码，特别是 PSS 中包含盐等信息，验签按 PSS 规则检查，并非简单比较某个固定散列整数。本页为高层直觉，签名不能一般性地定义成“用私钥加密消息”，更不能把公钥验签的目的当成解出保密的原文。签名验证结合可信密钥绑定提供来源与完整性保证；单个可复制的签名不证明签名者此刻在线。Alice 的签名密钥与前面 Bob 的 RSA 加密密钥不同。
-->

---
class: crypto-lesson-slide
---

# 数字签名：谁能为这条消息背书？

<CryptoDiagram mode="signature" />

<!--
参考：https://datatracker.ietf.org/doc/html/rfc8017 §8.1；https://datatracker.ietf.org/doc/html/rfc8446 §4.4.3。消息与 MAC 例子相同，Alice 签名，Bob 使用已经可信绑定到 Alice 的公钥验签。图中对照原消息与金额改为 900 的消息：原消息验签成功，改后消息沿用原签名时验签失败。可复制的旧签名仍可能被重放，后面的 nonce 页解决本次交互的新鲜性。私钥泄露、端点被攻陷等不在本例模型内。
-->

---
class: crypto-lesson-slide
---

# 这个公钥，真的属于 Alice 吗？

<CryptoLesson>

只验证签名还不够，Bob 必须先知道“该用谁的公钥”。

<div class="crypto-cols crypto-spaced">
<div>

### 公钥替换攻击

Eve 发来自己的公钥 $pk_E$，却声称：

> “这是 Alice 的公钥。”

Eve 能用自己的私钥签名。若 Bob 直接相信 $pk_E$，验签成功也会认错人。

</div>
<div>

### 用证书建立绑定

证书包含身份、公钥等信息，由证书颁发者 CA 签署。

Bob 检查：

- 证书链能否追溯到预先信任的根。
- 身份是否符合预期，证书是否有效。
- 之后再用证书中的公钥验签。

</div>
</div>

<div class="crypto-takeaway">证书提供身份与公钥的可信绑定，协议中的签名再证明对方持有相应私钥。</div>

</CryptoLesson>

<!--
参考：https://datatracker.ietf.org/doc/html/rfc5280 §4、§6；https://datatracker.ietf.org/doc/html/rfc8446 §4.4.2、§4.4.3。信任根来自预先配置的信任来源，不能由同一不可信网络上的陌生消息自行宣称。Web TLS 还要匹配目标域名，身份核验规则可参考 RFC 9525：https://datatracker.ietf.org/doc/html/rfc9525 。仅复制一份证书不代表持有对应私钥。证书不是建立可信绑定的唯一方法，也可通过预先核验公钥、固定公钥等机制完成。
-->

---
class: crypto-lesson-slide
---

# 重放攻击：真的报文也可能被滥用

<CryptoDiagram mode="replay" />

<!--
参考：https://datatracker.ietf.org/doc/html/rfc8446 §8、Appendix E.5。本页先用无状态的“收到有效 MAC 就执行”的简化应用说明问题。并不声称实际银行或所有网络协议必然重复转账。数字签名同样能被完整复制，不能单独阻止重放。MAC 的新消息不可伪造性，不等于旧消息不能再次被接受。
-->

---
class: crypto-lesson-slide
---

# 用 nonce 把应答绑定到本次交互

<CryptoDiagram mode="nonce" />

<!--
本页是挑战—应答的概念协议，不对应 TLS 某一条精确消息。nonce 为 number used once，此处 N 是 Bob 的新鲜、不可预测随机挑战，图中 8F31… 为长随机值的简写，不是仅 16 位。N 可以公开，必须连同角色、会话上下文和消息一起认证。sid 代表会话及协议语境；编码要无歧义，实际协议还应绑定对端身份与用途。
Bob 只接受自己当前发出的、尚未消耗的 N，检查成功后将消耗 nonce 与执行业务作为一致的状态更新，防止并发重复处理。对失败或过期挑战有明确处理，跨服务实例需共享适当状态。用于 AEAD 的 nonce 与本页挑战在用途上不同。
参考：https://datatracker.ietf.org/doc/html/rfc8446 §4.1.2–4.1.3、§8；RFC 4086：https://datatracker.ietf.org/doc/html/rfc4086 。
-->

---
class: crypto-lesson-slide
---

# Diffie–Hellman：怎样协商同一个秘密？

<CryptoLesson>

<div class="crypto-cols">
<div>

### 公开参数，保留秘密指数

公开合适的质数 $p$ 和群生成元 $g$。

- Alice 私下选择 $a$，发送 $A=g^a\bmod p$。
- Bob 私下选择 $b$，发送 $B=g^b\bmod p$。
- 网络上能看到 $p,g,A,B$，看不到 $a,b$。

DH 是**密钥协商**。它的输出用于建立后续通信的密钥。

</div>
<div>

### 相同秘密来自指数乘法

<div class="crypto-formula">

$$z_A=B^a\bmod p$$

$$z_B=A^b\bmod p$$

$$z_A=z_B=g^{ab}\bmod p$$

</div>

再计算 $k=\operatorname{KDF}(z,\text{会话上下文})$，用 $k$ 进行对称加密。

</div>
</div>

</CryptoLesson>

<!--
参考：https://datatracker.ietf.org/doc/html/rfc2631 §2.1.1–2.1.2；HKDF 参考 RFC 5869：https://datatracker.ietf.org/doc/html/rfc5869 。实际有限域 DH 应使用规范群参数和经过验证的公值，g 通常取所选安全子群的生成元。现代网络协议常采用椭圆曲线变体 ECDHE，核心的密钥协商思路相同。DH 安全性需要相应的离散对数／计算 Diffie–Hellman 假设及合理参数，不能仅凭幂运算形式作出安全结论。没有身份认证时仍面临主动中间人攻击。
-->

---
class: crypto-lesson-slide
---

# DH：两边怎样都算出同一个数？

<CryptoDiagram mode="dh" />

<!--
玩具算术：p=23，g=5；Alice a=6，A=8；Bob b=15，B=19；19^6 mod 23=8^15 mod 23=2。小参数仅用于看清计算，不能用于安全实现。未将 z=2 直接当成部署中的加密密钥，用 KDF 表示正确的派生接口。
参考：https://datatracker.ietf.org/doc/html/rfc2631 §2.1.1–2.1.2。
-->

---
class: crypto-lesson-slide
---

# 未认证的 DH 会遭遇中间人攻击

<CryptoDiagram mode="mitm" />

<!--
沿用同一组玩具参数。Eve 选 x=13，T=5^13 mod 23=21，以 T 替换 A、B。Alice-Eve 共享 21^6=8^13=18 mod 23；Eve-Bob 共享 21^15=19^13=7 mod 23。两个密钥分别派生，Eve 可以在两边解密、再加密转发。攻击无需知道原始 a、b，也无需求解离散对数。
参考：Diffie & Hellman, New Directions in Cryptography (1976), DOI 10.1109/TIT.1976.1055638；https://bblanche.gitlabpages.inria.fr/proverif/ 中的中间人模型。认证 DH 的现实组合见 https://datatracker.ietf.org/doc/html/rfc8446 §2、§4.4.3。
-->

---
class: crypto-lesson-slide
---

# 把 DH 公值和身份绑定起来

<CryptoLesson>

<div class="crypto-cols">
<div>

### 把整段握手记录纳入签名

握手记录 $T$ 包括双方身份、随机数、群参数和 DH 公值 $A,B$。

例如 Bob 用自己的长期签名私钥计算：

<div class="crypto-formula">

$$\sigma_B=\operatorname{Sign}_{sk_B}(T)$$

</div>

Alice 先确认 Bob 公钥的归属，再检查签名。

</div>
<div>

### Eve 还能替换公值吗？

Eve 若把 $B$ 改成 $T_E$，握手记录就改变了。

她没有 Bob 的签名私钥，难以为改后的记录生成有效签名，Alice 就会拒绝。

若还需要 Bob 确认 Alice 的身份，可以进一步采用客户端签名或其它认证方式。

</div>
</div>

<div class="crypto-takeaway">DH 建立共享秘密，签名和可信公钥负责把这次密钥协商联系到对方身份。</div>

</CryptoLesson>

<!--
参考：https://datatracker.ietf.org/doc/html/rfc8446 §4.4.3、§4.4.4。T 是握手记录示意，不是前一页 Eve 的公值 T；正文把 Eve 公值写为 T_E 避免混淆。具体 TLS CertificateVerify 签署的是包含协议上下文的握手记录摘要，而不是把所有字段原样直接送入裸 RSA。TLS 的完整认证还依赖证书验证和 Finished 对握手及密钥的确认。使用新生成的临时 DH 指数并妥善删除，可以提供相应的前向安全性质；此处不展开。
-->

---
class: crypto-lesson-slide
---

# TLS：把这些机制组合成安全通道

<CryptoDiagram mode="tls" />

<!--
参考：https://datatracker.ietf.org/doc/html/rfc8446 ，Figure 1、§4.1、§4.4、§5.2–5.3、§7、§8。本图选择带证书认证、临时 (EC)DHE 的 TLS 1.3 完整握手，不画恢复、PSK、HelloRetryRequest、可选客户端认证和 0-RTT。花括号表示使用握手密钥保护的消息，省略 EncryptedExtensions 等细节。ServerHello 后双方可导出握手密钥，应用密钥依赖进一步的握手记录。握手保密不能代替验证服务器身份。
AEAD 的每条记录 nonce 由静态 IV 与本方向记录序号构造。序号不一定显式放入报文中，图只表示其受到密码学绑定。正常连接内重放旧密文不会在后续序号下通过验证。0-RTT 有额外重放风险，业务级请求重试仍需幂等机制，不把 TLS 说成能自动消除所有应用层重复操作。服务器默认不凭客户端 Finished 就获得客户端现实身份。
-->

---
class: crypto-lesson-slide
---

# 这些机制分别解决什么问题？

<CryptoLesson>

<div class="crypto-compact-table">

| 机制 | 主要作用 | 需要配合什么 |
| --- | --- | --- |
| RSA-OAEP | 向持私钥的接收方保密 | 可信公钥、消息鉴别 |
| MAC / HMAC | 共享密钥双方的消息鉴别 | 安全共享密钥、检查新鲜性 |
| 数字签名 | 私钥授权消息，公钥验证 | 公钥归属可信、会话上下文 |
| nonce / 序号 | 区分本次消息和旧消息 | 鉴别保护、检查接收状态 |
| DH / ECDHE | 建立共享秘密 | 认证公值、密钥派生 |
| AEAD | 同时加密和鉴别数据 | 正确使用密钥、nonce 和上下文 |

</div>

<div class="crypto-takeaway">安全协议要验证每一步依赖的信息，才能把这些工具组合成安全通道。</div>

<p class="crypto-small">密码学不能保证网络一定可用，业务请求的重试还需要防止重复执行。</p>

</CryptoLesson>

<!--
本页综合前文。RSA 加密、MAC、签名、DH、nonce 与 AEAD 的作用不互相替代。参考：https://datatracker.ietf.org/doc/html/rfc8017 ；https://datatracker.ietf.org/doc/html/rfc2104 ；https://datatracker.ietf.org/doc/html/rfc2631 ；https://datatracker.ietf.org/doc/html/rfc8446 。对签名的来源保证以可信公钥及私钥未泄露为前提。nonce 要依协议要求唯一或不可预测，并与认证上下文绑定。可用性和业务去重不是密码原语单独保证的性质。
-->

<!-- modern-crypto-section:end -->

---


# 端口号再理解：服务 vs 进程

Ports in practice

<div grid="~ cols-2 gap-8">
<div text-sm>

- **端口号是 16 位整数**，范围 0–65535
- 服务器通常在一个固定端口上监听；同一服务器端口可以同时承载多个 TCP 连接

常见分类：

- **知名端口（well-known ports）**：0–1023  
  例如 22/ssh，80/http，443/https
- **登记端口（registered ports）**：1024–49151
- **临时端口（ephemeral ports）**：49152–65535  
  客户端发起连接时由内核自动分配，用完就释放

</div>

<div text-sm>

一个 TCP 连接由 **套接字对** 唯一确定：

$$
(\text{客户端 IP} : \text{客户端端口},\; \text{服务器 IP} : \text{服务器端口})
$$

因此：

- 多个客户端可以同时连到同一台服务器的同一端口（例如 80）
- 它们通过 **不同的客户端 IP + 客户端端口** 来区分

这和后面要讲的“监听描述符 vs 已连接描述符”是一致的。

</div>
</div>

---

# 互联网分层协议回顾

Internet protocol stack

<div grid="~ cols-2 gap-8">
<div text-sm>

经典五层模型（自上而下）：

1. **应用层（Application）**
   - 定义应用数据长什么样、完成什么任务
   - HTTP、DNS、SMTP、FTP……
2. **传输层（Transport）**
   - 在主机上的 **进程与进程之间** 传输数据
   - TCP（可靠字节流）、UDP（尽力而为数据报）
3. **网络层（Network）**
   - 在 **主机与主机之间** 选路径、转发分组
   - IP、路由协议（OSPF、BGP）

</div>

<div text-sm>

4. **链路层（Link）**
   - 相邻网络节点之间的帧传输
   - 以太网、WiFi、PPP …
5. **物理层（Physical）**
   - 比特在具体媒介上的传输方式
   - 电压、电平、调制方式、光脉冲……

在 CSAPP 的视角下：

- 我们写的 **网络程序** 主要生活在 **应用层**
- 通过 **套接字（socket）** 使用操作系统提供的 **传输层服务（TCP/UDP）**

</div>
</div>

<div class="text-sm text-gray-5 mt-4">

研讨题 Q7（1）：任选一次“从浏览器打开网页”的过程，试着用这五层模型描述一下：每一层大概在做什么事？

</div>

---

# 封装与解封装：数据在层间怎么走？

Encapsulation

<div grid="~ cols-2 gap-8">
<div text-sm>

发送端逐层 **加头部（Header）**：

- 应用层：生成消息 `M`
- 传输层：加上传输头 `Ht` → 段（segment） `[Ht | M]`
- 网络层：加上网络头 `Hn` → 数据报（datagram） `[Hn | Ht | M]`
- 链路层：加上链路头 `Hl` → 帧（frame） `[Hl | Hn | Ht | M]`

在每一层，协议只关心自己加的那个头，以及上一层交给它的“有效载荷”。

</div>

<div text-sm flex flex-col justify-center>

接收端反过来做 **解封装**：

- 链路层：检查并去掉 `Hl`，把 `[Hn | Ht | M]` 交给网络层
- 网络层：根据 `Hn` 做路由，最终在目的主机去掉 `Hn`
- 传输层：根据 `Ht` 找到正确的 socket，去掉 `Ht`
- 应用层：拿到原始消息 `M`，交给应用程序处理

这就是 ICS22 里那套“套娃式”封装 / 解封装的过程。

</div>
</div>

<div class="text-sm text-gray-5 mt-4">

研讨题 Q7（2）：结合上一页的五层模型，你能在纸上画出一次从客户端到服务器的“封装 → 路由转发 → 解封装”的流程图吗？

</div>

---

# 套接字

Socket

套接字（Socket）：提供了一层抽象，让网络 I/O 对于进程而言就像文件 I/O 一样，可以类比文件描述符。

<span class="text-sm text-gray-5">

然而，套接字还是与传统的文件 I/O 有所差异，在使用前需要调用一些特殊函数

</span>

套接字是连接的一个 **端点**{.text-sky-5}，一对套接字组成一个连接。

套接字地址形如 `(IP 地址:端口号)`

套接字对形如 `(客户端 IP:客户端端口, 服务端 IP:服务端端口)`，其唯一确定了一个连接。

![socket_pair](/08-Network/socket_pair.png){.mx-auto.h-30}

<!-- 

展示 Surge

 -->

---

# 套接字接口

Socket interface

<div grid="~ cols-3 gap-6">
<div>

### 类型定义


套接字接口是一组函数，和 Unix I/O 函数结合创建网络应用。

`sin` 前缀：Socket Internet

IP 地址结构中存放的地址总是以（大端法）网络字节顺序存放的

</div>

<div col-span-2>

```c
/* IPv4 地址结构，4B */
struct in_addr {
    uint32_t  s_addr; /* 网络字节顺序的地址 (大端序) */
}; 

/* 套接字地址结构，16B */
typedef struct sockaddr SA;
struct sockaddr {
    uint16_t sa_family; /* 协议族，2B，如 AF_INET（IPv4）、AF_INET6（IPv6） */
    char sa_data[14];   /* 存储具体的地址数据，14B，与协议族相关 */
}; // 整体 16B

/* 套接字地址结构，16B */
struct sockaddr_in {
    uint16_t sin_family;   /* 协议族 (总是 AF_INET) */
    uint16_t sin_port;     /* 端口号（网络字节序） */
    struct in_addr sin_addr; /* IP 地址（网络字节序） */
    unsigned char sin_zero[8]; /* 填充到 sizeof(struct sockaddr) = 16B */
}; // 兼容 sockaddr，整体 16B

```

</div>
</div>


---

# 套接字接口

Socket interface

<div grid="~ cols-3 gap-8">
<div text-sm>

### 客户端{.mb-4}

- `getaddrinfo`：获取地址信息
- `socket`：创建套接字
- `connect`：连接到服务器
- `rio_writen`：发送 $n$ 字节数据
- `rio_readlineb`：读取一行数据
- `close`：关闭套接字

</div>

<div col-span-2>

![socket_interface](/08-Network/socket_interface.png){.mx-auto}

</div>
</div>

---

# 套接字接口

Socket interface

<div grid="~ cols-3 gap-8">
<div text-sm>

### 服务器{.mb-4}

- `getaddrinfo`：获取地址信息
- `socket`：创建套接字
- `bind`：绑定套接字到地址
- `listen`：监听套接字
- `accept`：接受连接
- `rio_readlineb`：读取一行数据
- `rio_writen`：发送 $n$ 字节数据
- `close`：关闭套接字

</div>

<div col-span-2>

![socket_interface](/08-Network/socket_interface.png){.mx-auto}

</div>
</div>

---

# TCP 建连：connect 与 accept

<div class="flex justify-center">

```mermaid {scale: 0.78}
sequenceDiagram
    participant C as 客户端
    participant S as 服务器
    Note over S: listen() 完成
    Note over S: accept() 阻塞等待
    Note over C: 调用 connect()
    C->>S: SYN
    S->>C: SYN + ACK
    C->>S: ACK
    Note over C: connect() 成功返回
    Note over S: accept() 返回 connfd
```

</div>

---

# 套接字接口

Socket interface

为什么要搞得这么复杂？

<v-clicks>

网络编程不像文件 I/O 那么 “确定”{.text-sky-5.font-bold}

对于客户端：

</v-clicks>

<v-clicks text-sm>

1. 为了得到连接对方的信息，我们需要先用 `getaddrinfo` 获取对方的网络连接信息。
2. 然后用 `socket` 创建一个尚未连接的套接字；此时还没有设置对端地址。
3. 调用 `connect` 指定服务器地址并尝试建立连接；成功后即可通过该套接字通信。
4. 然后我们就可以调用 `rio_writen` 和 `rio_readlineb` 来发送和接收数据了。
5. 最后我们调用 `close` 关闭套接字，终止连接，释放描述符使之可以被重用。

</v-clicks>


---

# 套接字接口

Socket interface

对于服务端：

<v-clicks text-sm>

1. 为了能够参与到网络连接，我们需要先用 `getaddrinfo` 获取自己的网络连接信息。
2. 然后我们需要用 `socket` 创建一个套接字，用于监听客户端的连接请求，此时，这个套接字依旧是 **不可用**{.text-sky-5} 的。
3. 调用 `bind` 将套接字绑定到获取到的地址信息上，声明对某个端口（如 HTTP 对 80 端口）的占用，这样套接字就可以使用了。
4. 调用 `listen` 来将之转为监听套接字，这样套接字就可以监听客户端的连接请求了。
5. 接下来，我们调用 `accept` 来从监听序列中取出一个套接字，这代表我们接受了客户端的连接请求，这样，我们就可以使用这个套接字和客户端进行通信了。
6. 调用 `rio_readlineb` 和 `rio_writen` 来发送和接收数据。
7. 当读到客户端调用 `close` 关闭连接的信息后，我们也调用 `close` 关闭套接字，从而允许这个套接字被重用。

</v-clicks>

<div class="text-sm text-gray-5">

<v-clicks>

你可能会疑惑，为什么不能合并 `bind` 和 `listen`？它们似乎都只在服务端使用。

- `bind` 代表绑定，它使得侦听端口固定了下来。在客户端不需要这个过程，每次连接随便分配一个可用端口即可。
- `listen` 代表监听，它让套接字从主动套接字变为被动套接字。


</v-clicks>

</div>

---

# 套接字接口

Socket interface


`getaddrinfo` 函数用于获取地址信息


```c
int getaddrinfo(const char *host, const char *service, const struct addrinfo *hints, struct addrinfo **res);
void freeaddrinfo(struct addrinfo *res);
```

<div grid="~ cols-2 gap-8">
<div text-sm>

- `host`：主机名，可以是 `127.0.0.1`、`localhost`、域名或点分十进制地址；设置 `AI_PASSIVE` 时传入 `NULL` 可得到本机通配地址
- `service`：服务名，可以是 `80`（十进制端口号）或 `http`，端口号或服务名都可以
- `hints`：提示信息，控制行为
- `res`：地址信息链表，存放结果

`ai` 是 `addrinfo` 的缩写

`canonname` 全称 canonical name，即规范、权威名

</div>

<div>

![getaddrinfo_res](/08-Network/getaddrinfo_res.png){.mx-auto.h-70}

</div>
</div>

---

# 套接字接口

Socket interface

`socket` 函数用于创建可供读写的套接字。

```c
int socket(int domain, int type, int protocol);
```

- `domain`：协议族，如 `AF_INET` / `AF_INET6`
- `type`：套接字类型，如 `SOCK_STREAM` / `SOCK_DGRAM`
- `protocol`：协议，如 `0`

使用 `getaddrinfo` 获取地址信息后，可以自动生成这些所需参数。

---

# 套接字接口

Socket interface

`connect` 函数用于建立和服务器的连接。

```c
int connect(int sockfd, const struct sockaddr *addr, socklen_t addrlen);
```

- `sockfd`：套接字描述符
- `addr`：套接字地址
- `addrlen`：套接字地址长度

<div text-sky-5>

注意，`connect` 函数会阻塞，直到连接建立成功或失败。

而且还要注意，`connect` 是否返回，与服务器是否 `accept` 无关。

前者返回 `0` 表明建立了连接，后者代表开始服务器处理这个连接。

</div>

---

# 套接字接口

Socket interface

`bind` 函数用于在服务器将套接字绑定到地址。它声明对某个端口（如 HTTP 对 80 端口）的占用。

```c
int bind(int sockfd, const struct sockaddr *addr, socklen_t addrlen);
```

- `sockfd`：套接字描述符
- `addr`：套接字地址
- `addrlen`：套接字地址长度

依旧是最好使用 `getaddrinfo` 获取地址信息后，可以自动生成这些所需参数。

---

# 套接字接口

Socket interface

`listen` 函数用于在服务器将套接字转为监听套接字。该端口必须首先被声明占用（`bind`）。

```c
int listen(int sockfd, int backlog);
```

- `sockfd`：套接字描述符
- `backlog`：等待 `accept` 的连接队列长度上限；它不表示服务器最多能同时处理多少个已连接客户端

调用完 `listen` 后，对于连接请求，会放入队列。

回忆：这是一个队列，建立连接后，我们先放进去，但不代表我们立即调用 `accept` 来处理。

监听描述符只被创建一次，存在于整个生命周期。{.text-sky-5}

---

# 套接字接口

Socket interface

`accept` 函数用于在服务器接受连接。

```c
int accept(int sockfd, struct sockaddr *addr, socklen_t *addrlen);
```

- `sockfd`：监听套接字描述符
- `addr`：客户端套接字地址会被填写在这里
- `addrlen`：客户端套接字地址长度

从队列取出一个已建立的连接，并为该连接返回新的描述符 `fd`

<div text-sm>

- 多个连接存在时，每个连接有各自的 `fd`，但共用一个端口号，即监听时的端口号。
- 系统内部用 `(源 IP 地址，源端口号，目的 IP 地址，目的端口号)` 区分连接
- 因此，即使多个连接共用服务器端口号，也能区分
- 即使原先监听描述符被提前关闭，也不影响已经建立的连接。

</div>

已连接描述符只存在于为一个客户端服务的过程中。{.text-sky-5}

---

# 监听描述符 vs 已连接描述符

listen fd vs connected fd

![listen_fd_vs_connected_fd](/08-Network/listen_fd_vs_connected_fd.png){.mx-auto}

<!-- 

看 Surge

-->

---

# 套接字接口辅助函数

Socket interface helper functions

<div grid="~ cols-2 gap-8">
<div>

### `open_clientfd`

```c
int open_clientfd(char *hostname, char *port);
```

客户端调用 `open_clientfd` 函数建立与服务器的连接，该服务器运行在主机 `hostname` 上，在端口号 `port` 上监听连接请求。

等价于 `socket` + `connect`

</div>

<div>

### `open_listenfd`

```c
int open_listenfd(char *port);
```

服务端调用 `open_listenfd` 函数，服务器创建一个监听描述符，准备好接收连接请求。

等价于 `socket` + `bind` + `listen`


</div>
</div>


---

# Web 编程与应用层概览

Web application

- 前面我们已经学会了：  
  用 **套接字（socket）+ TCP** 在两端进程之间传字符串、构造 echo server/client。
- 这一节开始，把这些能力“包装”成真正的 **Web 服务**：
  - 使用 **HTTP 协议** 在浏览器与服务器之间传输数据
  - 处理 **静态内容**（HTML / 图片等文件）
  - 生成 **动态内容**（程序运行产生的页面）
  - 理解 **CGI / 代理（proxy）/ 防火墙（firewall）** 等组件在体系结构中的位置
- 你可以把它理解为：  
  > “在我们已经掌握的 TCP 套接字之上，再加一层应用层协议和应用逻辑。”

<!-- :contentReference[oaicite:0]{index=0} -->

---

# Web 服务器的基本工作模式

Basic

> HTTP = 应用层协议；底层还是我们熟悉的 **TCP 字节流**

<div grid="~ cols-2 gap-8">
<div>

典型交互过程：

1. 浏览器（client）向服务器发起 TCP 连接（默认端口 80 / 443）
2. 在这条 TCP 连接上发送 **HTTP 请求报文**
3. 服务器解析请求、找到对应资源（文件 / 程序），生成 **HTTP 响应报文**
4. 把响应发回浏览器，浏览器渲染页面
5. 一段时间后，双方关闭连接（短连接 / 长连接均可）

</div><div>

可以用简单示意图表示：

- Web 客户端（浏览器）
  - 通过 TCP 发送请求
- Web 服务器进程
  - 监听端口，`accept` 连接
  - 解析 HTTP 请求 → 决定返回什么内容 → 通过 `write` 回给客户端

</div></div>
---

# Web 内容与 MIME 类型

Web content and MIME type


<div grid="~ cols-2 gap-8">

<div>

Web 服务器给浏览器返回的是 **一串字节 + 类型描述**：

- 内容本身：任意字节序列
- MIME type：告诉浏览器“这段字节应该怎么解释”

常见 MIME 类型示例：

- `text/html`：HTML 文档
- `text/plain`：纯文本
- `image/png`：PNG 图片
- `image/jpeg`：JPEG 图片
- `application/json`：JSON 数据

</div>

<div>

在 HTTP 响应中，通常通过头部字段声明，例如：

```http
Content-Type: text/html; charset=utf-8
Content-Length: 1234
```



浏览器根据 `Content-Type` 决定是渲染为网页、下载文件，还是交给插件处理。


</div>
</div>

---

# 静态内容

static content 

<div grid="~ cols-2 gap-8">

<div>

* 内容预先存在于服务器的文件系统中
* 请求到来时，只是 **读文件 → 按字节原样发送**
* 例如：

  * `.html` 页面
  * `.css` 样式表
  * `.js` 脚本文件
  * 图片、音频、视频等静态资源

</div>
<div>

在简单 Web 服务器（比如 Tiny）里，典型流程：

1. 解析出 URL 的路径部分，例如 `/img/logo.png`
2. 在配置的根目录（document root）下拼出真实文件路径
3. `open` + `read` / `mmap` 文件
4. 发送 HTTP 头（包含 `Content-Type`, `Content-Length`）
5. 发送文件内容

</div></div>

---

# 动态内容

dynamic content

<div grid="~ cols-2 gap-8">

<div>

* 内容由 **程序在请求到来时现算出来**
* 程序根据请求参数、数据库内容、登录状态等生成 HTML / JSON
* 常见情况：

  * 查询成绩、购物车页面、搜索结果
  * RESTful API 返回的 JSON
  
</div>
<div>

在早期/教学场景下，典型实现方式：**CGI（Common Gateway Interface）**

* Web 服务器作为“父进程”
* 收到某类请求时 `fork` 子进程，执行某个可执行文件
* 把请求相关的信息通过 **环境变量 / 标准输入** 传给子进程
* 服务器把子进程的 **标准输出** 重定向到已连接套接字，子进程输出的 header 和 body 直接发送给客户端

</div>
</div>

---

# URL

Uniform Resource Locator

一个典型 URL：`http://www.cmu.edu:80/index.html`

可以拆成几部分：

<div text-sm>

* 协议（scheme）：`http`
* 主机名（host）：`www.cmu.edu`
* 端口号（port）：`80`（省略时 HTTP 默认为 80，HTTPS 默认为 443）
* 路径（path）：`/index.html`

客户端（浏览器）根据前半部分做出的决定：

* 通过 DNS 把 `www.cmu.edu` 解析成 IP 地址
* 使用 TCP 连接到 `(IP, 80)`，说明要用 HTTP 通信

服务器根据后半部分做出的决定：

* 路径 `/index.html` 通常映射为服务器上的某个文件
* 如果路径落在某个“动态目录”（例如 `/cgi-bin/`）下，则启动相应程序生成动态内容

</div>

---

# HTTP 请求报文结构

HTTP Request

<div text-sm>

最简化的 HTTP 请求由三部分组成：

1. **请求行（request line）**

   ```http
   GET /index.html HTTP/1.1
   ```

2. **若干请求头（request headers）**

   ```http
   Host: www.cmu.edu
   User-Agent: Mozilla/5.0 ...
   Accept: text/html, image/*, */*
   ```

3. **空行 + 可选的请求体（body）**

   ```http

   （这里可能是表单数据、JSON 等）
   ```

* 请求方法常见有：`GET`, `POST`, `HEAD`, `PUT`, `DELETE` 等
* 在 HTTP/1.1 中，`Host` 头是必须的（支持虚拟主机）

</div>

---

# HTTP 响应报文结构

HTTP response

<div grid="~ cols-2 gap-8">

<div text-sm>

HTTP 响应也分三块：

1. **状态行（status line）**

   ```http
   HTTP/1.1 200 OK
   ```

2. **若干响应头（response headers）**

   ```http
   Date: Wed, 05 Nov 2014 17:37:26 GMT
   Server: Apache/2.4.10 (Unix)
   Content-Type: text/html; charset=utf-8
   Content-Length: 4096
   ```

3. **空行 + 响应体（body）**

   ```http

   <html>
     ...
   </html>
   ```

</div>

<div>

常见状态码：

* `200 OK`：请求成功
* `301 Moved Permanently`：资源永久重定向到新的 URL
* `404 Not Found`：找不到资源
* `500 Internal Server Error`：服务器内部出错

</div>
</div>

---

# Tiny Web Server

Tiny

<div leading-tight>

Tiny 是教材里的一个极简 Web 服务器（顺序服务器）：

典型处理流程（伪代码）：

1. `listenfd = open_listenfd(port)`
2. 无限循环：
   1. `connfd = accept(listenfd, ...)`
   2. 读取一行请求行：`GET /path/to/resource HTTP/1.0`
   3. 解析出 method / uri / version
   4. 根据 uri 判断：
      * 若是 **静态内容**：调用 `serve_static`
      * 若是 **动态内容**：调用 `serve_dynamic`
   5. 关闭 `connfd`
   
</div>


---

# 代理

Proxy

<div grid="~ cols-2 gap-8">

<div>

**HTTP 代理** 位于客户端与源站服务器之间：

```text
Client  <--HTTP-->  Proxy  <--HTTP/HTTPS-->  Origin Server
```

* 对客户端来说，代理就像是“服务器”
* 对源站来说，代理又表现为“客户端”

</div>

<div text-sm leading-tight>

常见用途：

* **缓存（caching）**
  * 把常用的静态内容缓存在代理本地，下次用户访问可以直接返回
  * 减少跨国/跨运营商访问的延迟和带宽消耗
* **日志与审计（logging）**
  * 记录访问行为，便于统计与安全分析
* **内容过滤（filtering）**
  * 屏蔽某些站点 / URL / 关键字
* **性能优化 / 转码（transcoding）**
  * 压缩图片、改编视频码率，给移动端省流量

</div>
</div>


---

# NAT 与防火墙

NAT and Firewall

<div grid="~ cols-2 gap-8">

<div text-sm>

现实中的互联网已经与最初“所有主机都能互相直连”的理想模型差别很大：

1. **动态地址分配（DHCP）**
   * 家用路由器 / 校园网网关通过 DHCP 给终端临时分配私有地址
   * 例如：`192.168.1.5`, `10.x.y.z` 等，只在本地网络中有效

2. **NAT（Network Address Translation）/ 家用路由器**
   * 内网多台机器共享一个公网地址
   * 出口设备把报文的源地址、源端口改写成自己的公网 IP + 某个端口
   * 回包时再反向映射回去
  
</div>

<div text-sm>

3. **防火墙（Firewall）**
   * 对经过的报文进行 **过滤和策略控制**
   * 典型作用：
     * 对某些端口/协议/目的地址“封堵”或限速
     * 只允许“从内往外”的连接，拒绝外部主动访问内网主机
   * 企业/学校网关上常见：保护内部服务器和终端不被互联网直接攻击

对于应用程序员来说：

* 需要意识到：你的 socket 程序通常跑在“防火墙后面”
* 主动对外“监听”的服务器，常常需要特殊配置（端口映射 / 反向代理 / 云厂商 SLB）

</div>
</div>

---
layout: cover
class: text-center
coverBackgroundUrl: /08-Network/cover.jpg
---

# Thank you for your listening!


<style>
  div{
   @apply text-gray-2;
  }
</style>
