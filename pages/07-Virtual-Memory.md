---
# You can also start simply with 'default'
theme: academic
# random image from a curated Unsplash collection by Anthony
# like them? see https://unsplash.com/collections/94734566/slidev
# background: bg.jpg
# some information about your slides (markdown enabled)
title: "07-Virtual-Memory"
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
coverBackgroundUrl: /07-Virtual-Memory/cover.jpg
---
# Virtual Memory

Menghong Yu, EECS, PKU

<style>
  div{
   @apply text-gray-2;
  }
</style>

---

# 虚拟内存

Virtual Memory

为什么要使用虚拟内存？

<div v-click>

虚拟内存是一层很关键的抽象：

</div>

<v-clicks>

- 它隐藏了物理内存的细节，为程序提供了一个抽象的、一致的内存视图
- 它保证了每个进程地址空间的独立性，使得进程之间不会相互干扰
- 可以提供大于物理内存容量的虚拟地址空间，并按需使用物理内存

</v-clicks>

---

# 物理寻址和虚拟寻址

<div grid="~ cols-2 gap-8" text-sm>
<div>

###### 物理寻址

![physical_addressing](/07-Virtual-Memory/physical_addressing.png){.h-55.mx-auto}

1. 获得物理地址（PA，Physical Address）
2. 通过地址总线访问物理内存

物理地址不要求总量 $M$ 是 2 的幂次，寻址范围 $0 \sim M-1$

</div>

<div>

###### 虚拟寻址

![virtual_addressing](/07-Virtual-Memory/virtual_addressing.png){.h-55.mx-auto}

1. 获得虚拟地址（VA，Virtual Address）
2. 通过 CPU 中的内存管理单元（MMU）的转换，将虚拟地址转换为物理地址
3. 通过地址总线访问物理内存

虚拟地址要求总量 $N$ 是 2 的幂次，即满足 $N = 2^n$，寻址范围 $0 \sim N-1 / 0 \sim 2^n - 1$

</div>
</div>

---

# 虚拟内存做为缓存的工具

Virtual Memory as a tool for caching

<div grid="~ cols-2 gap-8">
<div>

回想我们在第六章学习过的内容：

访问更低级存储设备前，我们会先访问更高一级存储设备，试图命中缓存。

由于使用虚拟内存寻址时，我们会先访问虚拟内存，再访问物理内存，所以我们可以将先前是否缓存的检查放到虚拟内存这一层。

</div>

<div>

![memory_hierarchy](/07-Virtual-Memory/memory_hierarchy.png){.mx-auto}

</div>
</div>

---

# 虚拟内存做为缓存的工具

Virtual Memory as a tool for caching

<div grid="~ cols-2 gap-8">
<div>


任何时刻，虚拟内存的集合分为三个不相交的子集：

- **未分配的**{.text-sky-500}：完全没在虚拟内存中分配（用不到、省下来）
- 已分配的
  - **已缓存的**{.text-lime-500}：已经在物理内存中缓存，不需要到到硬盘中取
  - **未缓存的**{.text-amber-500}：不在物理内存中缓存，需要到硬盘中取

和之前在缓存中最小交换的单位是 **块** 一样，虚拟内存中最小交换的单位是 **页**{.text-sky-5}。


</div>

<div>


![vm_as_cache](/07-Virtual-Memory/vm_as_cache.png){.mx-auto}

</div>
</div>

---


# 页表

Page Table

<div grid="~ cols-2 gap-8">
<div text-sm>

由于现在虚拟内存参与到了缓存机制中，所以和之前的缓存一样，虚拟内存也需要一个方式来判断一个页是否完成了缓存，而这，就是页表。

页表是一个页表条目（Page Table Entry, PTE）的数组。

每个页表条目由一个有效位（valid bit）和一个 n 位地址字段组成：

有效位：判断一个页是否在物理内存中

- 0：不在物理内存中，对应的页表项为：
  - 空（**未分配**，`NULL`）
  - 该虚拟页在磁盘后备存储中的位置（**未缓存**）
- 1：**已缓存**，缓存在了物理内存中，对应项为 **物理页**{.text-sky-5} 的起始地址


</div>

<div text-xs>

![page_table](/07-Virtual-Memory/page_table.png){.h-60.mx-auto}

Key Points:

- **地址翻译所需的页表页位于物理内存中。**
- **DRAM 缓存是全相联的，所以任意物理页都可以包含任意虚拟页。**


</div>
</div>

---

# 比较：页表 vs 全相联缓存

<div grid="~ cols-2 gap-8">
<div>

###### 页表

![page_table](/07-Virtual-Memory/page_table.png){.h-70.mx-auto}

</div>

<div>

###### 全相联缓存

![review_fully_associative](/07-Virtual-Memory/review_fully_associative.png){.mx-auto}

</div>
</div>

用于检索的 **有效位** 和 **标记位** 被抽离出来，成为了页表；**标记位不复存在**，因为页表包括了整个虚拟地址空间。

实际存储信息的 **高速缓存块** 拼在一起，组成了 **物理内存**。

---

# 页表索引

Page Table Indexing

<div grid="~ cols-2 gap-8">
<div>

#### 成功

如果已缓存（有效位为 `1`），称为 **页命中（Page Hit）**：

直接从页表中对应的物理内存地址中读取数据即可


</div>

<div>

#### 失败

如果未缓存（有效位为 `0`），称为 **缺页（Page Fault）**：

此时会触发一个 **缺页异常**（Page Fault）

> 回顾：缺页异常是？类型（同步 / 异步）、恢复到的地点是？
> 
> <span v-click text-sky-5>故障、同步、当前指令 $I_{cur}$</span>

</div>
</div>

<div v-click>

缺页异常调用内核中的缺页异常处理程序，选择一个 **牺牲页**（如果牺牲页被修改了，就写回磁盘）

然后用所需虚拟页替换之，并修改牺牲页和新虚拟页对应的页表条目。

**分配页面**：调用 `malloc` 会先取得一段虚拟地址空间；首次访问其中的页面时，内核再分配物理页并更新对应的页表条目（PTE）。

</div>

<!-- (Tips：类比 Cache Hit 和 Cache Miss！) -->

---

# 局部性

Locality

从内存到磁盘的交换时间很长会导致高昂的不命中处罚。

程序通常集中访问工作集中的页面，因此虚拟内存能够利用时间局部性；连续地址访问也能利用页内的空间局部性。

抖动（thrashing）：如果工作集的的大小超出了物理内存的大小，那么这时页面还是会不断地换进换出。

---

# 虚拟内存用作内存管理

Virtual Memory as a Memory Management Tool

<div grid="~ cols-2 gap-8">
<div>

全局单页表 → 每个进程拥有一个独立的页表。

提供了一个 **假象**：每个进程独占所有物理内存。

<v-clicks text-sm>

- **简化链接**：每个进程使用了类似的内存格式，使得链接器的设计和实现被大大简化（不用考虑物理地址 PA，只用考虑虚拟地址 VA）
- **简化加载**：将 `.text` 和 `.data` 节加载到新创建的进程中时，只需要分配虚拟页并将页表条目指向目标文件中适当的位置
- **简化共享**：不同进程中适当的虚拟页面可以映射到相同的物理页面
- **简化内存分配**：物理页面可以随机地分散在物理内存中（这项单页表就有）

</v-clicks>
</div>

<div relative>
<div :class="$clicks<=1 ? 'opacity-100' : 'opacity-0'" transition duration-400 absolute>

![private_address_space](/07-Virtual-Memory/private_address_space.png){mx-auto}

</div>
<div :class="$clicks==2 ? 'opacity-100' : 'opacity-0'" transition duration-400 absolute>

![page_table](/07-Virtual-Memory/page_table.png){mx-auto}

</div>
<div :class="$clicks>=3 ? 'opacity-100' : 'opacity-0'" transition duration-400 absolute>

