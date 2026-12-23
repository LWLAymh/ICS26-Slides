---
theme: academic
title: "10-Review"
titleTemplate: '%s'
info: |
  ICS 2026 Fall Slides
highlighter: shiki
presenter: true
drawings:
  persist: false
transition: fade-out
mdc: true
fonts:
  sans: '"", "华文中宋", "宋体"'
  serif: '"Consolas", "华文中宋", "宋体"'
  mono: '"Consolas", "华文中宋", "宋体"'
lineNumbers: false
layout: cover
class: text-center text-white
coverDate: ''
coverBackgroundUrl: /10-Review/cover.jpg
---

# ICS 期末复习

<div class="text-xl mt-4">Labtest 复习与课程总复习</div>

---

# Labtest 复习

2025 年 ICS Labtest 选题，共 26 道单选题、2 道多选题。

<div class="review-directory">
<section>
<div><Link :to="3"><b>Lab 0</b>Linux 基本操作</Link><Link :to="10">第 1–10 题</Link></div>
<div><Link :to="20"><b>Lab 1</b>DataLab</Link><span>仅复习</span></div>
<div><Link :to="22"><b>Lab 2</b>BombLab</Link><Link :to="23">第 16–20 题</Link></div>
<div><Link :to="28"><b>Lab 3</b>AttackLab</Link><Link :to="32">第 22 题</Link></div>
<div><Link :to="33"><b>Lab 4</b>ArchLab</Link><Link :to="35">第 27、30 题</Link></div>
</section>
<section>
<div><Link :to="37"><b>Lab 5</b>CacheLab</Link><Link :to="43">第 31、35 题</Link></div>
<div><Link :to="45"><b>Lab 6</b>ShellLab</Link><Link :to="48">第 36、39 题</Link></div>
<div><Link :to="50"><b>Lab 7</b>MallocLab</Link><Link :to="53">第 43 题</Link></div>
<div><Link :to="54"><b>Lab 8</b>ProxyLab 与网络基础</Link><Link :to="56">第 46–50 题</Link></div>
<div><Link :to="61">第二部分　课程总复习</Link></div>
</section>
</div>