![vm_share_page](/07-Virtual-Memory/vm_share_page.png){mx-auto}

</div>
</div>
</div>

---

# 虚拟内存作为内存保护的工具

Virtual Memory as a Memory Protection Tool

除了标明是否缓存的有效位，页表条目中还可以包含数个 **权限位（protection bit）**{.text-sky-5}，用于标明一个页的权限。

访问未映射页面或违反页表权限时，CPU 会触发 **缺页异常**，由内核的异常处理程序接管。

Linux Shell 一般将其报告为 **段错误（Segmentation Fault）**{.text-red-5}。


![mem_protection](/07-Virtual-Memory/mem_protection.png){.h-70.mx-auto}

<!-- 

| 类别   | 原因                     | 异步 / 同步 | 返回行为               |
|--------|--------------------------|-----------|------------------------|
| 中断（Interrupt）   | 来自 I/O 设备的信号      | 异步  | 总是返回到下一条指令 $I_{next}$   |
| 陷阱（Trap）   | 有意的异常               | 同步      | 总是返回到下一条指令 $I_{next}$   |
| 故障（Fault）   | 潜在可恢复的错误         | 同步      | 可能返回到当前指令 $I_{cur}$     |
| 终止（Abort）   | 不可恢复的错误           | 同步      | 不会返回               |


 -->

---

# 段错误实例：访问虚拟地址 0

以 Linux 中未映射的虚拟地址 0 为例

<div grid="~ cols-2 gap-10">
<div>

### 空指针写入：segv.c

```c {2-3}
int main(void) {
    int *p = (int *)0;
    *p = 1;
    return 0;
}
```

### 在 Shell 中运行

```sh
$ gcc -O0 segv.c -o segv
$ ./segv
Segmentation fault
```

</div>
<div>

### 从 CPU 异常到进程终止

<div class="text-center text-[21px] leading-normal mt-4">
<div>访问虚拟地址 <code>0</code>（未映射）</div>
<div class="text-sky-5 my-1">↓</div>
<div>CPU 触发<strong class="text-sky-5">缺页异常</strong></div>
<div class="text-sky-5 my-1">↓</div>
<div>内核判断这是非法访问<br>向进程发送 <code>SIGSEGV</code></div>
<div class="text-sky-5 my-1">↓</div>
<div>进程按默认动作终止<br>Shell 显示 <code class="text-red-5">Segmentation fault</code></div>
</div>

</div>
</div>

CPU 触发的是缺页异常；SIGSEGV 是内核发送给进程的信号。{.text-sm.text-sky-5}

<!--
本页按本课 Linux / x86-64 环境说明用户态访问未映射地址 0 的过程，进程使用 SIGSEGV 的默认处置。
空指针解引用在 C 中属于未定义行为；代码以 -O0 展示常见工具链产生的实际访存，不把此流程作为任意 C 实现的语言保证。
SIGSEGV 的默认动作是终止并尝试生成 core dump；是否生成文件、Shell 是否附加“core dumped”取决于环境配置，此处只显示主要提示。
合法但未驻留的页面可以由内核调入后重试；本例不属于这种可修复的缺页。
参考：https://github.com/torvalds/linux/blob/master/arch/x86/mm/fault.c
参考：https://man7.org/linux/man-pages/man7/signal.7.html
-->


---

# 虚拟地址翻译

Virtual Address Translation

<div grid="~ cols-2 gap-8">
<div>

回顾：缓存寻址

<div class="text-sm">

| 缓存  | 虚拟内存 |
| ----- | ---- |
| 有效位 | 页表有效位 |
| 标记位 | /，用于页表是全量的 |
| 块偏移 | 物理页偏移，利用了交换块大小一致 |

</div>

</div>

<div>

![vm_translation](/07-Virtual-Memory/vm_translation.png){.mx-auto}

</div>
</div>

<div class="text-sm">

- VA = **VPN**（Virtual Page Number，虚拟页号）: **VPO**（Virtual Page Offset，虚拟页偏移），`:` 代表拼接
- VPN 直接作为索引去查找，替代了标记位的对比判断，经页表查询后得到物理页号 PPN <br>（PPN $\times$ 页大小就是物理页的起始地址）
- VPO 等价于块偏移，用于索引页内地址
- PA = PPN : PPO

</div>


<!-- 

要点，对理解多级页表很重要

 -->

---

# 虚拟地址翻译

Virtual Address Translation

<div grid="~ cols-2 gap-8">
<div>


### 命中

1. 处理器生成一个虚拟地址，并把它传送给 MMU
2. MMU 生成 PTE 地址，并从高速缓存 / 主存请求得到它
3. 高速缓存 / 主存向 MMU 返回 PTE
4. MMU 构造物理地址，并把它传送给高速缓存 / 主存
5. 高速缓存 / 主存返回所请求的数据字给处理器

**此时还没有使用 TLB，因此地址翻译需要先访问页表，再访问目标数据。**{.text-sky-5}

</div>

<div>

![vm_translation_detail_hit](/07-Virtual-Memory/vm_translation_detail_hit.png){.mx-auto}

</div>
</div>

---

# 虚拟地址翻译

Virtual Address Translation

<div grid="~ cols-2 gap-8">

<div>

### 缺页

1. 处理器生成一个虚拟地址，并把它传送给 MMU
2. MMU 生成 PTE 地址，并从高速缓存 / 主存请求得到它
3. 高速缓存 / 主存向 MMU 返回 PTE
4. MMU 触发异常，传递 CPU 中的控制到操作系统内核中的缺页异常处理程序
5. 缺页异常处理程序确定并处理牺牲块
6. 缺页处理程序调入新的页面，并更新内存中的 PTE

**能够读到页表项不代表目标页面在物理内存中；是否在内存中由 PTE 的有效位判断。**{.text-sky-5}

</div>

<div>

![vm_translation_detail_miss](/07-Virtual-Memory/vm_translation_detail_miss.png){.mx-auto}

</div>
</div>

---

# 万物皆可缓存

Everything is Cacheable

- 页表常驻在物理内存中，还很大（总量：$N_{pages} \times {bit}_{PTE}$）
- CPU 到 内存 还是存在较大的延迟（回忆：在此之前我们会试图使用 L1 ~ L3 缓存来缓解）
- 页表本身也是数据，页表条目可以缓存，就像其他的数据字一样，也可以通过 L1 ~ L3 缓存来提高访问速度

![page_table_cache](/07-Virtual-Memory/page_table_cache.png){.mx-auto.h-70}

---

# 传统缓存是有极限的！

~~wobudangrenle!~~

- 每条指令都要访存，每次访存都要获取一个 PTE
- 即使 PTE 就在 L1 缓存中，每次访问也还是需要 1~2 个时钟周期，积沙成塔，性能损失很大，但这已经是把 PTE 当做传统数据字的极限了
- 继续优化，**添加新硬件**，再叠一层缓存来加速 PTE 的获取！


---

# 翻译后备缓冲器 TLB

Translation Lookaside Buffer, TLB

<div grid="~ cols-2 gap-8">
<div text-sm>

#### L1 ~ L3 缓存{.mb-4}

- 把页表当做普通数据字来看待
- 它们的索引，操作的是这个数据字所在的内存物理地址
- 利用的是内存物理地址的局部性
- Cache 缓存物理地址，对应以物理地址开头的物理块，目的是加快数据字的访问

#### TLB 缓存{.my-4}

- 它的索引，操作的是虚拟地址 VP 中的 VPN
- 利用的是虚拟地址的局部性
- TLB 缓存虚拟地址到物理地址的映射，对应 PTE，目的是加速 VP 到 PP 的翻译

TLB 通常是 **高度相联的**，这带来了更高的灵活性。

</div>

<div>


![tlb](/07-Virtual-Memory/tlb.png){.mx-auto}
![vp_tlb](/07-Virtual-Memory/vp_tlb.png){.mx-auto}

</div>
</div>

---

# 翻译后备缓冲器 TLB

Translation Lookaside Buffer, TLB

<div grid="~ cols-2 gap-8">
<div>

TLB 将 VPN 映射到 PPN，为了利用 VPN 的局部性，它将 VPN 分为了两部分：

- TLBT（TLB Tag）：用于比较缓存中是否为想要的
- TLBI（TLB Index）：用于索引缓存

TLB 的索引过程：

1. 处理器生成一个虚拟地址，并把它传送给 MMU
2. MMU 将虚拟地址分解为 VPN 和 VPO
3. 使用 VPN 的低阶位（TLBI）作为索引，访问 TLB
4. 如果 TLB 命中（TLBT 匹配），则 TLB 条目中的物理地址（PPN）和 VPO 拼接成物理地址，否则执行常规的页表查询，访问 L1 缓存

</div>

<div>


![vp_tlb](/07-Virtual-Memory/vp_tlb.png){.mx-auto}
![cache_address](/07-Virtual-Memory/cache_address.png){.mx-auto}


</div>
</div>

---

# 多级页表

Multi-level Page Table

页表常驻在物理内存中，还很大（总量：$N_{pages} \times {bit}_{PTE}$）

TLB 利用了地址翻译的局部性：连续访问同一虚拟页时，VPN 不变而 VPO 变化；跨页连续访问时，VPN 通常相邻。

另一方面，虚拟地址空间通常很稀疏，能不能避免为未使用的区域保存大量页表项呢？

---
clicks: 1
---

# 多级页表

Multi-level Page Table

<div grid="~ cols-2 gap-8">
<div text-sm>

多级页表：将 VPN 的前缀再拆分成数段 $\text{VPN}_i, i \in [1, k]$，假设每段有 $n$ 位：

- 一级页表：$\text{VPN}_1$，对它而言，$\text{VPN}_{2\sim k}:\text{VPO}$ 是它的 “VPO”，它的每一项，存储的是一个 **2 级页表的基址**{.text-sky-5}，可以认为它的每一项缓存了 $\dfrac{1}{2^n}$ 的虚拟内存 **（加起来寻址了全部）**{.text-sky-5}
- 二级页表：$\text{VPN}_2$，对它而言，$\text{VPN}_{3\sim k}:\text{VPO}$ 是它的 “VPO”，它的每一项，存储的是一个 **3 级页表的基址**{.text-sky-5}，可以认为它的每一项缓存了 $\dfrac{1}{2^{2n}}$ 的虚拟内存
- ...
- 第 k 级页表：$\text{VPN}_k$，对它而言，$\text{VPO}$ 就是它的 “VPO”，**也只有它的每一项，存储了实际的 PPN**{.text-sky-5}，可以认为它的每一项，缓存了 $\dfrac{1}{2^{kn}}$ 的虚拟内存，这恰好等于 $2^m$，其中 $m$ 是 PPO 的位数

</div>

<div relative>
<div :class="$clicks==0 ? 'opacity-100' : 'opacity-0'" transition duration-400 absolute>

![multi_level_page_table](/07-Virtual-Memory/multi_level_page_table.png){.mx-auto}


</div>
<div :class="$clicks==1 ? 'opacity-100' : 'opacity-0'" transition duration-400 absolute>

![multi_level_page_table_2](/07-Virtual-Memory/multi_level_page_table_2.png){.mx-auto}

</div>

<div mt-80>

此时：**只有 1 级页表常驻在物理内存中**{.text-sky-5}，2 级页表和 3 级页表，可以不在物理内存中。

</div>

</div>
</div>

<!-- 

一般 `bitof(VPN1) = bitof(VPN2) = ... = bitof(VPNk)`

 -->

---

# 一些延伸概念

Some Boring Things

1. **PTE（Page Table Entry）**：
   - PTE 是页表中的一个条目，每个条目包含一个虚拟页到物理页的映射
   - PTE 包含物理页框地址以及一些控制位（如有效位、读/写权限位、访问位等）
   - 当 CPU 需要访问某个虚拟地址时，会通过页表找到对应的 PTE，从而得到物理地址

2. **PDE（Page Directory Entry）**：类似 PTE，但是层级在 PTE 之上
   - PDE 是页目录中的一个条目，每个条目指向一个页表
   - 页目录用于组织和管理多个页表
   - PDE 也包含一些控制信息，如有效位、访问权限等

---

<div grid="~ cols-2 gap-8">
<div>

# 一些延伸概念

Some Boring Things

3. **大页模式（Huge Pages or Large Pages）**{.text-sky-5}：

    <p class="text-sm text-gray-5 mt-0">往年题最喜欢的一集</p>

    <v-clicks text-sm>

    - 大页模式是一种内存分页机制，其中每个页的大小比普通页更大
    - 考虑右图，现在的寻址方式是，先用 VPN1 找到一级页表中的 PDE，再解码得到二级页表的基址，再用 VPN2 找到二级页表中的 PDE...
    - 如果我们能保证连续的 VPN2 指向的三级页表基址是连续的，那么我们就可以减少页表的层级，用一个一级页表的 PDE 来表示一整个大页，这个大页融合了二级页表和三级页表{.text-sky-5}
    - 联想比较：`int a[b][c]` 和 `int a[b*t + c]`，利用二进制的特性
    - 大页模式可以提高 TLB 的命中率，减少页表的查找次数

    </v-clicks>

</div>

<div>

![multi_level_page_table](/07-Virtual-Memory/multi_level_page_table.png){.mx-auto.h-50}


![multi_level_page_table_2](/07-Virtual-Memory/multi_level_page_table_2.png){.mx-auto.h-50}

</div>
</div>

---

# 要点总结

Recap

基础概念：

- 虚拟内存三个便利：作为缓存工具、作为内存管理（简化链接，简化加载，简化共享，简化内存分配）、作为内存保护
- MMU 完成 地址翻译 + 权限保护
- 页表数据结构：用来管理 page 的状态、信息（利用对齐特性，低位放权限位 / 大页等信息）
- TLB 缓存虚拟地址，对应 PTE，目的是加速 VP 到 PP 的翻译
- Cache 缓存**物理地址**，对应以物理地址开头的物理块，目的是加快数据字的访问
  - 思考：为什么 Cache 缓存的不是*虚拟地址*

TLB 的刷新：**每个进程都有自己的虚拟地址空间，进程间切换需要 TLB 刷新，切换到对应 VP 的解析**{.text-sky-5}

- 在切换上下文后 TLB 的内容完全不对怎么办？
  - 选项 1： 清空全部的 TLB
  - 选项 2： 将进程 ID 与每个 TLB 相关联

---

# 要点总结

Recap

地址翻译由硬件和软件协同完成：
- 硬件负责：地址翻译 + 权限保护
- 软件负责：创建页表，维护页表

多级页表：

- 多级页表前 $k-1$ 级的地址字段是 **下一级页表**{.text-sky-5} 的物理页基址，第 $k$ 级的地址字段是虚拟页对应的 **物理页**{.text-sky-5} 的基址
- 当多级页表具有较好连续性时，可以使用大页模式

---

# 要点总结

Recap

![address_translation_all](/07-Virtual-Memory/address_translation_all.png){.mx-auto}

---

# 酷睿 i7 的地址翻译要点

Key Points of Intel Core i7 Address Translation

页表 4KB 对齐，使得我们可以在低 12 位中设置权限位、大页位等字段，其中重要字段包括：

- **有效位**（P，Present），表示该页是否存在于物理内存中
- **大页位**（PS，Page Size），中间层页表项可以直接映射大页；第三级可映射 2MB 大页，第二级可映射 1GB 大页
- **引用位**（A，Accessed），表示该页是否被访问过，**由 MMU 在访问时设置，由软件清除，为了实现替换策略**{.text-sky-5}
- **脏位**（D，Dirty），表示该页是否被修改过，**由 MMU 在写入时设置，由软件清除，为了确定是否要写回**{.text-sky-5}