<style>
.review-directory { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin: 25px 0; }
.review-directory section > div { display: flex; align-items: baseline; justify-content: space-between; border-bottom: 1px solid #64748b70; padding: 12px 0; }
.review-directory a { color: inherit; border: 0; font-size: 18px; }
.review-directory b { display: inline-block; width: 70px; font: 600 18px Consolas, monospace; }
.review-directory b, .review-directory section:last-child > div:last-child a { color: #036b93; }
.dark .review-directory b, .dark .review-directory section:last-child > div:last-child a { color: #7dd3fc; }
.review-directory div > :nth-child(2) { font-size: 15px; opacity: .85; }
.review-directory a:hover { text-decoration: underline; }
</style>

<!--
题目选自 2025 年 ICS Labtest，按原卷题号排列，采用修订题库中的题干与选项。
第 19 题问“不会使 bomb 爆炸”的输入。第 30 题使用修订后的五级流水线约束与 AC 计数规则。
题库标注参考答案由 AI 推导，未与官方答案核对。
-->

---

# tar 的打包与解包规则

<ReviewQuestion class="lab-guide" lab="Lab 0">

`-c` 创建归档，`-t` 查看内容，`-x` 解包。三种操作每次选一种。

| 命令 | 操作 |
| --- | --- |
| `tar -cvf lab.tar lab/` | 把 `lab/` 打包成 `lab.tar`，不压缩 |
| `tar -tvf lab.tar` | 列出归档中的文件及其详细信息 |
| `tar -xvf lab.tar` | 解包到当前目录 |
| `tar -xvf lab.tar -C dest/` | 解包到已有目录 `dest/` |
| `tar -czvf lab.tar.gz lab/` | 打包并用 gzip 压缩 |
| `tar -xzvf lab.tar.gz` | 用 gzip 解压，再解包 |

`-v` 显示处理过程。`-f` 指定归档文件名，组合短选项时通常放在最后。

`-z`、`-j`、`-J` 分别对应 gzip、bzip2、xz。

</ReviewQuestion>

---

# Makefile 的构建规则

<ReviewQuestion class="lab-guide" lab="Lab 0">

规则写作 `目标: 依赖项`，下一行的命令以 **Tab** 开头。

<div class="two">
<div>

```makefile
demo: main.o add.o
	gcc $^ -o $@

%.o: %.c
	gcc -c $< -o $@
```

</div>
<div>

| 符号 | 含义 |
| --- | --- |
| `$@` | 当前目标 |
| `$^` | 所有依赖项，去重 |
| `$<` | 第一个依赖项 |
| `%` | 模式规则中匹配的文件名主体 |

</div>
</div>

- **默认目标**　直接运行 `make` 时，默认构建第一个普通目标。这里是 `demo`。
- **模式规则**　`%.o: %.c` 表示 `main.o` 依赖 `main.c`，`add.o` 依赖 `add.c`。
- **更新条件**　先更新依赖项。若目标不存在，或某个依赖项比目标更新，就执行该目标的命令。

</ReviewQuestion>

---

# gcc 与 objdump 的常用选项

<ReviewQuestion class="lab-guide" lab="Lab 0">

<div class="two">
<div>

### gcc　从源文件生成可执行文件

| 命令 | 作用 |
| --- | --- |
| `gcc -E main.c -o main.i` | 预处理，展开宏和头文件 |
| `gcc -S main.i -o main.s` | 编译，生成汇编代码 |
| `gcc -c main.s -o main.o` | 汇编，生成目标文件 |
| `gcc main.o add.o -o demo` | 链接，生成可执行文件 |

`-o` 指定输出文件名。`gcc -c main.c` 可以直接从 C 源文件生成 `main.o`，不进行链接。

</div>
<div>

### objdump　查看目标文件

| 命令 | 作用 |
| --- | --- |
| `objdump -d main.o` | 反汇编代码段 |
| `objdump -s main.o` | 按十六进制显示各节的内容 |
| `objdump -h main.o` | 查看节头信息 |
| `objdump -t main.o` | 查看符号表 |
| `objdump -r main.o` | 查看重定位记录 |

`objdump -dr main.o` 在反汇编结果中同时显示重定位记录。

</div>
</div>

</ReviewQuestion>

---

# Linux基础命令使用示范-文件系统相关

- `.`: 表示当前目录
- `..`: 表示父目录
- `/`: 表示根目录
- `~`: 表示当前用户的主目录（home directory）
- `cd /path/to/something`: 切换当前工作目录到`/path/to/something`
- `ls`: 列出工作目录里的文件
  - `-a`: 列出全部文件(包括隐藏文件)
  - `-l`: 以长格式列出文件和目录的详细信息
  - `-lh`: 以长格式列出文件，并用易读单位显示文件大小
  - `-lt`: 按修改时间排序
- `find /path/to/ -name "a.log"`: 在/path/to/目录下查找名为"a.log"的文件
- `du -sh .`: 显示当前工作目录占用的磁盘空间总量

---

# Linux基础命令使用示范-文件系统相关

- `mkdir qwq`: 创建一个名为"qwq"的文件夹
- `touch qwq.txt`: 在当前工作目录下创建一个名为"qwq.txt"的文件
- `mv file.txt /path/to/destination/`: 移动"file.txt"到"/path/to/destination/"目录
- `mv file.txt qwq.txt`:重命名"file.txt"为"qwq.txt"
- `rm qwq.txt`: 删除名为"qwq.txt"的文件
  - `rm -r qwq`: 递归删除名为"qwq"的文件夹
  - `rm -rf qwq`: 强制递归删除名为"qwq"的文件夹（危险操作，执行前务必确认路径）
- `cp /path/to/qwq.txt .`: 复制"/path/to/qwq.txt"到当前工作目录
  - `cp -r /path/to/qwq`: 递归复制"/path/to/qwq"文件夹到当前工作目录
- `scp main.cpp user@192.168.1.100:/path/to/`: 将本地文件发送到远程用户的/path/to/目录下
- `scp user@192.168.1.100:path/to/app.log .`: 从远程下载单文件到本地当前目录
- `chmod 755 a.sh`: 赋予脚本执行权限（所有者可读写执行，组和其他人只读可执行）

---

# Linux基础命令使用示范-文件操作相关

- `cat a.txt`: 在终端中打印a.txt的内容
- `vim a.txt`: 在终端中以vim打开a.txt
  - `i`: 进入编辑状态
  - `esc`: 退出编辑状态
  - `:q`: 退出
  - `:wq`: 保存并退出
  - `/qwq`: 查找"qwq"文本, 输入`n`找到下一处, 输入`N`找到上一处
- `grep "qwq" a.txt`: 在 a.txt 中搜索所有包含 qwq 的行
- `head -n 5 a.txt`: 查看a.txt的前五行
- `tail -n 5 a.txt`: 查看a.txt的后五行
  - `tail -f a.log`: 监听a.log日志

---

# Linux基础命令使用示范-进程操作相关

- `ps aux`: 显示系统中的进程及其详细信息
  - `ps -ef`: 以全格式显示所有进程
  - `ps -eH`: 以树形结构显示所有进程
- `bg %1`: 让作业号为 1 的已暂停作业在后台继续运行（可先用 `Ctrl+Z` 暂停前台作业）
- `fg %1`: 将作业号为 1 的作业调回前台
- `kill 114514`: 向 pid 为 114514 的进程发送信号；默认发送 `SIGTERM`
  - 对前台进程按 `Ctrl+C` 会发送 `SIGINT`，进程可以选择捕获或忽略该信号

---
clicks: 1
---

# 第 1 题　隐藏文件

<ReviewQuestion lab="Lab 0 Linux 与开发工具" kind="单选　2 分" answer="B" :revealed="$clicks > 0">

以下哪个 `ls` 命令选项用于显示所有文件（包括隐藏文件，以 `.` 开头的文件）？

1. `ls -l`
2. `ls -a`
3. `ls -h`
4. `ls -t`

<div v-click="1" class="solution">

**参考答案 B** `-a` 会列出以 `.` 开头的文件。`-l` 显示详细信息，`-h` 调整文件大小的显示单位，`-t` 按修改时间排序。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 2 页，第 1 题。题库 q-5cf6817ce4f8db9c.md

答案：B

解析：`ls` 的 -a（--all）列出目录下所有条目，包括以 . 开头的隐藏文件；-l 是长格式、-h 是配合 -l 的人类可读大小、-t 是按修改时间排序，都与隐藏文件无关。故选 B。
-->

---
clicks: 1
---

# 第 2 题　工作目录

<ReviewQuestion lab="Lab 0 Linux 与开发工具" kind="单选　2 分" answer="C" :revealed="$clicks > 0">

使用 `cd` 命令时，哪个参数表示“上一次所在目录”？

1. `~`（波浪符）
2. `..`（两个点）
3. `-`（减号）
4. `/`（斜杠）

<div v-click="1" class="solution">

**参考答案 C** `cd -` 回到 `$OLDPWD` 记录的上一个工作目录。`cd ..` 则进入当前目录的父目录。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 2 页，第 2 题。题库 q-8948287db87fa2ef.md

答案：C

解析：`cd -` 会切换回上一次所在的目录（shell 用 `$OLDPWD` 记录）；~ 是家目录、.. 是上一级目录、/ 是根目录。故选 C。
-->

---
clicks: 1
---

# 第 3 题　文件权限

<ReviewQuestion lab="Lab 0 Linux 与开发工具" kind="单选　2 分" answer="A" :revealed="$clicks > 0">

执行 `chmod 755 file.py` 后，文件 `file.py` 的权限是：

1. 所有者：读写执行（`rwx`），组和其他：读和执行（`r-x`）
2. 所有者：读写（`rw-`），组和其他：读（`r--`）
3. 所有者：读和执行（`r-x`），组和其他：读写（`rw-`）
4. 所有者：读写执行（`rwx`），组和其他：读写（`rw-`）

<div v-click="1" class="solution">

**参考答案 A** 三位八进制数依次对应所有者、所属组和其他用户。`7 = 4 + 2 + 1` 表示 `rwx`，`5 = 4 + 1` 表示 `r-x`。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 3 页，第 3 题。题库 q-152d955e0755cc67.md

答案：A

解析：755 是三位八进制权限：`7 = 4+2+1 = rwx` 给所有者，`5 = 4+1 = r-x` 给组和其他，即 rwxr-xr-x；B 对应 644，C、D 的组/其他权限也与 5 不符。故选 A。
-->

---
clicks: 1
---

# 第 4 题　Linux 命令

<ReviewQuestion lab="Lab 0 Linux 与开发工具" kind="单选　2 分" answer="C" :revealed="$clicks > 0" class="dense">

下列关于 Linux 命令和命令行的使用，说法**错误**的一项是：

1. 在 Windows 中解压 tar 文件可能导致权限位丢失和文件名大小写问题，因此最好在 Linux 中使用 tar 命令解压
2. gcc 命令可用于编译 C 语言代码，其中 `-o` 选项用来指定输出的文件，`-O` 选项用来指定优化级别
3. rm 命令用于删除单个文件或多个文件，如果要删除空目录只能用 rmdir 命令
4. grep 命令中，`-i` 选项的含义是“忽略大小写”，如 `grep -i "hello" file.txt` 可匹配 Hello、HELLO 等

<div v-click="1" class="solution">

**参考答案 C** 在 Linux 中，`rm -d` 也能删除空目录，所以“只能用 `rmdir`”的说法有误。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 3 页，第 4 题。题库 q-6cf840e29aedb34c.md

答案：C

解析：`rm -d 空目录`（或 `rm -r`）同样可以删除目录，"删除空目录只能用 rmdir" 不成立，故 C 是错误项。A 讲 Windows 解压 `tar` 的权限位/大小写问题、B 讲 `gcc` 的 -o 与 -O、D 讲 grep -i 忽略大小写，都正确。
-->

---
clicks: 1
---

# 第 5 题　SSH 公钥认证

<ReviewQuestion lab="Lab 0 Linux 与开发工具" kind="单选　2 分" answer="C" :revealed="$clicks > 0">

在本机使用 `ssh-keygen` 生成公钥 `key.pub` 和私钥 `key` 后，要配置从本机到远程服务器的 SSH 公钥认证。假设服务器尚未配置该公钥，以下哪种密钥部署方式正确？

1. 公钥只留在本机，不在服务器配置；私钥留在本机
2. 公钥留存在本地；私钥上传到服务器
3. 公钥上传到服务器；私钥留存在本地
4. 公钥上传到服务器；私钥上传到服务器

<div v-click="1" class="solution">

**参考答案 C** 把公钥写入远端账户的 `~/.ssh/authorized_keys`。本机用私钥完成认证，私钥始终留在本机。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 3 页，第 5 题。题库 q-1d0faf42a8c296cf.md

答案：C

解析：应在服务器配置对应公钥，例如将其内容追加到远端用户的 `~/.ssh/authorized_keys`；本机使用私钥完成认证，无需把私钥上传到被登录服务器，故选 C。公钥文件本身也可以继续保留在本机，不要求上传后删除。

`ssh-keygen` 刚生成密钥时，两个文件默认都位于本机；这与之后的公钥认证部署是两回事。原题只问“存放在”容易混淆这两个阶段，网页已明确询问服务器尚未获得公钥时的认证配置。
-->

---
clicks: 1
---

# 第 6 题　scp 文件传输

<ReviewQuestion lab="Lab 0 Linux 与开发工具" kind="单选　2 分" answer="B" :revealed="$clicks > 0">

远程主机 10.0.0.5 的 SSH 服务端口为 2222（非默认 22 端口），若要将本地文件 `data.tar.gz` 复制到该主机 `ubuntu` 用户的 `~/backup/`目录，正确的 `scp` 命令是：

1. `scp -p 2222 ubuntu@10.0.0.5:~/backup/ data.tar.gz`
2. `scp -P 2222 data.tar.gz ubuntu@10.0.0.5:~/backup/`
3. `scp ubuntu@10.0.0.5:2222:~/backup/ data.tar.gz`
4. `scp data.tar.gz ubuntu:2222@10.0.0.5:/backup/`

<div v-click="1" class="solution">

**参考答案 B** 大写 `-P` 指定远端端口。参数顺序是源文件在前、目的路径在后。小写 `-p` 用来保留文件时间和权限。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 3 页，第 6 题。题库 q-d4cd3349de1eb843.md

答案：B

解析：`scp` 用大写 -P 指定端口（小写 -p 表示保留时间戳，故 A 错），且参数顺序是"源 目的"；C 把端口塞进了远端路径、D 的 user:port@host 语法根本不存在。故选 B。
-->

---
clicks: 1
---

# 第 7 题　Makefile 模式规则

<ReviewQuestion lab="Lab 0 Linux 与开发工具" kind="单选　2 分" answer="B" :revealed="$clicks > 0">

在 Makefile 模式规则中，`%.o: %.c` 表示：

1. 任一.c 文件修改后，所有的.o 文件都需要重新编译
2. 每个.o 文件依赖对应的同名.c 文件
3. 当前目录中，需要存在一个名为 `%.c` 文件，否则 make 会报错
4. 当前目录中，如果存在一个名为 `%.c` 文件，会编译生成 `%.o` 文件

<div v-click="1" class="solution">

**参考答案 B** 两处 `%` 代表同一个词干。例如，目标 `main.o` 对应的依赖文件是 `main.c`。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 4 页，第 7 题。题库 q-03e1f8501fc79371.md

答案：B

解析：模式规则 %.o: %.c 里的 % 是词干通配符，表示"同一词干的 .o 依赖同名的 .c"，即每个 .o 依赖对应的同名 .c，故 B 对。它不表示任一 .c 改动就重编所有 .o（A 错），% 也不是字面文件名，所以 C、D 错。
-->

---
clicks: 1
---

# 第 8 题　make 默认目标

<ReviewQuestion lab="Lab 0 Linux 与开发工具" kind="单选　2 分" answer="B" :revealed="$clicks > 0">

假设 Makefile 未设置 `.DEFAULT_GOAL`，第一条规则是普通目标规则（不是模式规则或特殊点目标）。关于 `make` 的执行过程，以下说法正确的是：

1. make 默认会执行 Makefile 中定义的所有规则
2. 如果没有指定目标，make 会执行第一个规则
3. make 会按照规则的书写顺序依次执行
4. Makefile 中规则的顺序是任意的，make 会自行决定执行顺序

<div v-click="1" class="solution">

**参考答案 B** 这里的默认目标是第一条规则的目标。`make` 根据依赖关系和文件时间判断哪些命令需要执行。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 4 页，第 8 题。题库 q-480fe60a4c64c7f7.md

答案：B

解析：`make` 不指定目标时，把 Makefile 里第一条规则的目标当作默认目标，并且只执行达成该目标所必需的规则，故 B 对、A 错；执行顺序由依赖关系决定而不是书写顺序，所以 C、D 都错。
-->

---
clicks: 1
---

# 第 9 题　汇编与反汇编

<ReviewQuestion lab="Lab 0 Linux 与开发工具" kind="单选　2 分" answer="C" :revealed="$clicks > 0" class="dense">

关于汇编和反汇编的说法。下列哪个选项是正确的？

1. 反汇编器只需保证功能等价，可以把目标文件中的一条机器指令任意替换为另一组功能相同的机器指令，而不必解码原来的机器指令
2. 必须先将汇编代码转换为 C 源文件，然后使用 gcc 编译得到目标文件，最后使用 objdump 反汇编
3. 可以使用 gcc -c 命令将汇编代码直接生成目标文件，然后使用 objdump -d 命令进行反汇编
4. 可以直接使用 objdump 直接从汇编代码生成指令的字节编码，gcc 在这个过程中没有作用

<div v-click="1" class="solution">

**参考答案 C** `gcc -c foo.s` 生成目标文件 `foo.o`，再用 `objdump -d foo.o` 解码其中的机器指令。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 4 页，第 9 题。题库 q-9baf4c7d5891e241.md

答案：C

解析：`gcc -c foo.s` 可以汇编生成可重定位目标文件，再由 `objdump -d` 解码其中的机器指令，故 C 正确。反汇编必须解码实际机器码，不能任意替换成另一组仅功能等价的指令，因此 A 不成立；B 所述先转换为 C 不是必要步骤；D 中的 `objdump` 不能代替汇编器生成机器码。

同义助记符、伪指令及汇编器展开确实可能使汇编源码与反汇编不能逐行、逐字对应，但这不等于反汇编器可以任意改写指令。原 A 的“一一对应”容易混淆这两个概念，网页已明确为错误的“任意替换”断言。
-->

---
clicks: 1
---

# 第 10 题　动态链接与共享库

<ReviewQuestion lab="Lab 0 Linux 与开发工具" kind="单选　2 分" answer="A" :revealed="$clicks > 0">

在 Linux 中，以下哪个工具可以解析动态链接程序所需的共享库，并列出解析到的库文件路径（而不只是查看 ELF 中声明的直接依赖名）？

1. `ldd`
2. `readelf`
3. `nm`
4. `objdump`

<div v-click="1" class="solution">

**参考答案 A** `ldd` 列出运行时依赖及解析到的路径。`readelf -d` 和 `objdump -p` 能看到 ELF 声明的直接依赖名。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 4 页，第 10 题。题库 q-af15b288b84a74cd.md

答案：A

解析：`ldd` 解析并列出动态链接依赖及其实际路径，选A。它通常随 libc 工具提供，并不属于 GNU binutils。`readelf -d` 和 `objdump -p` 也能显示 ELF 的 `DT_NEEDED` 直接依赖名，但不等同于解析整个运行时依赖及对应路径；`nm` 主要列出符号。

原题把 `ldd` 归入 binutils，且笼统问“查看依赖关系”，会让能查看 `DT_NEEDED` 的工具也成为合理答案；网页已更正分类并明确功能，保留A。
-->

---

# DataLab　整数与浮点数

<ReviewQuestion class="lab-guide" lab="Lab 1">

### 整数部分（12 题）

- 位操作（6 题）　`bitXor`、`leastBitPos`、`getByte`、`logicalShift`、`grayToBinary`、`bitCount`
- 补码运算（6 题）　`isEqual`、`divpwr2`、`sign`、`addOK`、`absVal`、`satSub`

只允许使用 `int` 类型，整数常量限于 0 至 255，不能使用分支或循环。

允许的运算符为 `!`　`~`　`&`　`^`　`|`　`+`　`<<`　`>>`。部分题目进一步限制了运算符种类，每题都有操作次数上限。

### 浮点数部分（4 题）

`float_twice`、`float_f2i`、`float_negpwr2`、`float_greater`

用 `int` 和 `unsigned` 操作浮点数的位表示。允许使用整数运算、任意整数常量、分支和循环，禁止使用浮点类型、浮点运算和强制类型转换。

</ReviewQuestion>

---

# DataLab　三条评测命令

<ReviewQuestion class="lab-guide" lab="Lab 1">

| 命令 | 用途 |
| --- | --- |
| `make && ./btest` | 重新编译，用测试用例检查各函数的返回值 |
| `./dlc -e bits.c` | 检查编码规则，列出每个函数的运算符使用次数 |
| `./driver.pl` | 汇总正确性和操作次数得分。整数题用 BDD 检查，浮点题用 `btest` 检查 |

</ReviewQuestion>

---

# BombLab　GDB 常用操作

<ReviewQuestion class="lab-guide" lab="Lab 2">

<div class="two">
<div>

| 运行与断点 | 操作 |
| --- | --- |
| `gdb ./bomb` | 加载程序 |
| `b phase_1` | 在函数入口设断点 |
| `b *0x401234` | 在指定地址设断点 |
| `info breakpoints` | 列出断点 |
| `delete 1` | 删除 1 号断点 |
| `r` / `r input.txt` | 运行 / 带参数运行 |
| `c` | 继续运行 |
| `finish` | 执行到当前函数返回 |
| `q` | 退出 GDB |

</div>
<div>

| 单步与查看 | 操作 |
| --- | --- |
| `si` / `ni` | 单步执行指令，进入 / 跨过调用 |
| `s` / `n` | 按源码行单步，进入 / 跨过调用 |
| `disas phase_1` | 反汇编函数 |
| `info registers` | 查看寄存器 |
| `p/x $rsp` | 以十六进制打印栈指针 |
| `x/5i $rip` | 从当前指令起显示 5 条指令 |
| `x/4gx $rsp` | 从栈顶读 4 个八字节的值 |
| `x/s $rdi` | 查看该地址处的字符串 |
| `bt` | 显示调用栈 |

</div>
</div>

</ReviewQuestion>

---
clicks: 1
---

# 第 16 题　GDB 软件断点

<ReviewQuestion lab="Lab 2 BombLab" kind="单选　2 分" answer="B" :revealed="$clicks > 0" class="dense">

GDB 中断点功能的一种实现方式是：GDB 修改目标程序断点处的机器代码，让 CPU 执行到该位置时将控制权交给 GDB；之后 GDB 会恢复现场，包括将原指令写回、调整 `%rip` 回到断点指令处等，以使程序可以继续执行。基于这一机制，下列哪一项最符合实际情况？

1. GDB 将断点处指令修改为 `NOP`，CPU 执行后不做任何操作，程序会暂停并等待
2. GDB 将断点处指令修改为 INT3，CPU 执行后触发陷阱，陷入内核
3. GDB 将断点处指令修改为 sysenter，CPU 执行后陷入内核
4. GDB 将断点处指令修改为一条非法指令，类似于系统调用，CPU 执行后会陷入内核

<div v-click="1" class="solution">

**参考答案 B** GDB 把断点处的首字节替换为 `0xCC`。CPU 执行 `INT3` 时触发陷阱，内核将控制权交给调试器。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 9 页，第 16 题。题库 q-ce84bad024e67186.md

答案：B

解析：GDB 把断点处指令的首字节替换成单字节的 `INT3`（`0xCC`），CPU 执行到该字节时执行 int 3 陷入内核，内核再把控制权交给调试器，这正是"陷阱"。`NOP` 不会中断（A 错）；`sysenter` 是快速系统调用入口、非法指令走 `SIGILL` 而不是可控断点（C、D 错）。故选 B。
-->

---
clicks: 1
---

# 第 17 题　GDB 调试命令

<ReviewQuestion lab="Lab 2 BombLab" kind="单选　2 分" answer="A" :revealed="$clicks > 0" class="dense">

GDB 是一款功能强大的调试工具，下列关于 GDB 的用法**错误**的是？

1. BombLab 中为了避免炸弹爆炸，可使用命令 `break explode_bomb` 下断点，使程序自动跳过 `explode_bomb` 函数的执行
2. 在 x86-64 上， `info registers` 默认显示通用寄存器以及 `rip`、 `eflags` 等；查看包含浮点、向量寄存器在内的全部寄存器可使用 `info all-registers`
3. 命令 `ni`、 `si` 都进行指令级单步；如果下一条指令是函数调用， `ni` 跨过被调用函数， `si` 会进入函数内部
4. `p $rsp` 打印 `$rsp` 寄存器的值； `p/x $rsp`、 `p/d $rsp` 分别按十六进制、十进制打印

<div v-click="1" class="solution">

**参考答案 A** 断点只会让程序在函数入口暂停。继续执行时，程序仍会进入 `explode_bomb`。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 9 页，第 17 题。题库 q-64ef077403949b15.md

答案：A

解析：`break explode_bomb` 只设置断点，不会自动跳过函数；停下后继续执行仍可能爆炸，因此 A 错误。`info registers` 默认显示通用寄存器、`rip`、`eflags` 等，不包含浮点和向量寄存器；需要包含这些寄存器时用 `info all-registers`。`ni` 在调用指令处跨过被调用函数，`si` 按机器指令单步进入；`p/x $rsp`、`p/d $rsp` 分别以十六进制、十进制打印寄存器值。

原卷 B 写成“所有寄存器”并不准确，会导致 A、B 都成为错误项。网页将 B 限定为默认显示的寄存器范围，保留单选 A。依据：[GDB 手册：Registers](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Registers.html)。
-->

---
clicks: 1
---

# 第 18 题　phase_1 字符串比较

<ReviewQuestion lab="Lab 2 BombLab" kind="单选　2 分" answer="C" :revealed="$clicks > 0" class="dense with-source" :style="{ '--pane': $clicks > 0 ? '192px' : 'auto', '--leading': '18px' }">

根据 `phase_1` 的反汇编，下列描述正确的是？

<div class="source-pane" tabindex="0" @wheel.stop>

```text
0000000000002798 <phase_1>:
    2798:  f3 0f 1e fa           endbr64
    279c:  48 83 ec 08           sub    $0x8,%rsp
    27a0:  48 8d 35 a1 1b 00 00  lea    0x1ba1(%rip),%rsi
           # 4348 <_IO_stdin_used+0x348>
    27a7:  e8 a6 05 00 00        call   2d52 <strings_not_equal>
    27ac:  85 c0                 test   %eax,%eax
    27ae:  75 05                 jne    27b5 <phase_1+0x1d>
    27b0:  48 83 c4 08           add    $0x8,%rsp
    27b4:  c3                    ret
    27b5:  e8 c7 06 00 00        call   2e81 <explode_bomb>
    27ba:  eb f4                 jmp    27b0 <phase_1+0x18>
```

</div>

1. `phase_1` 中需要比较两个字符串是否相等，即使输入的字符串更长，但只要内置字符串是输入字符串的前缀子串，就会判定为两个字符串相等
2. `strings_not_equal` 是库函数，可以通过替换 libc 库使该函数返回 `0`，从而直接完成 phase_1
3. 利用 binutils 的 strings 命令可以快速找到 `phase_1` 需要比对的内置字符串
4. 只查看 `phase_1` 的反汇编和寄存器信息无法获得需要比对的内置字符串的地址

<div v-click="1" class="solution">

**参考答案 C** `strings bomb` 能列出可打印字符串。结合 `lea` 的 RIP 相对寻址，可算出目标在反汇编中的地址 `0x27a7 + 0x1ba1 = 0x4348`。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 9–10 页，第 18 题。题库 q-859f11f815f7118f.md

答案：C

解析：`strings bomb` 可以列出目标文件中的可打印字符串候选，包括本题的内置字符串，便于查找；它不会自动标记哪一条属于 `phase_1`，仍需结合引用地址确认，C 正确。`strings_not_equal` 要求完整相等，不是前缀匹配；本题该函数在目标程序内部，不是可通过替换 libc 改写的库函数，A、B 错误。

`lea` 位于 `0x27a0`，下一条指令地址是 `0x27a7`，故 RIP 相对寻址结果为 `0x27a7 + 0x1ba1 = 0x4348`，D 错误。这是反汇编采用的地址；若程序启用 PIE，运行时还需加装载基址，或直接在该指令执行后查看 `%rsi`，不能把 `0x4348` 无条件当成运行时绝对地址。
-->

---
clicks: 6
---

# 第 19 题　phase_2 输入序列

<ReviewQuestion lab="Lab 2 BombLab" kind="单选　2 分" answer="D" :revealed="$clicks >= 6" class="dense with-source" :style="{ '--pane': $clicks > 0 ? '272px' : '312px' }">

<div v-show="$clicks === 0 || $clicks >= 6">

下面是 `phase_2` 函数的反汇编代码。下列哪个输入**不会**使 `bomb` 爆炸？

</div>

<PhaseTwoFlow :step="$clicks">

<div class="source-pane" tabindex="0" @wheel.stop>

```text
00000000000027bc <phase_2>:
    27bc:  f3 0f 1e fa           endbr64
    27c0:  53                    push   %rbx
    27c1:  48 83 ec 20           sub    $0x20,%rsp
    27c5:  64 48 8b 04 25 28 00  mov    %fs:0x28,%rax
    27cc:  00 00
    27ce:  48 89 44 24 18        mov    %rax,0x18(%rsp)
    27d3:  31 c0                 xor    %eax,%eax
    27d5:  48 89 e6              mov    %rsp,%rsi
    27d8:  e8 d0 06 00 00        call   2ead <read_six_numbers>
    27dd:  83 3c 24 00           cmpl   $0x0,(%rsp)
    27e1:  78 07                 js     27ea <phase_2+0x2e>
    27e3:  bb 01 00 00 00        mov    $0x1,%ebx
    27e8:  eb 0a                 jmp    27f4 <phase_2+0x38>
    27ea:  e8 92 06 00 00        call   2e81 <explode_bomb>
    27ef:  eb f2                 jmp    27e3 <phase_2+0x27>
    27f1:  83 c3 01              add    $0x1,%ebx
    27f4:  83 fb 05              cmp    $0x5,%ebx
    27f7:  7f 1c                 jg     2815 <phase_2+0x59>
    27f9:  48 63 c3              movslq %ebx,%rax
    27fc:  8d 53 ff              lea    -0x1(%rbx),%edx
    27ff:  48 63 d2              movslq %edx,%rdx
    2802:  8b 14 94              mov    (%rsp,%rdx,4),%edx
    2805:  8d 54 12 ff           lea    -0x1(%rdx,%rdx,1),%edx
    2809:  39 14 84              cmp    %edx,(%rsp,%rax,4)
    280c:  74 e3                 je     27f1 <phase_2+0x35>
    280e:  e8 6e 06 00 00        call   2e81 <explode_bomb>
    2813:  eb dc                 jmp    27f1 <phase_2+0x35>
    2815:  48 8b 44 24 18        mov    0x18(%rsp),%rax
    281a:  64 48 2b 04 25 28 00  sub    %fs:0x28,%rax
    2821:  00 00
    2823:  75 06                 jne    282b <phase_2+0x6f>
    2825:  48 83 c4 20           add    $0x20,%rsp
    2829:  5b                    pop    %rbx
    282a:  c3                    ret
    282b:  e8 60 fa ff ff        call   2290 <__stack_chk_fail@plt>
```

</div>

</PhaseTwoFlow>

<div v-show="$clicks === 0 || $clicks >= 6">
<div class="short">

1. `0 1 1 2 3 5`
2. `0 1 1 3 5 11`
3. `2 3 5 8 12 17`
4. `2 3 5 9 17 33`

</div>

<div v-click="6" class="solution">

**参考答案 D** 首项必须非负，之后每一项都满足 $a_i=2a_{i-1}-1$。从 2 开始依次得到 3、5、9、17、33。

</div>

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 10–11 页，第 19 题。题库 q-cab4d99a8340fede.md

答案：D

解析：先要求 `a[0] >= 0`（`cmpl $0x0,(%rsp)` 之后是 `js explode_bomb`），再对 `i = 1..5` 要求 `a[i] = 2*a[i-1] - 1`。逐项代入，只有 D 的 `2 3 5 9 17 33` 满足完整递推，因此不会爆炸。

> 勘误：原题题面漏印了“不”字。若按“使 `bomb` 爆炸”理解，A、B、C 都会爆炸，题目便没有唯一答案；此处按单选题本意修正为“不会使 `bomb` 爆炸”。
-->

---
clicks: 4
---

# 第 20 题　phase_3 跳转表

<ReviewQuestion lab="Lab 2 BombLab" kind="单选　2 分" answer="B" :revealed="$clicks >= 4" class="dense with-source" style="--pane: 192px">

某同学在使用 GDB 调试 BombLab phase_3 时，在 `*phase_3 + 0x84` 处设置了断点。然后该同学在 `phase_3` 中输入了 `0 0`，触发了断点，并在断点处输入了 `info registers`，获得寄存器信息。下面是 `phase_3` 的反汇编信息和断点处的寄存器信息。下列哪个 `phase_3` 的输入**不会**使 `bomb` 爆炸？

<PhaseThreeBreakpoint :step="$clicks">

<div class="source-pane" tabindex="0" @wheel.stop>

```text
# objdump -d bomb
0000000000001829 <phase_3>:
    1829:  f3 0f 1e fa           endbr64
    182d:  48 83 ec 18           sub    $0x18,%rsp
    1831:  64 48 8b 04 25 28 00  mov    %fs:0x28,%rax
    1838:  00 00
    183a:  48 89 44 24 08        mov    %rax,0x8(%rsp)
    183f:  31 c0                 xor    %eax,%eax
    1841:  48 8d 4c 24 04        lea    0x4(%rsp),%rcx
    1846:  48 89 e2              mov    %rsp,%rdx
    1849:  48 8d 35 50 2e 00 00  lea    0x2e50(%rip),%rsi
           # 46a0 <transition_table+0x340>
    1850:  e8 eb fa ff ff        call   1340 <__isoc99_sscanf@plt>
    1855:  83 f8 01              cmp    $0x1,%eax
    1858:  7e 1e                 jle    1878 <phase_3+0x4f>
    185a:  83 3c 24 07           cmpl   $0x7,(%rsp)
    185e:  0f 87 9a 00 00 00     ja     18fe <phase_3+0xd5>
    1864:  8b 04 24              mov    (%rsp),%eax
    1867:  48 8d 15 b2 2a 00 00  lea    0x2ab2(%rip),%rdx
           # 4320 <_IO_stdin_used+0x320>
    186e:  48 63 04 82           movslq (%rdx,%rax,4),%rax
    1872:  48 01 d0              add    %rdx,%rax
    1875:  3e ff e0              notrack jmp *%rax
    1878:  e8 07 08 00 00        call   2084 <explode_bomb>
    187d:  eb db                 jmp    185a <phase_3+0x31>
    187f:  b8 00 00 00 00        mov    $0x0,%eax
    1884:  2d 1a 03 00 00        sub    $0x31a,%eax
    1889:  05 99 02 00 00        add    $0x299,%eax
    188e:  2d 04 03 00 00        sub    $0x304,%eax
    1893:  05 04 03 00 00        add    $0x304,%eax
    1898:  2d 04 03 00 00        sub    $0x304,%eax
    189d:  05 04 03 00 00        add    $0x304,%eax
    18a2:  2d 04 03 00 00        sub    $0x304,%eax
    18a7:  83 3c 24 05           cmpl   $0x5,(%rsp)
    18ab:  7f 06                 jg     18b3 <phase_3+0x8a>
    18ad:  39 44 24 04           cmp    %eax,0x4(%rsp)
    18b1:  74 05                 je     18b8 <phase_3+0x8f>
    18b3:  e8 cc 07 00 00        call   2084 <explode_bomb>
    18b8:  48 8b 44 24 08        mov    0x8(%rsp),%rax
    18bd:  64 48 2b 04 25 28 00  sub    %fs:0x28,%rax
    18c4:  00 00
    18c6:  75 42                 jne    190a <phase_3+0xe1>
    18c8:  48 83 c4 18           add    $0x18,%rsp
    18cc:  c3                    ret
    18cd:  b8 bf 02 00 00        mov    $0x2bf,%eax
    18d2:  eb b0                 jmp    1884 <phase_3+0x5b>
    18d4:  b8 00 00 00 00        mov    $0x0,%eax
    18d9:  eb ae                 jmp    1889 <phase_3+0x60>
    18db:  b8 00 00 00 00        mov    $0x0,%eax
    18e0:  eb ac                 jmp    188e <phase_3+0x65>
    18e2:  b8 00 00 00 00        mov    $0x0,%eax
    18e7:  eb aa                 jmp    1893 <phase_3+0x6a>
    18e9:  b8 00 00 00 00        mov    $0x0,%eax
    18ee:  eb a8                 jmp    1898 <phase_3+0x6f>
    18f0:  b8 00 00 00 00        mov    $0x0,%eax
    18f5:  eb a6                 jmp    189d <phase_3+0x74>
    18f7:  b8 00 00 00 00        mov    $0x0,%eax
    18fc:  eb a4                 jmp    18a2 <phase_3+0x79>
    18fe:  e8 81 07 00 00        call   2084 <explode_bomb>
    1903:  b8 00 00 00 00        mov    $0x0,%eax
    1908:  eb 9d                 jmp    18a7 <phase_3+0x7e>
    190a:  e8 91 f9 ff ff        call   12a0 <__stack_chk_fail@plt>

# objdump -s -j .rodata bomb
4320 add5ffff 5fd5ffff b4d5ffff bbd5ffff  ...._...........
4330 c2d5ffff c9d5ffff d0d5ffff d7d5ffff  ................

(gdb) info registers
rax            0xffffff3a         4294967098
rbx            0x55555555e6a0    93824992274080
rcx            0x0                 0
rdx            0x555555558320    93824992248608
rsi            0x0                 0
rdi            0x7fffffffd3c0    140737488344000
rbp            0x7fffffffdae0    0x7fffffffdae0
rsp            0x7fffffffda20    0x7fffffffda20
r8             0xffffffff         4294967295
r9             0x0                 0
r10            0x7ffff7db1fc0    140737351720896
r11            0x7fffffffd840    140737488345152
r12            0x1                 1
r13            0x0                 0
r14            0x55555555acc8    93824992259272
r15            0x7ffff7ffd000    140737354125312
rip            0x5555555558ad    0x5555555558ad <phase_3+132>
eflags         0x293              [ CF AF SF IF ]
cs             0x33                51
ss             0x2b                43
ds             0x0                 0
es             0x0                 0
fs             0x0                 0
gs             0x0                 0
fs_base        0x7ffff7fa1740   140737353750336
gs_base        0x0                0
```

</div>

<div class="short">

1. `0 -197`
2. `1 -901`
3. `6 0`
4. `7 -772`

</div>

</PhaseThreeBreakpoint>

<div v-click="4" class="solution">

**参考答案 B** 输入 1 时，跳转表指向 `0x187f`，结果是 `0 - 0x31a + 0x299 - 0x304 = -901`。输入 0 得到 −198，输入 6 或 7 则会被 `x > 5` 的检查排除。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 12–14 页，第 20 题。题库 q-c6d38883a9eb164b.md

答案：B

解析：断点位于 `*phase_3+0x84`（`0x18ad`，即比较 `%eax` 与第二个输入的位置）。输入 `0 0` 时，`%eax` 位模式为 `0xffffff3a`，按32位有符号整数解读为 `-198`；完整64位 `%rax` 则是零扩展后的正数 `4294967098`，不能将它本身说成 `-198`。因此选项A的 `-197` 不匹配。

输入第一项为1时进入 `0x187f`，最终 `%eax` 的有符号值为 `0-0x31a+0x299-0x304=-901`；1不大于5，第二项恰好匹配便不会爆炸，选B。第一项为6或7时，会在 `0x18a7` 的 `x>5` 检查中引爆，C、D错误。
-->

---

# AttackLab　三个 Level

<ReviewQuestion class="lab-guide" lab="Lab 3">

| Level | 目标函数 | 检查内容 | 对应阶段 |
| --- | --- | --- | --- |
| 1 | `touch1()` | 是否调用了目标函数，无参数 | Phase 1 |
| 2 | `touch2(unsigned val)` | 整数参数是否等于 cookie | Phase 2、4 |
| 3 | `touch3(char *sval)` | 字符串是否为 cookie 的八位十六进制表示 | Phase 3、5、6 |

| 程序 | 实验环境 |
| --- | --- |
| `ctarget` | 栈位置固定，栈内存可执行 |
| `rtarget` | 栈位置随机化，栈内存不可执行 |
| `starget` | 在 `rtarget` 的防护基础上增加栈金丝雀（canary） |

</ReviewQuestion>

---

# ctarget　输入与三个 Level

<ReviewQuestion class="lab-guide" lab="Lab 3" kind="Phase 1–3">

`main` → `stable_launch` → `launch` → `test` → `getbuf` → `Gets`

<div class="two">
<div>

### ctarget.s　正常返回路径（节选）

```text
<test>:
    call   <getbuf>
    mov    %eax,%edx
    ...
    call   <__printf_chk@plt>

<getbuf>:
    call   <Gets>
    mov    $0x1,%eax
    ...
    ret
```

</div>
<div>

### 正常执行时发生了什么？

`Gets` 把输入写入栈上的缓冲区。`getbuf` 返回 1，`test` 将返回值作为参数传给打印函数。

### Phase 1–3　代码注入（CI）

实验中的栈位置固定且可执行。`Gets` 读取输入时不检查缓冲区边界，越界写可能破坏函数的返回信息，改变程序的控制流。

</div>
</div>

Phase 1 检查是否调用 `touch1`，Phase 2 的 `touch2` 比较整数，Phase 3 的 `touch3` 比较字符串。

</ReviewQuestion>

---

# rtarget　整数与字符串的检查

<ReviewQuestion class="lab-guide" lab="Lab 3" kind="Phase 4–5">

`main` → `launch` → `test` → `getbuf` → `Gets`

`rtarget` 的栈位置随机，栈内存不可执行。实验改为讨论返回导向编程（ROP），即复用程序中已有的指令。两个 Level 的检查条件与 `ctarget` 相同。

<div class="two">
<div>

### Phase 4　touch2 检查整数

```text
<touch2>:
    cmp    %edi,...(%rip)  # cookie
    je     <touch2+0x48>
    ...
    call   <fail>
```

`%edi` 保存传入的整数。`cmp` 将它与 `cookie` 比较，相等时 `je` 跳到成功分支，调用 `validate(2)`。

</div>
<div>

### Phase 5　touch3 检查字符串

```text
<touch3>:
    call   <hexmatch>
    test   %eax,%eax
    je     <touch3+0x51>
    ...
    call   <validate>
```

`hexmatch` 比较八位十六进制字符串及末尾的 `\0`。返回 0 表示不匹配，此时 `je` 跳到失败分支。

</div>
</div>

</ReviewQuestion>

---

# starget　栈金丝雀检查

<ReviewQuestion class="lab-guide" lab="Lab 3" kind="Phase 6" style="--size: 14px; --leading: 17px">

`main` → `launch` → `test2` → `getbuf_withcanary` → `Gets`

<div class="two">
<div>

### getbuf_withcanary　C 源码

```c
unsigned getbuf_withcanary()
{
    int len;
    char buf[128];
    char logMsg[128];

    len = 0;
    Gets(buf);
    memcpy(logMsg + len, buf, sizeof(buf));

    return 1;
}
```

</div>
<div>

### starget.s　汇编节选

```text
<getbuf_withcanary>:
    mov    %fs:0x28,%rax
    ...
    call   <Gets>
    ...
    call   <memcpy@plt>
    ...
    xor    %fs:0x28,%rsi
    je     <getbuf_withcanary+0x70>
    call   <__stack_chk_fail>
    leave
    ret
```

</div>
</div>

**栈完整性**　返回前将保存的金丝雀与原值异或。结果非零时，调用 `__stack_chk_fail` 终止程序。

**Level 3**　`touch3` 仍通过 `hexmatch` 判断字符串是否匹配。

三份汇编都有 `test` 和 `test2`。前两个程序向 `launch` 传 0，走 `test`，`starget` 传 1，走 `test2`。

</ReviewQuestion>

---
clicks: 1
---

# 第 22 题　实验中的安全防护

<ReviewQuestion lab="Lab 3 AttackLab" kind="单选　2 分" answer="A" :revealed="$clicks > 0" class="dense">

下列关于 AttackLab 的描述中，哪个选项是正确的？

1. AttackLab 要求利用的主要栈缓冲区溢出漏洞，位于 `getbuf` （或带金丝雀版本 `getbuf_withcanary`）读取输入的缓冲区中
2. 在 AttackLab 中，我们尝试进行了空操作雪橇（nop sled）攻击
3. ctarget, starget, rtarget 都没有使用地址空间布局随机化（ASLR）技术，因此可以直接注入可执行的攻击代码
4. 因为存在金丝雀值保护机制，所以我们不能在栈上直接注入可执行的攻击代码，而必须使用 ROP 技术

<div v-click="1" class="solution">

**参考答案 A** 题目考查的是实验中的输入缓冲区。金丝雀用于检测栈破坏，不可执行栈限制栈上代码的执行，ASLR 则随机化地址布局。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 15 页，第 22 题。题库 q-341c76bbc255a947.md

答案：A

解析：课程要求利用的输入溢出点在 `getbuf` 或 `getbuf_withcanary` 读取输入的栈缓冲区中，A 正确。这不等于声称目标程序里绝无其他潜在漏洞。

课程指定的解法是代码注入与 ROP，未要求 NOP sled，B 不符合本实验任务。writeup 明确说明 `rtarget` 使用栈随机化和不可执行栈，仅此就足以否定 C 对三个目标的笼统断言。D 混淆了不同防护：不可执行栈阻止从栈执行注入指令，金丝雀用于检测越界写对其值的破坏；单凭“有金丝雀”不能推出“栈不可执行”或“必须使用 ROP”。本课程 `starget` 要求在带金丝雀的变体中实现 ROP，并不改变这一区别。
-->

---

# ArchLab　流水线的演进

<ReviewQuestion class="lab-guide" lab="Lab 4">

| 版本 | 流水级 | 相对上一版的变化 |
| --- | --- | --- |
| `pipe_s2` | F / D | 从 SEQ+ 中拆出取指，D 完成译码到写回的其余操作 |
| `pipe_s3a` | F / D / E | 单独拆出译码。遇到数据或控制冒险，用暂停和气泡等待 |
| `pipe_s3b` | F / D / E | 从 E 向 D 转发 ALU 结果和访存结果，减少数据冒险引起的暂停 |
| `pipe_s3c` | F / D / E | 预测条件跳转成立，预测错误时改取顺序下一条指令 |
| `pipe_s3d` | F / D / E | 将寄存器读写合并到 `reg_file`，同一周期先写后读 |
| `pipe_s4a` | F / D / E / M | 将访存和写回移到 M，加载后立即使用数据时需暂停 |
| `pipe_s4b` | F / D / E / M | 把分支结果存入 M，用 `M.cnd` 纠正 PC，缩短取指路径 |
| `pipe_s4c` | F / D / E / M | `call` 和跳转指令在 D 将 `valP` 传给 `valA`，E、M 不再单独保存 `valP` |

</ReviewQuestion>

---

# ArchLab　实验工具

<ReviewQuestion class="lab-guide" lab="Lab 4">

| 工具 | 用途 |
| --- | --- |
| `yas` | 将 Y86-64 汇编程序翻译为机器码 |
| `yis` | 按 Y86-64 指令集语义执行程序，给出参考结果 |
| `ysim` | 在指定处理器上模拟执行，检查 HCL、分析关键路径 |
| `ydb` | 为 VS Code 提供 Y86-64 调试服务 |
| `y86-lsp` | 为编辑器提供 HCL 语言服务 |
| `grader` | 评测 Part A、B、C |

```bash
./bin/ysim --check architectures/pipe_s3a.hcl
./bin/ysim misc/sum.ys --arch pipe_s3a
./bin/ysim --arch pipe_std -I
./bin/grader
```

</ReviewQuestion>

---
clicks: 1
---

# 第 27 题　流水线与数据冒险

<ReviewQuestion lab="Lab 4 ArchLab" kind="单选　2 分" answer="B" :revealed="$clicks > 0" class="dense">

在 ArchLab Part B 中，我们将架构从 SEQ 一步步改进到 pipe_std 这个标准的五级流水线架构。下列说法中**错误**的一项是？

1. 随着架构的一步步改进，关键路径的长度逐渐变短，时钟频率可以逐渐提高
2. 从 pipe_s2 演化到 pipe_s3a 的过程中引入了数据冒险，可通过增加寄存器解决
3. pipe_s4a 将架构中的执行阶段分离出来，使内存访问和 ALU 计算可以并行执行
4. 标准的五级流水线 pipe_std 具有分支预测，可能发生分支预测错误

<div v-click="1" class="solution">

**参考答案 B** 增加流水线寄存器不会消除指令之间的数据依赖。后续指令需要尚未写回的值时，可以转发数据或暂停流水线。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 19 页，第 27 题。题库 q-149521a4681c4a0a.md

答案：B

解析：数据冒险需要转发或停顿等控制，简单增加保存各阶段状态的寄存器并不能消除指令间的数据依赖，故B错误。细分流水线可以缩短每级关键路径；访存与ALU分属不同级后可以处理不同指令；标准流水线采用PC预测，分支结果与预测不符时需要恢复。这里不把预测策略误写成“所有指令默认使用valP”：教材PIPE对条件跳转预测取目标地址，顺序指令才使用下一条地址。课程具体实现应以其PC选择逻辑为准。
-->

---
clicks: 1
---

# 第 30 题　五级流水线的关键路径

<ReviewQuestion lab="Lab 4 ArchLab" kind="单选　2 分" answer="D" :revealed="$clicks > 0" class="dense with-source" style="--size: 14px; --leading: 16px">

在 ArchLab Part C 中，某同学准备在标准五级流水线 `pipe_std` 的基础上优化，保持原有五级划分，不新增流水级。该同学执行 `./target/debug/ysim --arch pipe_std -I`，得到如下结果。下列哪项架构改动可以降低 AC，并通过适当处理相关冒险及指令调度，避免 CPE 显著增加？

```text
propagate order:
lv.1: w_stall m_icode d_dstM m_dstM prog_stat mem_write d_srcB e_dstM
      m_stall m_valE d_dstE w_dstM e_ifun e_stat e_icode d_stat f_pc aluB
      mem_read e_valA m_dstE alufun w_bubble d_icode w_valE e_stall aluA
      mem_data f_bubble d_srcA mem_addr d_valC d_ifun w_dstE w_valM prog_term d_stall f_stall
lv.2: imem alu dmem reg_file f_align f_icode f_ifun e_valE m_valM
      m_stat d_rvalA d_rvalB instr_valid need_regids need_valC m_bubble set_cc f_stat
lv.3: ialign pc_inc reg_cc f_rA f_rB f_valC f_valP cc f_pred_pc
lv.4: cond e_cnd d_bubble e_bubble e_dstE d_valA d_valB
dependency graph visualization is generated at: pipe_std_dependency_graph.html
```

1. 在架构中增加 iopq 指令，提高部分指令的执行效率
2. 仅合并 `e_cnd`、 `d_bubble` 等中间变量、缩短其表达式，不改变串联硬件单元的数量或依赖关系
3. 在架构中执行和访存阶段中间增加“设置条件码”阶段
4. 在架构中将设置条件码从执行阶段改到访存阶段进行

<div v-click="1" class="solution">

**参考答案 D** 将条件码更新移到已有的 M 级，切断 `alu` 与 `reg_cc` 的同周期依赖，并处理新的条件码冒险。只合并中间信号不会降低 AC。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 20 页，第 30 题。题库 q-e58a325b954a5069.md

答案：D

解析：AC 按串联硬件单元计数。当前关键链包含 `alu → reg_cc → cond`；`e_cnd`、`d_bubble` 等中间信号本身不增加硬件单元数。仅合并变量或缩短表达式，没有改变硬件依赖链，不能据此降低 AC，B 错误。原 B 的“缩短信号路径”容易与一般门级电路的时延优化混淆，网页已明确其所指的零代价信号改写。

D 将设置条件码的操作从 E 级移到已有 M 级。将 ALU 输入、结果和操作类型随流水寄存器传至 M 级，并相应调整更新使能、异常保护以及条件码的使用，可以切断同周期 `alu → reg_cc` 的依赖；处理好新的条件码相关性后，能够缩短关键硬件链，而不必增加流水级。需要时可通过转发、停顿或合法指令调度保持语义；不能只移动一条语句就假定所有冒险已自动解决。

在公开 Rust 模拟器的独立复现中，加入相同 IOPQ 扩展后，基线 AC 为 4；内联条件信号后仍为 4；完成 M 级条件码更新及相应使能调整后 AC 为 3。对 9 种长度、3 种正负/零分布的 ncopy 循环测试，三种架构均正确复制并计数，周期数一致。这支持 D 是所述优化方向，不代表任意实现或所有程序都保证零开销。

A 增加指令可能减少指令数，却不直接减少这条关键硬件链；C 新增流水级不符合本题已明确的五级约束。原卷未明确 AC 计费及流水级约束，网页补足这些前提以避免单选歧义。此前保留 B 的解析不正确，现已撤回。源码与复现实验见 [核查记录](https://github.com/LWLAymh/ics-test/blob/main/docs/ISSUES_2026-12-23.md)。
-->

---

# CacheLab　Part A　缓存模拟器

<ReviewQuestion class="lab-guide" lab="Lab 5">

在 `csim.c` 中按顺序处理 Valgrind 记录的访存操作，统计 hit、miss 和 eviction，组满时按 LRU 替换。

| 操作 | 含义 | 对数据缓存的访问 |
| --- | --- | --- |
| `S` | Store，写数据 | 写一次 |
| `I` | Instruction load，取指 | 忽略 |
| `M` | Modify，修改数据 | 先读再写同一地址，第二次一定命中 |
| `L` | Load，读数据 | 读一次 |

</ReviewQuestion>

---

# CacheLab　Part B　矩阵转置

<ReviewQuestion class="lab-guide" lab="Lab 5">

在 `trans.c` 中实现 `transpose_submit`，把 `A[N][M]` 转置成 `B[M][N]`，使 `B[j][i] = A[i][j]`。

评测使用 1 KiB 直接映射缓存，32 组，每块 32 字节，可放 8 个 `int`。

| M × N | 转置时的特点 | 满分条件 |
| --- | --- | --- |
| 32 × 32 | 每行 4 个缓存块，可按 8 × 8 分块转置 | miss < 300 |
| 64 × 64 | 每行 8 个缓存块，间隔 4 行的同列元素映射到同一组 | miss < 1300 |
| 60 × 68 | 将 68 行 60 列转成 60 行 68 列，处理边缘的不完整块 | miss < 1600 |

```c
void transpose_submit(int M, int N, int A[N][M], int B[M][N]);
```

</ReviewQuestion>

---

# CacheLab　用 Valgrind 记录访存

<ReviewQuestion class="lab-guide" lab="Lab 5">

```bash
valgrind --tool=lackey --trace-mem=yes --log-fd=1 -v ls -l
```

<div class="two">
<div>

### 命令行参数

| 参数 | 作用 |
| --- | --- |
| `--tool=lackey` | 使用 Lackey 工具 |
| `--trace-mem=yes` | 逐次记录取指和数据访问 |
| `--log-fd=1` | 将日志写到标准输出 |
| `-v` | 显示详细日志 |
| `ls -l` | 被跟踪的程序及其参数 |

</div>
<div>

### 访存记录节选

```text
I 0400d7d4,8
 M 0421c7f0,4
 L 04f6b868,8
 S 7ff0005c8,8
```

`M 0421c7f0,4` 表示从地址 `0x0421c7f0` 读出 4 字节，再写回同一地址。

`I` 在行首，`M`、`L`、`S` 前有一个空格。

</div>
</div>

Part B 中，`test-trans` 用 Valgrind 生成轨迹，再用 `csim-ref` 统计命中、未命中和驱逐次数。

</ReviewQuestion>

---

# CacheLab　用 getopt 解析参数

<ReviewQuestion class="lab-guide" lab="Lab 5" style="--size: 14px; --leading: 18px">

```bash
./csim -v -s 4 -E 1 -b 4 -t traces/yi.trace
```

<div class="two">
<div>

```c
#include <getopt.h>
#include <stdlib.h>

int opt, verbose = 0, s, E, b;
char *path;
while ((opt = getopt(argc, argv,
                     "hvs:E:b:t:")) != -1) {
    switch (opt) {
    case 'h': usage(); return 0;
    case 'v': verbose = 1; break;
    case 's': s = atoi(optarg); break;
    case 'E': E = atoi(optarg); break;
    case 'b': b = atoi(optarg); break;
    case 't': path = optarg; break;
    default:  return 1;
    }
}
```

</div>
<div>

`getopt` 每次返回一个选项字符，解析结束时返回 `-1`。字母后有 `:` 表示该选项需要参数，参数字符串由 `optarg` 取得。

| 选项 | 含义 |
| --- | --- |
| `-h` / `-v` | 显示帮助 / 输出每次访问的结果 |
| `-s 4` | 4 位组索引，共 16 组 |
| `-E 1` | 每组 1 行，直接映射 |
| `-b 4` | 4 位块内偏移，每块 16 字节 |
| `-t traces/yi.trace` | 指定轨迹文件 |

`atoi("4")` 将字符串 `"4"` 转为整数 `4`。

</div>
</div>

</ReviewQuestion>

---

# CacheLab　读取与回放 trace

<ReviewQuestion class="lab-guide" lab="Lab 5" style="--size: 14px; --leading: 19px">

```bash
./csim-ref -v -s 4 -E 1 -b 4 -t traces/yi.trace
```

<div class="two">
<div>

### csim.c 逐行读取（节选）

```c
FILE *fp = fopen(path, "r");
if (!fp) return 1;
char line[128], op;
unsigned long long addr;
int size;
while (fgets(line, sizeof line, fp)) {
    if (sscanf(line, " %c %llx,%d",
               &op, &addr, &size) != 3)
        continue;
    if (op == 'I') continue;
    access_cache(addr);
    if (op == 'M') access_cache(addr);
}
fclose(fp);
printSummary(hits, misses, evictions);
```

</div>
<div>

### csim-ref 的逐次访问结果

```text
L 12,1  miss
L 22,1  miss
S 22,1  hit
L 24,1  hit
S 18,1  hit
L 110,1 miss eviction
L 210,1 miss eviction
L 14,1  miss eviction
S 14,1  hit
hits:4 misses:5 evictions:3
```

`sscanf` 用 `%c` 读操作，`%llx` 读十六进制地址，`%d` 读访问字节数。

`0x110`、`0x210` 和 `0x14` 都映射到第 1 组，依次替换组内原有的块。

</div>
</div>

</ReviewQuestion>

---

# CacheLab　评测命令

<ReviewQuestion class="lab-guide" lab="Lab 5">

| 命令 | 用途 |
| --- | --- |
| `make` | 编译模拟器和测试程序 |
| `./test-csim` | 对照参考模拟器，检查 Part A 的三项计数 |
| `./test-trans -M 32 -N 32` | 测试 32 × 32 转置的正确性和 miss 次数 |
| `./test-trans -M 64 -N 64` | 测试 64 × 64 转置 |
| `./test-trans -M 60 -N 68` | 测试 60 × 68 转置 |
| `python3 ./driver.py` | 评测 Part A 和 Part B，汇总得分 |

```bash
./csim-ref -v -s 4 -E 1 -b 4 -t traces/yi.trace
./csim     -v -s 4 -E 1 -b 4 -t traces/yi.trace
```

</ReviewQuestion>

---
clicks: 1
---

# 第 31 题　Valgrind 的用途

<ReviewQuestion lab="Lab 5 CacheLab" kind="单选　2 分" answer="C" :revealed="$clicks > 0">

在 CacheLab 实验中， `valgrind` 工具的主要用途是什么？

1. 作为参考缓存模拟器 (csim-ref) 来检查输出结果
2. 编译 `csim.c` 和 `trans.c` 文件
3. 生成程序运行时的内存访问轨迹 (trace files)
4. 自动评估 Part B 矩阵转置的性能得分

<div v-click="1" class="solution">

**参考答案 C** Valgrind 记录程序访问了哪些地址。缓存模拟器再读取这份轨迹，计算命中、未命中和驱逐次数。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 21 页，第 31 题。题库 q-b2c0b969859e9433.md

答案：C

解析：CacheLab 用 `valgrind --tool=lackey --trace-mem=yes` 记录程序的内存访问轨迹，随后由缓存模拟器处理这些访问，因此 C 正确。`csim-ref` 是课程提供的参考缓存模拟器，编译由 `make`、`gcc` 完成；Part B 的完整评分由测试驱动结合轨迹和缓存模拟结果给出。`valgrind` 参与提供评分所需的轨迹，但它本身不等于参考缓存模拟器，也不独自计算完整性能得分，不能说评分“与 valgrind 无关”。
-->

---
clicks: 1
---

# 第 35 题　命令行选项

<ReviewQuestion lab="Lab 5 CacheLab" kind="单选　2 分" answer="B" :revealed="$clicks > 0">

在 CacheLab Part A 编写缓存模拟器 `(csim.c)` 时，推荐使用哪个 C 语言函数来解析命令行参数（如-s, -E, -b 等）？

1. `scanf`
2. `getopt`
3. `mmap`
4. `fopen`

<div v-click="1" class="solution">

**参考答案 B** `getopt` 逐个解析 `argc`、`argv` 中的选项，需要参数的选项可通过 `optarg` 取得对应的值。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 22 页，第 35 题。题库 q-c05e0e96d6563d80.md

答案：B

解析：writeup建议使用 `getopt`（声明可由 `<getopt.h>` 提供）解析 `-s -E -b -t` 这类命令行选项，选B。`scanf`、`fopen`、`mmap` 分别用于格式化输入、打开文件、内存映射，均不是专门遍历解析 `argc/argv` 选项的接口。
-->

---

# ShellLab　tsh 的内建命令

<ReviewQuestion class="lab-guide" lab="Lab 6">

| 命令 | 功能 |
| --- | --- |
| `quit` | 退出 shell |
| `jobs` | 列出后台运行和已暂停的作业，支持 `jobs > file` |
| `bg %1` | 向作业 1 发送 `SIGCONT`，让它在后台继续运行 |
| `fg %1` | 把作业 1 调到前台，恢复执行并等待 |
| `kill %1` | 向作业 1 发送 `SIGTERM`。`kill %-1` 作用于整个进程组 |
| `nohup ./prog` | 运行外部程序，使其忽略 `SIGHUP` |

`bg`、`fg` 和 `kill` 都可以用 PID 或作业号指定目标。`1234` 表示 PID，`%1` 表示 JID。

</ReviewQuestion>

---

# ShellLab　tsh 与交互式 Bash

<ReviewQuestion class="lab-guide" lab="Lab 6">

| 功能 | `tsh` | Bash（开启作业控制） |
| --- | --- | --- |
| 查找外部程序 | 指定路径，如 `/bin/ls`、`./prog` | 可以按 `PATH` 搜索，如 `ls` |
| 管道 | 不要求实现管道，每个外部命令单独启动 | 可用管道把多个进程组成一个作业 |
| 重定向 | 支持 `<` 和 `>`，可同时使用 | 还支持追加、文件描述符重定向等 |
| 前台进程组 | 终端前台进程组仍是 `tsh` 所在组 | 用 `tcsetpgrp` 把终端交给前台作业 |
| `Ctrl+C` / `Ctrl+Z` | `tsh` 收到信号后转发给前台作业组 | 内核直接向终端前台进程组发送信号 |
| `kill` | 按作业表查找，固定发送 `SIGTERM` | 可指定信号，也可直接指定进程 |

</ReviewQuestion>

---

# ShellLab　评测方式

<ReviewQuestion class="lab-guide" lab="Lab 6">

`runtrace` 读取一份 trace，按文件中的顺序输入命令、发送信号。`sdriver` 将 `tsh` 的输出与 `tshref` 的输出进行比较。

| 命令 | 用途 |
| --- | --- |
| `make` | 编译 `tsh` 和测试程序 |
| `./runtrace -f trace05.txt -s ./tsh` | 用自己的 shell 运行第 5 号测试 |
| `./runtrace -f trace05.txt -s ./tshref` | 用参考 shell 运行同一份测试 |
| `./sdriver -t 06 -V` | 比较第 6 号测试，显示双方的输出 |
| `./sdriver -i 1` | 每份 trace 只运行一次 |
| `./sdriver` | 运行 `trace00.txt` 到 `trace30.txt`，默认每份运行 4 次 |

</ReviewQuestion>

---
clicks: 1
---

# 第 36 题　前台作业与终端信号

<ReviewQuestion lab="Lab 6 ShellLab" kind="单选　2 分" answer="C" :revealed="$clicks > 0" class="dense">

在 ShellLab 中，我们实现了一个简单的 shell 程序 tsh。和真实的 Linux shell 相比，下列哪一项说法是**错误**的？

1. `tsh` 不支持变量展开，也不搜索 `PATH`；运行外部程序时需显式给出可执行文件路径，例如 `/bin/cat`，也可使用有效的相对路径
2. tsh 中不支持管道（`|`），但支持 I/O 重定向（`<`、`>`），且可以在一条命令里同时进行输入、输出重定向
3. tsh 和真实的 shell 一样，需要捕获 SIGINT 和 SIGTSTP 信号，然后再将这些信号发送给前台进程组
4. tsh 和真实的 shell 一样，支持通过 `&` 设置程序在后台执行，也支持通过 fg 命令将后台任务转移到前台

<div v-click="1" class="solution">

**参考答案 C** 实验中的 `tsh` 转发终端信号。支持作业控制的交互式 shell 用 `tcsetpgrp` 切换前台进程组，终端信号由内核直接发给该组。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 23 页，第 36 题。题库 q-f9a06f7e2d9d3ac3.md

答案：C

解析：本实验禁止 `tsh` 用 `tcsetpgrp` 操作终端前台进程组。交互运行时，终端的前台组仍是 `tsh` 所在组；子进程通过 `setpgid` 进入独立作业组，因此键盘产生的 `SIGINT`、`SIGTSTP` 先送到 `tsh` 所在组，再由其处理函数转发给当前前台作业组。这不是“tsh 没有终端控制权”。

真实的交互式 shell 会用 `tcsetpgrp` 将终端前台组切换为作业组，内核直接向该组发送终端信号，不需要照搬上述简化转发机制，所以 C 错误。A 不搜索 `PATH`，但显式路径可以是绝对路径或有效的相对路径；B 的重定向及 D 的后台、前台任务控制均符合本课程 `tshlab` 规范。
-->

---
clicks: 1
---

# 第 39 题　子进程状态

<ReviewQuestion lab="Lab 6 ShellLab" kind="单选　2 分" answer="A" :revealed="$clicks > 0" class="dense" style="--size: 14px; --leading: 19px">

下面是 ShellLab 中 `sigchld_handler` 的部分代码。请补全 (1) 和 (2) 处的判断。

<div class="waitpid-choices">
<div>

```c
while ((child_pid = waitpid(-1, &status,
                           WNOHANG | WUNTRACED | WCONTINUED)) > 0) {
    if (_____(1)_____(status)) {
        struct job_t *j = getjobpid(job_list, child_pid);
        j->state = ST;
    }
    else if (_____(2)_____(status)) {
        struct job_t *j = getjobpid(job_list, child_pid);
        if(!(j->state == FG)) {
            j->state = BG;
        }
    }
    // ...
}
```

</div>
<div>

1. (1) `WIFSTOPPED`<br>(2) `WIFCONTINUED`
2. (1) `WIFSTOPPED`<br>(2) `WIFSIGNALED`
3. (1) `WIFEXITED`<br>(2) `WIFCONTINUED`
4. (1) `WIFEXITED`<br>(2) `WIFSIGNALED`

</div>
</div>

<div v-click="1" class="solution">

**参考答案 A** `WIFSTOPPED` 判断是否暂停。`WIFCONTINUED` 判断是否恢复，非前台作业恢复后记为 `BG`。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 24 页，第 39 题。题库 q-03cf22a3a3a37d1b.md

答案：A

解析：`waitpid` 带 WUNTRACED|WCONTINUED 时：WIFSTOPPED(status) 为真说明子进程刚被暂停（如 Ctrl-Z），应把 job 状态置为 ST；WIFCONTINUED(status) 为真说明子进程被 `SIGCONT` 唤醒，若它不是前台任务就置回 BG，正好对应 (1)(2)，故 A 对。WIFEXITED/WIFSIGNALED 属于"正常退出/被信号杀死"的分支，那里应当 deletejob，而不是把状态改成 ST/BG。
-->

---

# MallocLab　内存分配接口

<ReviewQuestion class="lab-guide" lab="Lab 7">

| 接口 | 功能 |
| --- | --- |
| `mm_init()` | 初始化堆和空闲块管理结构 |
| `malloc(size)` | 分配至少 `size` 字节的空间，返回 8 字节对齐的指针，不清零 |
| `free(ptr)` | 释放已分配的块。`free(NULL)` 不做任何操作 |
| `calloc(n, size)` | 为 `n` 个大小为 `size` 的元素分配空间，将所有字节清零 |
| `realloc(ptr, size)` | 调整块大小，保留新旧大小中较小者对应的字节，地址可能改变 |
| `mm_checkheap(line)` | 检查堆的结构、块的对齐和空闲链表的一致性 |

本实验中，`realloc(NULL, n)` 等价于 `malloc(n)`。若 `p` 非空，`realloc(p, 0)` 释放原块并返回 `NULL`。

</ReviewQuestion>

---

# MallocLab　空闲块的放置策略

<ReviewQuestion class="lab-guide" lab="Lab 7">

按遍历顺序，空闲块大小依次为 **64、32、96、48** 字节。本次需要一个 **40** 字节的块，上一次搜索停在 32 字节处。

| 策略 | 选择方法 | 选中的块 |
| --- | --- | --- |
| First fit（首次适配） | 从头查找，选第一个足够大的块 | 64 字节 |
| Next fit（下一次适配） | 从上次停下的位置继续，必要时绕回开头 | 96 字节 |
| Best fit（最佳适配） | 在所有足够大的块中选最小的一个 | 48 字节 |

</ReviewQuestion>

---

# MallocLab　评测命令

<ReviewQuestion class="lab-guide" lab="Lab 7">

`mdriver` 按 trace 中的顺序申请、释放和调整内存块，检查正确性，测量空间利用率和吞吐量。

| 命令 | 用途 |
| --- | --- |
| `make` | 编译分配器和评测程序 |
| `./mdriver -c trace.rep` | 对指定 trace 做一次正确性检查 |
| `./mdriver -f trace.rep` | 测试指定 trace 的正确性和性能 |
| `./mdriver -D -c trace.rep` | 每次操作后都检查已分配块的数据 |
| `./mdriver -V` | 显示每份 trace 的详细诊断信息 |
| `./mdriver` | 运行全部默认测试，汇总得分 |

</ReviewQuestion>

---
clicks: 1
---

# 第 43 题　内存分配接口

<ReviewQuestion lab="Lab 7 MallocLab" kind="单选　2 分" answer="B" :revealed="$clicks > 0" class="dense">

按 MallocLab 指定的分配接口行为作答。以下哪一项是正确的？

1. `free(NULL)` 是非法的，会导致程序崩溃或未定义行为
2. 当 realloc 为了扩容而将数据移动到新地址时，旧块会自动被释放，用户不需要再调用其他函数释放该块
3. calloc 与 malloc 区别仅在于参数形式不同，两个函数分配的内存区域都是未初始化的
4. `realloc(ptr, 0)` （其中 `ptr` 不为 `NULL`）的行为是将该块的大小标记为 `0`，但保留该块的已分配状态，并返回原指针

<div v-click="1" class="solution">

**参考答案 B** 扩容成功且数据迁移到新地址时，`realloc` 会释放旧块。若扩容失败并返回 `NULL`，旧块仍然有效。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 26 页，第 43 题。题库 q-a799ede033274a27.md

答案：B

解析：`realloc` 成功把数据迁移到一个新分配地址时，旧块被释放，不应再由用户释放，故B正确。若因分配失败返回 `NULL`，旧块仍有效，不能把“返回地址不同”一概解释成旧块已释放。`free(NULL)` 不做操作；`calloc` 将所分配字节清零。按本实验接口，`realloc(ptr,0)` 释放旧块并返回 `NULL`，D错误；这不是对所有 ISO C 版本和库实现的无条件结论。
-->

---

# ProxyLab　HTTP 代理的三个阶段

<ReviewQuestion class="lab-guide" lab="Lab 8">

### Part I　串行代理

接收客户端的 GET 请求，解析主机、端口和路径，连接源站并转发请求。将源站返回的响应头和响应体按字节转发给客户端。

`GET http://www.cmu.edu/hub/index.html HTTP/1.1` → `GET /hub/index.html HTTP/1.0`

保留或补齐 `Host`，设置指定的 `User-Agent`，将 `Connection` 和 `Proxy-Connection` 设为 `close`。

### Part II　并发代理

主线程继续接受连接，工作线程分别处理客户端的请求，完成后关闭连接。

### Part III　缓存代理

命中时直接返回缓存的响应。未命中时访问源站，将不超过 100 KiB 的对象放入缓存。总容量为 1 MiB，采用近似 LRU 替换，允许并发读，写入互斥。

</ReviewQuestion>

---

# ProxyLab　评测命令

<ReviewQuestion class="lab-guide" lab="Lab 8">

| 命令 | 用途 |
| --- | --- |
| `make` | 编译代理程序 |
| `./driver.sh` | 运行完整评测，汇总四部分得分 |
| `./webdriver_test.py 15214 15213` | 启动代理和 Tiny，用浏览器测试真实页面。两个参数分别为代理端口和源站端口 |

| 评测项目 | 检查内容 | 分值 |
| --- | --- | --- |
| BasicCorrectness | HTTP 请求和响应能否正确转发 | 40 |
| Concurrency | 能否并发处理多个请求 | 15 |
| Cache | 能否从缓存返回已有对象 | 15 |
| RealPages | 10 个浏览器测试，每个 3 分 | 30 |

</ReviewQuestion>

---
clicks: 1
---

# 第 46 题　IP 地址长度

<ReviewQuestion lab="Lab 8 网络基础" kind="单选　2 分" answer="B" :revealed="$clicks > 0">

IPv4 和 IPv6 的地址长度是多少位？

1. 32 位，64 位
2. 32 位，128 位
3. 64 位，128 位
4. 64 位，256 位

<div v-click="1" class="solution">

**参考答案 B** IPv4 地址由 4 个字节组成，共 32 位。IPv6 地址有 8 组，每组 16 位，共 128 位。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 28 页，第 46 题。题库 q-a055294f6e1a4ab6.md

答案：B

解析：IPv4 地址是 32 位（4 字节，点分十进制写法），IPv6 地址是 128 位（8 组 16 位十六进制），故选 B。
-->

---
clicks: 1
---

# 第 47 题　TCP 与 UDP

<ReviewQuestion lab="Lab 8 网络基础" kind="单选　2 分" answer="A" :revealed="$clicks > 0">

关于 TCP 和 UDP 协议的区别，以下说法正确的是：

1. TCP 是面向连接的，UDP 是无连接的
2. TCP 不保证可靠性，UDP 保证可靠性
3. TCP 传输速度比 UDP 快
4. TCP 支持广播，UDP 不支持广播

<div v-click="1" class="solution">

**参考答案 A** TCP 建立连接，提供可靠、有序的字节流。UDP 发送独立的数据报，无需先建立连接。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 28 页，第 47 题。题库 q-0ec29f09a853abd6.md

答案：A

解析：TCP面向连接，提供可靠有序的字节流；UDP无连接，提供尽力而为的数据报，故A正确、B错误。不能仅凭TCP/UDP协议名称就断言传输速度谁更快，实际吞吐和延迟还取决于网络、丢包、实现和应用；C的无条件比较不成立。TCP不提供广播语义，UDP可承载IP广播或多播，D也错误。
-->

---
clicks: 1
---

# 第 48 题　子网中的主机地址

<ReviewQuestion lab="Lab 8 网络基础" kind="单选　2 分" answer="B" :revealed="$clicks > 0">

IP 地址 192.168.1.100/24 所在的子网中，可用的主机地址数量是：

1. 24
2. 254
3. 256
4. $2^{24}$

<div v-click="1" class="solution">

**参考答案 B** `/24` 留下 8 位主机号。扣除网络地址 `192.168.1.0` 和广播地址 `192.168.1.255`，可用地址有 $2^8-2=254$ 个。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 28 页，第 48 题。题库 q-1eb3753f6b077866.md

答案：B

解析：/24 表示前 24 位是网络号，剩下 8 位主机号共 `2^8 = 256` 个地址，其中网络地址（.0）和广播地址（.255）不能分配给主机，可用主机地址是 254 个，故选 B。
-->

---
clicks: 1
---

# 第 49 题　IPv4 地址分类

<ReviewQuestion lab="Lab 8 网络基础" kind="多选　2 分" answer="A、D" :revealed="$clicks > 0">

用个人笔记本连接北大无线网，可能获得的 IP 地址是 `10.7.74.125`。以下哪些分类适用于这个地址？选择所有正确选项。

1. 按传统有类编址属于 A 类地址（二进制首位为 `0`，随后 7 位为网络号）
2. 按传统有类编址属于 B 类地址（二进制前两位为 `10`，随后 14 位为网络号）
3. 按传统有类编址属于 C 类地址（二进制前三位为 `110`，随后 21 位为网络号）
4. 私有 IPv4 地址（不在公网直接路由，可在私网内部路由）

<div v-click="1" class="solution">

**参考答案 A、D** 首字节 10 的二进制最高位为 0，按传统有类编址属于 A 类。该地址也落在私有地址段 `10.0.0.0/8` 内。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 28 页，第 49 题。题库 q-5e2b5c6f170c5ce6.md

答案：A、D。

解析：`10.7.74.125` 的首字节为 10，按传统有类编址属于 A 类；`10.0.0.0/8` 同时是 RFC 1918 规定的私有地址范围。两者是不同维度的分类，可以同时成立，故选 A、D。私有地址可以在私有网络内部路由，“不在公网直接路由”不等于任何路由器都不能转发它。现代网络采用 CIDR，有类地址仅是本题所考的历史分类。原卷没有提供官方答案。
-->

---
clicks: 1
---

# 第 50 题　套接字与域名解析

<ReviewQuestion lab="Lab 8 网络基础" kind="多选　2 分" answer="C、D" :revealed="$clicks > 0" class="dense">

以下说法正确的是？选择所有正确选项。

1. 建立套接字连接的客户端和服务器端的 IP 地址不能相同
2. IP 协议提供了可靠的主机与主机之间的数据包传输能力
3. 一个域名可以映射到多个 IP，也可以不映射到任何 IP
4. 为了防止内存泄漏，使用 getaddrinfo 函数获得的 addrinfo 链表只能调用 freeaddrinfo 函数释放

<div v-click="1" class="solution">

**参考答案 C、D** 域名可以对应多个 IP 地址，也可以没有 IP 映射。`getaddrinfo` 返回的链表用 `freeaddrinfo` 释放。客户端和服务器可以在同一台主机上，IP 本身不保证可靠传输。

</div>

</ReviewQuestion>

<!--
2025 年 ICS Labtest，原卷第 28 页，第 50 题。题库 q-68003f0197c16d34.md

答案：C、D。

解析：一个域名可以解析到多个 IP 地址，也可能暂时没有 IP 映射，故 C 正确；`getaddrinfo` 返回的 `addrinfo` 链表应由 `freeaddrinfo` 整体释放，故 D 正确。A 错在客户端与服务器可以运行在同一主机上；B 错在 IP 本身提供尽力而为的数据报服务，可靠传输由 TCP 等上层协议实现。原卷没有提供官方答案。
-->

---
layout: cover
class: text-center text-white
coverDate: ''
coverBackgroundUrl: /10-Review/cover.jpg
---

# 课程总复习

<div class="text-xl mt-4">第二部分</div>

<!--
TODO：在本页之后补充总复习内容。
-->