---
clicks: 1
---

# 酷睿 i7 的地址翻译要点

Key Points of Intel Core i7 Address Translation

<div relative>
<div :class="$clicks==0 ? 'opacity-100' : 'opacity-0'" transition duration-400 absolute w-full>

![i7_p1_to_p3](/07-Virtual-Memory/i7_p1_to_p3.png){.mx-auto.h-100}

</div>
<div :class="$clicks==1 ? 'opacity-100' : 'opacity-0'" transition duration-400 absolute w-full>

![i7_p4](/07-Virtual-Memory/i7_p4.png){.mx-auto.h-100}

</div>
</div>

---

# 酷睿 i7 的地址翻译要点

Key Points of Intel Core i7 Address Translation

**高速缓存 CI + CO = 12位 = VPO**

这样的话：

1. 翻译地址：只使用 VPN
2. 确立缓存：先使用 VPO（PPO）提取出 CI 和 CO，再使用 PPN 作为 Tag 去对比

2 的前半段和 1 可以 **并行**，加快访存过程(VIPT)。

<!-- 

由于 VPO = PPO，而在地址翻译的过程中只使用了 VPN，因此在一开始输入虚拟地址后，可以分别分割出 VPN 和 VPO，发送给 TLB 和 cache/memory。由于 PPO 确定了对应的高速缓存组和块偏移量，cache 就能够完成组索引找到对应的组，等到 MMU 找到了 PPN后，只需要和这一组中的每一行标志位进行比较，极大加快访存过程。

 -->

---

<div grid="~ cols-2 gap-8" h-full>
<div>

# Linux 虚拟内存系统

Linux Virtual Memory System

Linux 为每个进程维护了一个单独的虚拟地址空间。

- 进程虚拟内存：实际只可以使用 $0 \sim 2^{48}-1$ 这一段空间
- 内核虚拟内存：
  - 内核代码和数据，对每个进程一样
  - 完整物理内存的连续映射，对每个进程一样
  - 与进程相关的数据结构，如页表、内核栈等，对每个进程不一样

</div>

<div flex h-full w-full justify-center items-center >

![linux_vm_process](/07-Virtual-Memory/linux_vm_process.png){.mx-auto.h-100}

</div>
</div>

---

# 内核虚拟内存

Kernel Virtual Memory

<div grid="~ cols-3 gap-2">
<div text-sm>

`task_struct`：是 Linux 内核中用于描述一个进程的主要数据结构。

<span class="text-xs text-gray-5">

包含或者指向内核运行该进程所需要的所有信息（例如，PID、指向用户栈的指针、可执行目标文件的名字，以及程序计数器）

</span>

`mm_struct`：描述了虚拟内存的当前状态。

- `pgd`：page global directory，指向第一级页表（页全局目录）的基址；该页表的物理基址会装入 CR3 寄存器
- `mmap`：memory map，指向一个 `vm_area_struct` 链表，每个 `vm_area_struct` 描述了当前虚拟地址空间中的一个区域

</div>

<div col-span-2>

![linux_vm_organization](/07-Virtual-Memory/linux_vm_organization.png){.mx-auto.h-90}

</div>
</div>

---

# 内核虚拟内存

Kernel Virtual Memory

<div grid="~ cols-3 gap-2">
<div text-sm>

`vm_area_struct` 描述了虚拟地址空间中的一个区域。

<span class="text-xs text-gray-5">

区域：通常指虚拟地址空间中的一段连续的内存范围。

</span>

- `vm_start`：指向这个区域的起始地址
- `vm_end`：指向这个区域的结束地址
- `vm_prot`：描述这个区域内含有的所有页的读写许可权限
- `vm_flags`：描述这个区域的属性（例如是否共享等）
- `vm_next`：指向链表中的下一个区域结构

</div>

<div col-span-2>

![linux_vm_organization](/07-Virtual-Memory/linux_vm_organization.png){.mx-auto.h-90}

</div>
</div>

---

# 缺页异常处理程序

Page Fault Exception Handler

1. 检查虚拟地址 VA 是否合法：看它是否在某个段中。遍历比较 `vm_area_struct` 链表的子节点中从 `vm_start` 到 `vm_end` 的值，看 VA 是否在某个 `vm_start` 和 `vm_end` 之间。
    - 不合法：触发 **段错误**{.text-red-5}（页不存在于段中，就说明他不是合法的虚拟地址，不能被索引），终止进程。
2. 检查对虚拟地址 VA 的访问是否合法：确定所在段后，根据 `vm_prot` 字段检查访问权限，判断是否和操作类型匹配。
    - 不合法：触发 **段错误**{.text-red-5}，终止进程
3. 如果上述检查均通过，则确定了这个缺页是由于对合法的虚拟地址进行合法的操作造成的
    <br> → 执行正常的缺页处理
    1. 处理程序分配一个空闲物理页；必要时选择牺牲页，并在牺牲页被修改后将其写回；
    2. 从后备存储载入页面内容（或进行零初始化），再修改对应的页表；
    3. 从处理程序返回

<!--
当 MMU 翻译虚拟地址 A 时遇到 page fault，page fault 处理程序怎么处理
-->

---

# 缺页异常处理程序

Page Fault Exception Handler

![page_fault](/07-Virtual-Memory/page_fault.png){.mx-auto.h-90}

---

# Mmap

`mmap` Function

```c
void *mmap(void *start, size_t length, int prot, int flags, int fd, off_t offset);
```

<div grid="~ cols-2 gap-8">
<div text-sm>

功能：使用文件描述符 `fd` 指定一个磁盘文件，该函数会将该磁盘文件中偏移 `offset` 处开始的 `length` 个字节的对象映射到虚拟内存中的 `start` 处（推荐，但不是必须）。

- `prot`：指定映射区域的访问权限，对应区域结构中的 `vm_prot`
  - `PROT_EXEC`：可执行
  - `PROT_READ`：可读
  - `PROT_WRITE`：可写
  - `PROT_NONE`：不可访问
- `flags`：指定映射区域的各种属性，对应区域结构中的 `vm_flags`

返回：若成功时则为指向映射区域的指针，若出错则为 `MAP_FAILED(-1)`

</div>

<div>

![mmap](/07-Virtual-Memory/mmap.png){.mx-auto}

</div>
</div>

---

# 内存映射

Memory Mapping

**内存映射**：是把一个虚拟内存区域和 **磁盘上的一个对象**{.text-sky-5}（例如文件）关联起来，以 **初始化这个虚拟内存区域**{.text-sky-5} 的过程。

<div grid="~ cols-2 gap-8">
<div>

###### 内存映射

<v-clicks at="1">

**延迟加载**：在程序访问某个内存页时，才会从磁盘读取相应的数据到物理内存中。未访问的页不会占用物理内存。

**内存共享**：多个进程的虚拟内存区域可以映射到相同的物理页，从而节省物理内存。

**文件与内存同步**：共享映射中的修改可以写回文件；私有映射中的修改不会写回原文件。

**按需调页**：只在访问页面时读入相应内容，并省去显式的 `read` / `write` 操作。

</v-clicks>

</div>

<div>

###### 加载

<v-clicks at="1">

**立即加载**：加载的定义就是将磁盘上的数据复制到物理内存中。

**私有内存**：每个进程都有自己独立的内存空间，即使访问相同的文件，内存也不会共享。

**文件与内存不同步**：内容加载到内存后，所有修改都是在内存中进行的，除非需要显式地写入文件，才能将修改同步到磁盘上。

**恒定 I/O**：每次访问文件都需要磁盘 I/O 操作，速度相对较慢。

</v-clicks>

</div>
</div>

---

# 内存映射

Memory Mapping

虚拟内存区域可以映射到两种类型的对象中的一种：

<div grid="~ cols-2 gap-8">
<div>

#### 普通文件{.mb-4}

- 一个区域可以映射到一个普通磁盘文件的连续部分
- 比如一个可执行文件，分成页大小的数据块
- 如果区域比文件区要大，那么就用零来填充这个区域的余下部分

</div>

<div>

#### 匿名文件{.mb-4}

- 由内核创建，全是二进制 `0` 构成
- 匿名文件并不真实存在，只是一个 trick，允许我们创建一个全是 `0` 的页
- **创建时，磁盘和内存之间没有任何实际的数据传送**{.text-sky-5}
- 换出时肯定有磁盘和内存之间的数据传送

</div>
</div>

---

# 交换空间

Swap space

交换空间：是 **磁盘**{.text-sky-5} 上的一个区域，用于存储那些被换出的页。

交换区可以被看作是物理内存的扩展，它提供了一个“缓存”以便在物理内存不足时存储更多的页。

**虚拟内存系统允许进程使用比实际物理内存更多的内存。**{.text-sky-5}

<v-clicks>

1. 对于一个正在运行的进程，他修改过后的页被存放在物理内存中，但是物理内存总有放满的一天。
2. 匿名页或私有映射中被修改的页不能写回原文件；被换出时，需要保存到交换空间。
3. 共享文件映射中的脏页则可以写回它所映射的文件。

</v-clicks>

<div v-click>

交换区不一定是连续的，保存了进程被修改后的数据。可以把交换空间理解成 RAM 在磁盘上的坚实后盾。

书上提到交换区大小限制了当前运行的进程能够分配的虚拟页总数，事实上应该说 **物理内存 + 交换区**{.text-sky-5} 的大小限制了当前运行的进程能够分配的虚拟页总数。

</div>

---

# 共享对象

Shared Objects

虚拟内存系统承诺要给每个进程一个抽象：他们有自己的私有虚拟内存地址，不会被其他进程所修改。

但是有时候需要共享一些段，譬如说共享库（shared library）或者匿名页。

虚拟内存区域中通过 `vm_flags` 确定该虚拟内存区域中的虚拟页是否在进程之间共享。

1. 共享区域：各个进程在该区域中的操作是 **互相可见** 的，**且变化也会反映在磁盘上**
2. 私有区域：各个进程在该区域中的操作是 **互相不可见** 的，**也不会反映到磁盘上**


---

# 共享对象

Shared Objects

<div grid="~ cols-3 gap-6">
<div text-sm>

1. 在左边的进程中，磁盘上的一个对象通过内存映射与该进程的一个共享段关联起来，使得进程共享段的 PTE 指向磁盘上的文件，当引用该对象时，就会将对应的虚拟页加载到物理页中。
2. 右边的进程也想要把该对象与自己的一个共享段关联起来。当进程 2 对对象引用时，内核会发现左边的进程已经将对象的物理页加载进内存，因此只需要将进程 2 的 PTE 指向相同的物理页即可。

</div>

<div col-span-2>


![shared_object](/07-Virtual-Memory/shared_object.png){.mx-auto}


</div>
</div>

---

# 私有对象的写时复制

Copy On Write, COW

<div grid="~ cols-3 gap-6">
<div text-sm>

对于私有对象，使用一种叫做写时复制的巧妙技术。

1. 前面与共享对象一样，未发生修改时，物理内存只保存同一个对象副本。同时每个进程的 PTE 都是 **只读** 的
2. 当右边进程想修改时会触发 **保护故障（protect fault）**{.text-red-5}
3. 处理程序就会在物理内存中创建一个该物理页的副本
4. 然后让右边进程对该对象的 PTE 指向新的副本，并设置该虚拟页具有写权限，然后处理程序返回，从写指令重新运行。

注意这时左边进程的 PTE 还是指向最初的地方。

</div>

<div col-span-2>


![cow](/07-Virtual-Memory/cow.png){.mx-auto}


</div>
</div>

---

# Fork 和 Execve

`fork` & `execve`

<div grid="~ cols-2 gap-8" text-sm>
<div>

#### `fork`

```c
pid_t fork(void);
```

1. 创建一个具有相似但独立虚拟地址空间的子进程，并分配一个唯一的 PID
2. 内核会复制父进程的 `mm_struct`、`vm_area_struct` 与页表
3. 父子进程中可写的私有页被设置为 **只读并标记为写时复制**{.text-sky-5}；共享映射仍保持共享
4. 当父子进程都没有对页进行修改时，父子进程是共享相同的物理内存的
5. 当其中一个进程对页进行修改时，就会对该页进行写时复制，并为该页赋予写权限，并更新进程对应的页表

</div>

<div>

#### `execve`

```c
int execve(const char *filename, const char *argv[], const char *envp[]);
```

1. **删除已存在的用户区域**：当前运行的程序就会变为 `filename` 了，需要删除原先的 `vm_area_struct` 和页表
2. **映射私有区域**：为新的程序创建新的区域结构，建立内存映射，`bss`、`stack`、`heap` 都会映射到匿名文件
3. **映射共享区域**：如共享库动态链接
4. **设置程序计数器**：最后设置程序计数器指向代码段的入口点

类似于一个全新的加载程序的过程

</div>
</div>

---

# 加载器如何映射用户地址空间区域

How Loader Maps User Address Space Regions

![loader](/07-Virtual-Memory/loader.png){.mx-auto.h-100}



---

# 动态内存分配


<div grid="~ cols-2 gap-8">
<div>

Dynamic Memory Allocation

C 程序中需要额外的虚拟内存的时候，一般使用动态内存分配器（dynamic memory allocator）

分配器维护着**运行时堆**，堆顶指针 `brk`，将堆视作一组不同大小的**块**的集合。块要么**已分配**，要么**空闲**。

分配器的两种风格：

- **显式分配器**（explicit allocator）：要求应用显式释放已分配的块（本节讨论）：C 中的 `malloc` 和 `free`，C++ 中的 `new` 和 `delete`
- **隐式分配器**（implicit allocator）：分配器检测不再被使用的已分配块并自动释放之。又被称作垃圾收集器（garbage collector）。Lisp、ML、Java、Python 等语言。

</div>

<div>

![mmap](/07-Virtual-Memory/heap.png){.mx-auto.h-105.object-contain.bg-white}

</div>
</div>

---

# Malloc

`malloc` function

C 语言通过 `malloc` 显式分配块。

`void *malloc(size_t size)` 返回指向大小至少为 `size` 字节的内存块。可能会做对齐（32 位对齐 8，64 位对齐 16）

`calloc` 将分配的内存初始化为 0。

`realloc` 改变一个以前已分配块的大小。

`malloc` 可以通过 `mmap` 和 `munmap` 获得或归还虚拟内存，也可以用 `sbrk` 扩展堆。

`free` 用于释放 `malloc`/`calloc`/`realloc` 分配的内存。

---

# 动态内存分配的目标

Target

- 最大化吞吐率
  - 即单位时间内完成的请求数
  - 合理性能：一个分配请求的最坏时间与空闲块数量呈线性关系，且可以 $O(1)$ 完成释放请求
- 最大化内存利用率
  - 即高效使用堆空间
  - 最大化峰值利用率
  - 碎片
    - 内部碎片：已分配块大于有效载荷
    - 外部碎片：空闲内存之和可满足请求，但没有单独块可满足请求（取决于将来请求的模式）

---

# 实现

Implementation

- 空闲块组织
  - 隐式空闲链表
  - 显式空闲链表
  - 分离空闲链表（维护多个链表，每个链表中块大小相近或相等）
  - *红黑树*
- 放置
  - first fit
  - next fit
  - best fit
- 分割
- 合并

---

# 隐式空闲链表

Implicit free lists

<div grid="~ cols-2 gap-8">
<div>

- 块包含头部、有效载荷和可选的填充
- 头部编码块大小以及是否已分配
- 隐式：通过块大小连接块
- 缺点：搜索块是线性时间复杂度

<div v-click>

放置策略：放到哪块空闲块里？

</div>



<div v-click>

合并空闲块：如果直接释放，可能出现假碎片（相邻的空闲块）

如何合并前面的空闲块？

</div>

<div v-click>

脚标记，在块的末尾添加一个头部的副本，相当于在块尾也标记块大小。*内部碎片*

</div>

<div v-click>
去脚优化：只有空闲块需要脚部（想想为什么）
</div>

</div>

<div>

![mmap](/07-Virtual-Memory/implicit_block.png){.mx-auto.bg-white}

</div>
</div>

<!--
first fit：从头开始找到第一个适配的

next fit：从上一次结束查询的地方开始

best fit：找到最合适的
-->

---

# 显式空闲链表

Explicit free list

<div grid="~ cols-[1fr_1fr] gap-8">

<div>

- 显式维护空闲块的前驱和后继
- 缺点：增大内部碎片
- 维护策略：
  - 后进先出（LIFO）：新释放的块放置在链表开始处，其与 first fit 策略适配，$O(1)$ 释放、合并。
  - 按地址顺序：链表中每个块的地址小于后继地址，$O(n)$ 找前驱，但是 util 更高（first fit 接近 best fit）
  
</div>

<div>

![](/07-Virtual-Memory/explicit_block.png)

</div>

</div>

---

# 分离空闲链表

Segregated free list

- 维护多个空闲链表，每个链表中的块大小大致相同，比如说按照 2 的幂次
- 简单分离存储：
  - 每个大小类的空闲链表包含大小相同的块，每个块的大小为大小类中最大元素大小
  - 不会合并、分割空闲块，造成内部碎片和外部碎片
- 分离适配：
  - 每个大小类维护一个显式/隐式链表
  - GNU `malloc` 包就是这样实现的
  - 伙伴系统：分离适配的一种特例（P605）
- Malloc Lab

---

# 垃圾回收：自动回收不可达对象

Garbage collection

<div grid="~ cols-2 gap-10" class="text-[20px] leading-relaxed">
<div>

### 什么是垃圾？

- 从程序当前持有的引用出发，已经**无法访问到的堆对象**。
- 对象即使还占着内存，只要不可达，它的空间就可以回收。
- 垃圾回收器自动完成这项工作，减少程序员逐一释放对象的负担。

可达的对象也可能不再被使用；通常的回收器按**可达性**判断，保留这些对象。

</div>
<div>

### 回收器需要权衡什么？

- **运行时间**：维护引用、扫描和移动对象都有开销。
- **空间**：元数据、碎片和备用空间都会占内存。
- **停顿**：回收期间可能需要暂停程序。
- **局部性**：对象的排列会影响后续访问效率。

</div>
</div>

<!--
来源：lect14-misc-slideshow.pdf，PDF 第 126–144 页。
原文件：D:/Studying Materials/homework/编原/lect14-misc-slideshow.pdf
本节采用能够识别对象引用的运行时模型。安全要求是不能回收仍然可达的对象；原文中的类型信息要求在下一页具体说明。
-->

---

# 根集与可达性

把对象看成结点，把对象之间的引用看成有向边

<div grid="~ cols-2 gap-10">
<div class="text-[19px] leading-relaxed">

- **根集（Roots）**：程序当前可以直接取得的引用，例如活动栈帧、寄存器和全局变量中的对象引用。
- 根引用指向的对象可达；可达对象引用的对象也可达。
- 从根集出发，沿引用遍历，就能找到全部可达对象。

运行时需要知道哪些值是引用，才能正确扫描这些路径。

分配对象、引用赋值、参数和返回值传递、函数返回，都可能改变引用图或根集。

</div>
<div>

<img src="/07-Virtual-Memory/gc-reachability.svg" alt="根引用到达 A 和 B，C 与 D 构成没有根引用的循环" class="w-full bg-white mt-3" />

<div class="text-[18px] leading-relaxed mt-4">

**A、B 可达。** C、D 虽然互相引用，但从根集到不了它们，仍然是垃圾。

</div>
</div>
</div>

<!--
来源：lect14-misc-slideshow.pdf，PDF 第 145–157、181 页。
原文件：D:/Studying Materials/homework/编原/lect14-misc-slideshow.pdf
图为按原文概念重绘的对象图。根指的是仍然活跃的引用，不把栈中的任意整数都当作精确引用。
-->

---
clicks: 3
---

# 垃圾如何产生：执行 q = p

沿用原文的 p、q 示例；每次点击执行下一条语句

<GCReferenceDemo :step="$clicks" mode="assignment" @click.stop="$nav.next()" />

<!--
来源：lect14-misc-slideshow.pdf，PDF 第 132–135 页。
原文件：D:/Studying Materials/homework/编原/lect14-misc-slideshow.pdf
使用类 Java 伪代码，Node 的字段不影响本例。q=p 覆盖原引用，B 不可达但不必立刻释放；不可达与“已被回收”分开表示。
-->

---
clicks: 5
---

# 引用计数：强引用归零时回收

Reference counting：新增强引用就加一，移除强引用就减一

<GCReferenceDemo :step="$clicks" mode="counting" @click.stop="$nav.next()" />

<!--
来源：lect14-misc-slideshow.pdf，PDF 第 164–180、189 页。
原文件：D:/Studying Materials/homework/编原/lect14-misc-slideshow.pdf
本例将新对象分配和赋给一个根引用作为一步，因此新对象的计数为 1。真实实现需保证赋值和自赋值的更新顺序安全。释放对象还要递减成员引用对应的计数，可能触发连锁释放；引用计数不保证单次释放永远没有长延迟。
-->

---

# 循环垃圾与弱引用

引用计数只知道有多少强引用，不知道这些引用能否从根集到达

<div grid="~ cols-2 gap-10">
<div>

### 没有根引用，计数却都为 1

<img src="/07-Virtual-Memory/gc-cycle.svg" alt="A、B、C 形成没有外部引用的循环，但每个对象的强引用计数都是 1" class="w-full h-65 object-contain bg-white" />

<div class="text-[18px] leading-normal mt-3">普通引用计数无法回收这组对象，形成内存泄漏。</div>

</div>
<div class="text-[19px] leading-relaxed">

### 用弱引用表达不负责延长生命的边

```text
parent ──强引用──> child
parent <──弱引用── child
```

- 弱引用不增加强引用计数，可以打破设计中已知的强引用环。
- 对象可能已经释放，使用弱引用前要检查能否取得有效对象。
- 任意的循环垃圾，还可以交给基于跟踪的回收器处理。

</div>
</div>

<!--
来源：lect14-misc-slideshow.pdf，PDF 第 181–189 页。
原文件：D:/Studying Materials/homework/编原/lect14-misc-slideshow.pdf
循环图按原文重绘。弱引用需要由程序员或运行时明确使用，不能宣称所有循环都自动被弱引用解决。shared_ptr、Rc 等引用计数机制也面临强引用循环的问题。
-->

---

# 标记—清扫：从根集出发找对象

Mark-and-sweep

<div grid="~ cols-2 gap-10">
<div class="text-[20px] leading-relaxed">

### 1. 标记（Mark）

从根集出发遍历引用图，给所有可达对象打上标记。访问过的对象不再重复访问。

### 2. 清扫（Sweep）

扫描堆中的块，释放**未标记的已分配对象**。

清除存活对象的标记，供下一次回收使用。

从根集到不了的循环也不会被标记，因此可以回收。

</div>
<div>

### 标记阶段（伪代码）

```text
mark(object):
    if object == null or object.marked:
        return
    object.marked = true
    for child in object.references:
        mark(child)

for root in roots:
    mark(root)
```

<div class="text-[18px] leading-normal mt-4">最简单的实现会在回收期间暂停应用程序。</div>

</div>
</div>

<!--
来源：lect14-misc-slideshow.pdf，PDF 第 190–198 页。
原文件：D:/Studying Materials/homework/编原/lect14-misc-slideshow.pdf
原文介绍基本的全面停顿算法。本页只将其作为最简单实现，不把全面停顿说成所有追踪式 GC 的必然要求。伪代码中的 root 是根引用所指对象。
-->

---

# 标记—清扫实例：局部引用离开根集

沿用原文对象图：X 是全局引用，Y 是函数中的局部引用

<div grid="~ cols-[0.9fr_1.1fr] gap-10">
<div>

<img src="/07-Virtual-Memory/gc-mark-sweep.png" alt="原文对象图中，函数返回后只有 X 属于根集，可达对象为 A、D、E、F、G、H、I" class="w-full h-84 object-contain bg-white" />

</div>
<div class="text-[20px] leading-relaxed">

```text
全局引用 X 指向 A
局部引用 Y 指向 B
函数返回：Y 从根集中移除
```

- 从剩余的根 **X** 出发进行标记。
- **A、D、E、F、G、H、I 可达**，保留。
- **B、C 不可达**，清扫时回收。

图中保留了已退出的 Y 供对照；它现在不再是根引用。

B、C 指向存活对象，也不会反过来让 B、C 可达。

</div>
</div>

<!--
来源：lect14-misc-slideshow.pdf，PDF 第 199–205 页。
原文件：D:/Studying Materials/homework/编原/lect14-misc-slideshow.pdf
左图从 PDF 第 205 页提取。保留原图的历史路径，并明确 Y 已退出根集，不能把画出的旧 Y 继续当作活跃的根。
-->

---

# 标记—清扫的开销与改进

回收对象的同时，也要考虑停顿和堆空间的组织

<div grid="~ cols-2 gap-10" class="text-[20px] leading-relaxed">
<div>

### 减少清扫的扫描范围

- 基本算法需要扫描整个堆，区分空闲块、存活对象和垃圾。
- 可以额外维护**已分配对象列表**，清扫时只遍历这份列表。
- 不可达对象就是“已分配对象”减去“可达对象”。
- 代价是分配、释放时都要维护列表。

</div>
<div>

### 仍然要解决的问题

- **循环**：可以正确回收不可达循环。
- **元数据**：需要标记位，以及遍历所需的工作空间。
- **停顿**：基本版本暂停应用；增量或部分回收可改善。
- **碎片**：存活对象不移动，空闲空间可能分散在堆中。

</div>
</div>

<!--
来源：lect14-misc-slideshow.pdf，PDF 第 206–211、221 页。
原文件：D:/Studying Materials/homework/编原/lect14-misc-slideshow.pdf
清扫优化沿用原文的已分配对象列表。不把元数据开销绝对说成只有一位；图遍历也可能需要工作栈。
-->

---

# 标记并压缩：把存活对象移到一起

Mark-and-compact

<div class="text-[19px] leading-normal">

1. **标记**存活对象。
2. **计算新地址**，安排对象紧凑地放在堆的一端。
3. **移动对象并更新引用**，另一端形成连续空闲空间。

</div>

<img src="/07-Virtual-Memory/gc-mark-compact.png" alt="原文示意图：将分散的存活对象移动到堆的一端，更新对象引用，并形成一块连续空闲区" class="w-full h-62 object-contain bg-white my-3" />

必须更新指向移动对象的根引用和对象内部引用；对象地址不能继续使用旧值。{.text-sm.text-sky-5}

<!--
来源：lect14-misc-slideshow.pdf，PDF 第 212–220 页。
原文件：D:/Studying Materials/homework/编原/lect14-misc-slideshow.pdf
图从 PDF 第 220 页提取。新地址与指针更新是运行时对象的移动，不是前面链接章节的符号重定位。压缩解决外部碎片，但增加扫描、移动和引用修正的开销。
-->

---

# 拷贝回收：只把存活对象搬到另一半

Copying collector

<div class="text-[19px] leading-normal">

1. 平时在 **From 半空间**分配对象。
2. 回收时从根集出发，把可达对象紧凑复制到 **To 半空间**，并修正引用。
3. 回收原 From 空间，再交换 From / To 的角色，继续分配。

</div>

<img src="/07-Virtual-Memory/gc-copying.png" alt="原文拷贝回收图：From 中只有存活对象被复制到 To，其余空间整体回收" class="w-full h-60 object-contain bg-white my-3" />

复制工作主要随存活对象及其引用数量增长；代价是需要保留备用半空间。{.text-sm.text-sky-5}

<!--
来源：lect14-misc-slideshow.pdf，PDF 第 222–233 页。
原文件：D:/Studying Materials/homework/编原/lect14-misc-slideshow.pdf
图取自 PDF 第 233 页的前两组状态，角色交换由步骤 3 说明。实现还需转发信息，避免同一对象复制多次并正确处理共享和循环引用。基本等大半空间方案同一时刻通常只用一半空间分配。
-->

---

# 分代回收：更频繁地回收年轻对象

Generational garbage collection

<div grid="~ cols-[1.15fr_1fr] gap-8">
<div class="text-[19px] leading-relaxed">

- 经验观察：很多对象很快就不再使用，少部分对象存活很久。
- 按年龄把堆分代，**年轻代经常回收，老年代较少回收**。
- 年轻代可以采用拷贝回收；存活较久的对象晋升到较老的代。

### 不能漏掉跨代引用

只回收年轻代时，也要从**老年代指向年轻代的引用**进入扫描。通常用写屏障记录这些边，保存在记忆集中。

</div>
<div>

<img src="/07-Virtual-Memory/gc-generations.png" alt="原文拷贝分代回收示意图：不同年龄区域可以分别包含 From 和 To 半空间" class="w-full h-80 object-contain bg-white" />

<div class="text-[16px] leading-normal mt-3">原文的组合方案：各代可以各自使用半空间。</div>

</div>
</div>

<!--
来源：lect14-misc-slideshow.pdf，PDF 第 234–243 页。
原文件：D:/Studying Materials/homework/编原/lect14-misc-slideshow.pdf
图从 PDF 第 243 页提取。年龄可按经历的回收次数等规则定义，不限定为挂钟时间；代数和晋升策略依实现而定。跨代引用处理是对原文示意所需机制的补充，不能认为只扫描显式全局/栈根就足以回收年轻代。
跨代引用补充来源：https://v8.dev/blog/orinoco-parallel-scavenger
-->

---

# 几种回收方法如何取舍？

判断垃圾的方法、是否移动对象，以及付出的时间和空间各不相同

<div class="text-[17px] leading-normal">

| 方法 | 怎样找到垃圾 | 是否移动存活对象 | 主要代价或限制 |
| --- | --- | --- | --- |
| 引用计数 | 强引用计数归零 | 通常不移动 | 每次引用更新维护计数；普通版本漏掉循环 |
| 标记—清扫 | 从根集标记，再清扫未标记对象 | 不移动 | 基本版本有停顿；可能留下外部碎片 |
| 标记并压缩 | 标记后安排紧凑布局 | 移动 | 计算地址、搬迁、修正引用 |
| 拷贝回收 | 跟踪并复制存活对象 | 移动 | 需要备用空间 |
| 分代回收 | 按代选择回收范围和频率 | 取决于各代策略 | 需要处理跨代引用和晋升 |

</div>

<div class="text-[20px] leading-relaxed mt-5">

- 回收策略可以组合，例如引用计数配合循环检测，或分代配合拷贝回收。
- 无论采用哪种方法，首先要保证：**仍然可达的对象不能被误回收**。

</div>

<!--
来源：lect14-misc-slideshow.pdf，PDF 第 189、221、243 页。
原文件：D:/Studying Materials/homework/编原/lect14-misc-slideshow.pdf
本页综合原文几类方案的取舍。引用计数也可能连锁释放很多对象，不能承诺严格实时；分代是组织回收的策略，可与各类追踪算法结合。
-->

---

# 常见的使用内存错误

Memory-Related Perils and Pitfalls

- 野指针：
  - 指针未初始化
  - 指针所指向的内存被释放
  - 指针超出变量的作用域：`return &val`，其中 `val` 为局部变量
  - ……（欢迎举例）
- 间接引用坏指针：`scanf("%d", n)`
- 读未初始化内存：`malloc` 初始化的东西不为 0
- 栈缓冲区溢出：`gets(buf)`
- 引用成指针而不是其指向的对象：`*ptr--` 注意优先级
- 误解指针运算：指针是以其指向对象的大小为单位进行运算的（不一定是字节）
- 内存泄漏：申请了但是不释放

---
clicks: 4
class: vm-summary-slide
---

# VM 总结 1/7：每个进程的地址空间

<VMSummaryAnimation topic="meaning" :step="$clicks" @click.stop="$nav.next()" />

<!--
来源与核对：
https://docs.kernel.org/mm/page_tables.html
https://docs.kernel.org/admin-guide/mm/hugetlbpage.html
这里 w 指有效虚拟地址位宽，并不等于承诺某种 64 位 CPU 实现完整的 64 位虚拟地址。两条进程路径表示切换前后的访问，不表示一个 MMU 同时采用两套当前页表。操作系统维护映射、处理缺页；正常地址翻译及检查由硬件执行。两进程也可以有意共享物理页，本图选取互不共享的页面说明隔离。
-->

---
clicks: 4
class: vm-summary-slide
---

# VM 总结 2/7：只翻译页号，保留偏移

<VMSummaryAnimation topic="address" :step="$clicks" @click.stop="$nav.next()" />

<!--
来源与核对：
https://docs.kernel.org/mm/page_tables.html
https://docs.kernel.org/admin-guide/mm/hugetlbpage.html
统一示例采用普通 4 KiB 页，p=12；一般形式为 VA=VPN:VPO、PA=PPN:PPO，VPO=PPO。w 是虚拟地址位宽，物理地址位宽可以不同。十六进制前导零可以省略。
-->

---
clicks: 4
class: vm-summary-slide
---

# VM 总结 3/7：页表记录映射关系

<VMSummaryAnimation topic="table" :step="$clicks" @click.stop="$nav.next()" />

<!--
来源与核对：
https://docs.kernel.org/mm/page_tables.html
https://docs.kernel.org/admin-guide/mm/hugetlbpage.html
本页用单级页表说明索引关系；后续再把 VPN 拆成多级索引。所有示例 PTE 均存在，且访问权限允许当前用户读操作。PTE 不存在或权限不符会触发 page fault，再由操作系统判定原因并处理。
-->

---
clicks: 5
class: vm-summary-slide
---

# VM 总结 4/7：用 TLB 加速翻译

<VMSummaryAnimation topic="tlb" :step="$clicks" @click.stop="$nav.next()" />

<!--
来源与核对：
https://docs.kernel.org/mm/page_tables.html
https://docs.kernel.org/admin-guide/mm/hugetlbpage.html
TLB 缓存带地址空间语境的翻译与权限；当前各步都属于进程 A。硬件还可缓存页表遍历的中间结果。TLB miss 可以由正常页表遍历解决，并不意味着要调页或触发缺页异常。
-->

---
clicks: 4
class: vm-summary-slide
---

# TLB 补充：TLBI 选组，TLBT 匹配标签

<VMSummaryAnimation topic="tlb-bits" :step="$clicks" @click.stop="$nav.next()" />

<!--
沿用前一页进程 A 的 4 KiB 页、48 位有效虚拟地址例子。这里明确假设 64 项、4 路、16 组的组相联 TLB，而不把该参数当成所有 TLB 的固定配置。
VA = 0x000012345ABC；VPN = 0x12345；TLBI = VPN & 0xF = 5；TLBT = VPN >> 4 = 0x1234。三段为 TLBT 32 位、TLBI 4 位、VPO 12 位。V 是 TLB 条目有效位，区别于页表中的页面存在位 P。示例条目属于当前地址空间，且匹配条目的权限允许本次读取；地址空间标识及权限细节沿用前页，不在本页重复展开。
组相联 TLB 的索引、标签划分沿用本课前面的“翻译后备缓冲器 TLB”页及 CS:APP §9.6.2。
-->

---
clicks: 5
class: vm-summary-slide
---

# VM 总结 5/7：VIPT：翻译与选组并行

<VMSummaryAnimation topic="vipt" :step="$clicks" @click.stop="$nav.next()" />

<!--
来源与核对：
https://docs.kernel.org/mm/page_tables.html
https://docs.kernel.org/admin-guide/mm/hugetlbpage.html
VIPT = Virtually Indexed, Physically Tagged。所选 32 KiB、8 路、64 B 块的示例共有 64 组，s+b=6+6=12；每路容量为一页，所以所有索引位都在不变的页内偏移内。这是常见的无别名设计约束示例。假设所有展示的候选行有效，TLB 命中且权限允许，缓存 way 3 命中。先访问候选组不等于提前确认命中或把未经权限确认的数据交给程序。PPN 恰好等于标签是本例 s+b=p 的结果。
VIPT 参考：https://support.arm.com/documentation/den0013/latest/Caches/Cache-architecture/Virtual-and-physical-tags-and-indexes
-->

---
clicks: 5
class: vm-summary-slide
---

# VM 总结 6/7：多级页表逐层查找

<VMSummaryAnimation topic="levels" :step="$clicks" @click.stop="$nav.next()" />

<!--
来源与核对：
https://docs.kernel.org/mm/page_tables.html
https://docs.kernel.org/admin-guide/mm/hugetlbpage.html
x86 四级页表与大页参考：Intel SDM Volume 3A，§4.5，Figures 4-8/4-9。
https://cdrdv2-public.intel.com/843856/253668-sdm-vol-3a-dec-24.pdf
这里 L4 是最高层 PML4，L3 是 PDPT，L2 是 PD，L1 是 PT。采用四级分页的 48 位有效地址例子，9+9+9+9+12；不泛化为所有 x86-64 配置。CR3 给出根表物理基址，非叶项给出下级表物理基址；最终叶子项映射数据物理页。动画表示逻辑上的表项查找，不代表每项都必须去 DRAM（表项及中间结果也可缓存）。各层均须通过存在位及权限检查，图中省略重复检查。
-->

---
clicks: 5
class: vm-summary-slide
---

# VM 总结 7/7：大页让翻译提前结束

<VMSummaryAnimation topic="huge" :step="$clicks" @click.stop="$nav.next()" />

<!--
来源与核对：
https://docs.kernel.org/mm/page_tables.html
https://docs.kernel.org/admin-guide/mm/hugetlbpage.html
x86 四级页表与大页参考：Intel SDM Volume 3A，§4.5，Figures 4-8/4-9。
https://cdrdv2-public.intel.com/843856/253668-sdm-vol-3a-dec-24.pdf
同一映射区域可以使用 4 KiB 普通页或 2 MiB 大页：虚拟区域基址为 0x12200000，物理区域基址为 0x02000000，均按 2 MiB 对齐。2 MiB 模式 L2 的 PDE.PS=1，VPN 的最低 9 位成为偏移；PPN 从普通页号 0x2145 变为大页号 0x10。0x02000000+0x145ABC=0x02145ABC。它直接映射连续物理区域，不是把页表本身当成数据页，也不是取消页表项。一个 2 MiB 映射相当于覆盖 512 个 4 KiB 页；TLB 的具体容量和不同页大小的条目组织依硬件而定。
-->

---
layout: cover
class: text-center
coverBackgroundUrl: /07-Virtual-Memory/cover.jpg
---

# Thank you for your listening!


<style>
  div{
   @apply text-gray-2;
  }
</style>
