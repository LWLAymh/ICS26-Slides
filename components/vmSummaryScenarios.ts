export type VMTopic = 'meaning' | 'address' | 'table' | 'tlb' | 'tlb-bits' | 'vipt' | 'levels' | 'huge'
type Tone = 'blue' | 'green' | 'muted'
export interface VMBox {
  id: string; x: number; y: number; w: number; h: number
  title: string; lines: string[]; active: boolean; tone: Tone; size: number
}
export interface VMArrow { d: string; label?: string; x?: number; y?: number; active: boolean }
export interface VMText { x: number; y: number; text: string; size: number; anchor: 'start' | 'middle'; active: boolean }
export interface VMScene { boxes: VMBox[]; arrows: VMArrow[]; texts: VMText[] }

// All VM demonstrations describe the same mapping. 2 MiB pages preserve it.
export const vmExample = {
  va: 0x12345ABC, pa: 0x02145ABC, vpn: 0x12345, ppn: 0x2145,
  offset: 0xABC, index: 42, blockOffset: 60,
  indices: [0, 0, 0x91, 0x145], hugeOffset: 0x145ABC, hugePPN: 0x10,
}

export const vmSummaries: Record<VMTopic, {
  context: string; frames: [string, string][]
}> = {
  meaning: {
    context: '从进程的视角出发：用虚拟地址访问内存',
    frames: [
      ['每个进程都有自己的地址空间', '把虚拟地址位宽记为 w，理论上有 2^w 个字节地址。进程使用这些地址，物理内存由系统统一管理。'],
      ['CPU 发出虚拟地址', '进程 A 要读 VA = 0x12345ABC。这个地址还没有说明数据实际位于哪个物理页。'],
      ['MMU 负责翻译和权限检查', '操作系统建立页表；MMU 按当前进程的映射翻译地址，检查这次访问是否被允许。'],
      ['得到物理地址，再访问数据', '进程 A 的这次访问落在 PA = 0x02145ABC。程序不需要自己选择物理页。'],
      ['相同的虚拟地址，可以映射到不同位置', '切换到进程 B 后，同一个 VA 可以指向另一个物理页。这让进程拥有独立的地址空间，并实现内存保护。'],
    ],
  },
  address: {
    context: '贯穿示例 · 进程 A · VA = 0x12345ABC · 普通页 4 KiB',
    frames: [
      ['一个地址，先看它属于哪一页', '4 KiB = 2^12 B，因此地址的低 12 位表示页内位置。'],
      ['拆成 VPN 和 VPO', 'VPN = 0x12345，VPO = 0xABC。VPN 选择虚拟页，VPO 选择这个页里的字节。'],
      ['只翻译页号', '把 VPN = 0x12345 翻译成 PPN = 0x2145；页内的位置还没有改变。'],
      ['页内偏移直接保留', 'VPO = PPO = 0xABC。同一页内的字节顺序，在翻译前后保持一致。'],
      ['拼成物理地址', 'PA = PPN : PPO = 0x02145ABC。这里的冒号表示按位拼接。'],
    ],
  },
  table: {
    context: '同一个问题：到哪里查 0x12345 → 0x2145？',
    frames: [
      ['映射关系存放在页表中', '先用单级页表理解：每个虚拟页对应一个页表项 PTE，记录物理页号和访问控制信息。'],
      ['用 VPN 找到对应的 PTE', 'MMU 根据页表基址和 VPN，定位进程 A 页表中的这一项。'],
      ['检查页面状态和访问权限', '这里 P = 1，且允许本次读访问。若页面不存在或访问被禁止，就会触发缺页异常。'],
      ['从 PTE 中取出 PPN', '当前页表项给出 PPN = 0x2145。页表提供的是地址映射信息。'],
      ['带上原来的偏移，访问目标数据', '将 PPN 和 VPO 拼接，得到 PA = 0x02145ABC，再用它访问缓存 / 内存。'],
    ],
  },
  tlb: {
    context: '页表是映射的依据；TLB 缓存最近用过的翻译结果',
    frames: [
      ['每次都查页表，代价太高', 'MMU 先查 TLB，看看是否已经保存了当前进程这个 VPN 的映射。'],
      ['第一次：TLB 未命中', 'TLB 中还没有 VPN = 0x12345 的条目，需要走页表。TLB miss 不等于 Page Fault。'],
      ['查页表，得到有效映射', '页表项存在，并且允许读取，得到 PPN = 0x2145。这次不需要缺页处理。'],
      ['把翻译结果填入 TLB', 'TLB 保存 VPN → PPN 的映射，以及访问权限等信息，供后续访问复用。'],
      ['再次访问：TLB 命中', '再次读同一个地址时，TLB 直接给出 PPN，不必重新走页表。'],
      ['快速得到 PA', '拼上 VPO = 0xABC，仍得到 PA = 0x02145ABC。TLB 加速翻译，数据由 Cache / 内存提供。'],
    ],
  },
  'tlb-bits': {
    context: '沿用 VA = 0x12345ABC · 假设 TLB 有 64 项、4 路组相联 → 16 组',
    frames: [
      ['把 VPN 的查找再展开一步', '16 组需要 4 位组索引。TLB 将 VPN 再拆成 TLBI（组索引）和 TLBT（标签）；VPO 不参与查 TLB。'],
      ['VPN = TLBT : TLBI', 'VPN = 0x12345：低 4 位是 TLBI = 0x5，其余是 TLBT = 0x1234。沿用 48 位有效地址，三段共 32 + 4 + 12 位。'],
      ['TLBI：只负责选组', 'TLBI = 5，先定位第 5 组，读出这一组的 4 个候选条目。其他组不参与这次标签比较。'],
      ['TLBT：在选中组内匹配标签', '将 0x1234 与第 5 组各路的 TLBT 同时比较。way 1 有效，且标签相同，确认 TLB 命中。'],
      ['命中后，取条目中的 PPN', 'way 1 给出 PPN = 0x2145；权限允许读，再拼上 VPO = 0xABC，得到 PA = 0x02145ABC。'],
    ],
  },
  vipt: {
    context: 'VIPT 示例 · L1 = 32 KiB · 8 路组相联 · 块大小 64 B',
    frames: [
      ['VPO 还能拆成缓存组索引和块偏移', '共有 64 组：组索引 6 位、块偏移 6 位，恰好都在 12 位页内偏移中。'],
      ['两条路径同时开始', 'VPN 送到 TLB 翻译；与此同时，VPO 中的组索引直接用来访问 L1 Cache。'],
      ['先读出第 42 组的候选行', '组索引为 0x2A = 42，可以先读这一组的 8 路标签和数据，此时还不能判断是否命中。'],
      ['TLB 返回物理页号', '本例 TLB 命中且允许访问，给出 PPN = 0x2145。这里 PPN 恰好就是 Cache 的物理标签。'],
      ['再比较物理标签', '第 42 组的 way 3 有效，且物理标签等于 0x2145，确认 Cache 命中。'],
      ['最后选择块内字节', '块偏移 0x3C = 60，取出这一行中的第 60 号字节 0x7F。翻译与选组并行，标签仍用物理地址比较。'],
    ],
  },
  levels: {
    context: '具体采用 x86-64 四级页表 · 48 位有效虚拟地址 · 4 KiB 页',
    frames: [
      ['页表太大，就把 VPN 分层使用', '36 位 VPN 分成 4 段，每段 9 位。每张表有 512 项，每项 8 B，正好占 4 KiB。'],
      ['第 1 次：L4 表项指向 L3 表', '从 CR3 给出的根表基址出发，用最高的 9 位（0）选中 L4 表项，取得下一张表的基址。'],
      ['第 2 次：L3 表项指向 L2 表', '用下一段 9 位（0）索引 L3 表；沿着表项中的物理基址继续向下查。'],
      ['第 3 次：L2 表项指向 L1 表', '用索引 0x91 找到 L2 表项。本次 PS = 0，映射普通页，还要继续查 L1。'],
      ['第 4 次：L1 叶子项给出物理页号', '用索引 0x145 找到最终 PTE，得到 PPN = 0x2145。中间层指向表，叶子项指向数据页。'],
      ['回到同一个物理地址', 'PPN 与 VPO 拼成 0x02145ABC。未使用的地址范围可以不创建下级页表，从而节省空间。'],
    ],
  },
  huge: {
    context: '继续使用同一个 VA → PA · 只把这片区域改用 2 MiB 大页',
    frames: [
      ['普通页：查到 L1 才结束', '刚才 4 KiB 页的翻译走过 L4 → L3 → L2 → L1。现在让一个表项覆盖更大的连续区域。'],
      ['2 MiB 页，偏移扩大到 21 位', '原来的 L1 索引 9 位与 VPO 12 位合并，成为大页内偏移 0x145ABC。'],
      ['L2 表项直接作为叶子：PS = 1', 'L2[0x91] 直接映射一个 2 MiB 物理页，不再指向 L1 页表，也不再查询 L1。'],
      ['取出对齐的物理大页基址', '该物理大页从 0x02000000 开始；现在的物理大页号为 0x10，页大小为 2 MiB。'],
      ['加上更大的偏移，地址依然相同', '0x02000000 + 0x145ABC = 0x02145ABC。页更大了，这个字节的位置并没有改变。'],
      ['更少的页表项，更大的 TLB 覆盖范围', '一条大页映射覆盖 512 个普通页，并少走一级页表；代价是需要更大且对齐的连续物理区域，也可能浪费页内空间。'],
    ],
  },
}

export function buildVMScene(topic: VMTopic, step: number): VMScene {
  const s = Math.max(0, Math.min(vmSummaries[topic].frames.length - 1, step))
  const scene: VMScene = { boxes: [], arrows: [], texts: [] }
  const box = (id: string, x: number, y: number, w: number, h: number,
    title: string, lines: string[] = [], active = false, tone: Tone = 'blue', size = 19) =>
    scene.boxes.push({ id, x, y, w, h, title, lines, active, tone, size })
  const arrow = (d: string, active = true, label?: string, x?: number, y?: number) =>
    scene.arrows.push({ d, active, label, x, y })
  const text = (x: number, y: number, value: string, size = 18, active = false, anchor: 'start' | 'middle' = 'start') =>
    scene.texts.push({ x, y, text: value, size, active, anchor })
  const levelsBar = (highlight: number) => {
    const labels = ['L4 索引 · 9 位', 'L3 索引 · 9 位', 'L2 索引 · 9 位', 'L1 索引 · 9 位', 'VPO · 12 位']
    const values = ['0', '0', '0x91', '0x145', '0xABC']
    labels.forEach((label, i) => box('bits-' + i, 20 + 172 * i, 10, 166, 62, label, [values[i]], highlight === i, i === 4 ? 'green' : 'blue', 16))
  }
  if (topic === 'meaning') {
    box('process-a', 25, 30, 265, 100, '进程 A · 虚拟地址空间',
      s ? ['VA = 0x12345ABC'] : ['地址范围：0 … 2^w − 1'], s === 1)
    if (s >= 2) {
      box('mmu', 360, 100, 215, 92, 'MMU（CPU 内）', ['按当前进程的映射翻译', '检查访问权限'], s === 2)
      arrow('M290 80 H320 V132 H350', s === 2, 'VA', 323, 70)
    }
    if (s >= 3) {
      box('physical-a', 650, 30, 225, 100, '物理内存 · A 的数据', ['PA = 0x02145ABC', '数据 = 0x7F'], s === 3, 'green', 18)
      arrow('M575 132 H610 V80 H640', s === 3, 'PA', 610, 70)
    }
    if (s >= 4) {
      box('process-b', 25, 180, 265, 82, '进程 B · 虚拟地址空间', ['VA = 0x12345ABC'], true)
      box('physical-b', 650, 180, 225, 82, '物理内存 · B 的数据', ['PA = 0x03A12ABC'], true, 'green', 18)
      arrow('M290 221 H320 V165 H350')
      arrow('M575 165 H610 V221 H640')
    }
    if (s >= 2) text(467, 242, s >= 4 ? '切换进程 → 使用对应的页表' : '操作系统建立映射与权限', 17, false, 'middle')
  }
  if (topic === 'address') {
    text(20, 25, '虚拟地址 VA', 18)
    if (!s) box('whole-va', 20, 40, 860, 65, '0x12345ABC', [], true, 'blue', 26)
    if (s >= 1) {
      box('vpn', 20, 40, 550, 65, 'VPN · w − 12 位', ['0x12345'], s === 1)
      box('vpo', 585, 40, 295, 65, 'VPO · 12 位', ['0xABC'], s === 1, 'green')
    }
    if (s >= 2) {
      arrow('M295 106 V183', s === 2, '翻译页号', 363, 149)
      box('ppn', 20, 195, 550, 65, 'PPN · 物理页号', ['0x2145'], s === 2)
    }
    if (s >= 3) {
      arrow('M732 106 V183', s === 3, '直接保留', 805, 149)
      box('ppo', 585, 195, 295, 65, 'PPO · 12 位', ['0xABC'], s === 3, 'green')
    }
    if (s >= 4) text(450, 285, 'PA = 0x2145 : 0xABC = 0x02145ABC', 23, true, 'middle')
  }
  if (topic === 'table') {
    box('query', 20, 100, 220, 80, 'VPN = 0x12345', ['VPO = 0xABC'], s === 1)
    text(470, 30, '进程 A 的页表（在内存中）', 20, false, 'middle')
    text(470, 57, 'VPN                 PPN       状态 / 权限', 16, false, 'middle')
    box('pte-before', 290, 75, 365, 40, '0x12344    →    0x2144     P=1 / R', [], false, 'muted', 17)
    box('pte-target', 290, 120, 365, 40, '0x12345    →    0x2145     P=1 / R', [], s >= 1, 'blue', 17)
    box('pte-after', 290, 165, 365, 40, '0x12346    →    0x2146     P=1 / R', [], false, 'muted', 17)
    if (s >= 1) arrow('M240 140 H278', s === 1)
    if (s >= 2) box('permission', 290, 230, 365, 47, 'P = 1，允许本次读访问 ✓', [], s === 2, 'green', 19)
    if (s >= 3) {
      box('ppn', 705, 100, 175, 80, '取出 PPN', ['0x2145'], s === 3)
      arrow('M655 140 H694', s === 3)
    }
    if (s >= 4) {
      box('pa', 690, 220, 190, 57, 'PA', ['0x02145ABC'], true, 'green')
      arrow('M792 181 V210')
    }
  }
  if (topic === 'tlb') {
    box('first-va', 20, 35, 225, 85, 'CPU · 第一次访问', ['VA = 0x12345ABC'], s === 1)
    box('tlb', 330, 35, 240, 85, 'TLB', s >= 3 ? ['0x12345 → 0x2145', '权限：允许读'] : [s >= 1 ? '0x12345：未找到' : '尚未缓存该映射'], s === 1 || s === 3)
    if (s >= 1) arrow('M245 77 H318', s === 1, '首次 miss', 281, 60)
    if (s >= 2) {
      box('page-table', 650, 35, 230, 85, '页表', ['0x12345 → 0x2145', 'P = 1，允许读'], s === 2)
      arrow('M570 77 H638', s === 2, '查表', 600, 60)
    }
    if (s >= 3) arrow('M650 130 V153 H450 V132', s === 3, '填入翻译结果', 550, 177)
    if (s >= 4) {
      box('second-va', 20, 200, 225, 78, 'CPU · 再次访问', ['VA = 0x12345ABC'], s === 4)
      arrow('M245 239 H290 V107 H318', true, 'hit', 282, 192)
    }
    if (s >= 5) {
      box('pa', 650, 200, 230, 78, 'PA = 0x02145ABC', ['接下来访问 Cache / 内存'], true, 'green', 18)
      arrow('M570 107 H610 V239 H638')
    }
  }
  if (topic === 'tlb-bits') {
    if (!s) {
      box('vpn', 20, 10, 580, 62, 'VPN · 36 位', ['0x12345'])
      box('vpo', 615, 10, 265, 62, 'VPO · 12 位', ['0xABC'], false, 'green')
      text(450, 155, 'TLB：64 项 ÷ 4 路 = 16 组', 25, false, 'middle')
      text(450, 210, '先用索引选组，再用标签判断是哪一页。', 22, false, 'middle')
    } else {
      box('tlbt', 20, 10, 430, 62, 'TLBT · TLB Tag · 32 位', ['0x1234'], s === 1 || s === 3, 'blue', 19)
      box('tlbi', 460, 10, 160, 62, 'TLBI · 4 位', ['0x5 = 5'], s === 1 || s === 2, 'blue', 18)
      box('vpo', 630, 10, 250, 62, 'VPO · 12 位', ['0xABC'], s === 4, 'green')
    }
    if (s >= 2) {
      box('selected-set', 20, 142, 180, 78, 'TLBI = 5', ['选中第 5 组'], s === 2)
      if (s === 2) arrow('M540 73 V91 H110 V130')
      arrow('M200 181 H238', s === 2)
      const tags = ['0x00A1', '0x1234', '0xBEEF', '0x4321']
      const ppns = ['0x0710', '0x2145', '0x3002', '0x5C00']
      tags.forEach((tag, i) => box('tlb-way-' + i, 250 + i * 160, 122, 150, 121,
        'way ' + i, ['V = ' + (i === 2 ? '0' : '1'), 'TLBT=' + tag, 'PPN=' + ppns[i]],
        s >= 3 && i === 1, i === 2 ? 'muted' : 'blue', 19))
    }
    if (s === 3) {
      arrow('M235 73 V100 H805 V112')
      for (let i = 0; i < 3; i++) arrow('M' + (325 + i * 160) + ' 100 V112')
      text(565, 280, 'way 1：有效位 = 1，TLBT = 0x1234 ✓', 20, true, 'middle')
    }
    if (s >= 4) {
      box('pa', 250, 258, 630, 35, 'PPN 0x2145 : VPO 0xABC → PA 0x02145ABC', [], true, 'green', 20)
      arrow('M485 244 V248')
    }
  }
  if (topic === 'vipt') {
    box('vpn', 20, 10, 410, 62, 'VPN', ['0x12345'], false)
    box('set-index', 440, 10, 225, 62, '组索引 · 6 位', ['0x2A = 42'], s <= 2, 'green', 18)
    box('block-offset', 675, 10, 205, 62, '块偏移 · 6 位', ['0x3C = 60'], s === 5, 'green', 18)
    if (s >= 1) {
      box('tlb', 20, 120, 295, 78, 'TLB', s >= 3 ? ['PPN = 物理标签 = 0x2145', '命中，且允许本次访问'] : ['翻译 VPN，检查权限'], s === 1 || s === 3, 'blue', 19)
      arrow('M225 73 V108', s === 1)
      arrow('M552 73 V106', s === 1)
      text(630, 126, 'L1 Cache · 第 42 组（8 路）', 20, false, 'middle')
    }
    if (s >= 2) {
      const tags = ['0x1000', '0x3071', '0x14A2', '0x2145', '0x42C0', '0x1901', '0x3248', '0x5700']
      tags.forEach((tag, i) => box('way-' + i, 390 + (i % 4) * 123, 150 + Math.floor(i / 4) * 54, 113, 47,
        'way ' + i, ['tag=' + tag], s >= 4 && i === 3, 'blue', 16))
      text(630, 273, s >= 4 ? 'way 3：有效位 = 1，物理标签匹配 ✓' : s === 3 ? '翻译完成，下一步比较物理标签' : '先读出候选标签，等待翻译结果', 17, s >= 4, 'middle')
    }
    if (s >= 3) arrow('M315 159 H378', s === 3, 'tag', 346, 144)
    if (s >= 5) {
      box('data', 20, 227, 295, 56, '块内第 60 号字节 → 0x7F', [], true, 'green', 19)
      arrow('M874 174 H890 V294 H167 V287')
    }
  }
  if (topic === 'levels') {
    levelsBar(s >= 1 && s <= 4 ? s - 1 : -1)
    text(20, 106, 'TLB 未命中 → 从 CR3 指向的根表开始', 18)
    const names = ['L4[0]', 'L3[0]', 'L2[0x91]', 'L1[0x145]']
    const details = ['下一级：L3 表', '下一级：L2 表', 'PS=0 → L1 表', 'PPN = 0x2145']
    for (let i = 0; i < Math.min(s, 4); i++) {
      box('level-' + (4 - i), 20 + 215 * i, 135, i === 3 ? 195 : 170, 77,
        names[i], [details[i]], s === i + 1)
      if (i) arrow('M' + (20 + 215 * (i - 1) + 170) + ' 173 H' + (10 + 215 * i), s === i + 1)
    }
    if (s >= 5) {
      text(20, 265, '空着的地址范围：不必创建下级页表。', 18)
      box('pa', 615, 235, 245, 52, 'PA = 0x02145ABC', [], true, 'green', 22)
      arrow('M817 213 V225')
    }
  }
  if (topic === 'huge') {
    if (!s) levelsBar(-1)
    else {
      box('huge-vpn', 20, 10, 410, 62, '大页 VPN · 27 位', ['0x91'], s === 1)
      box('huge-offset', 440, 10, 440, 62, '大页内偏移 · 21 位 = 9 + 12 位', ['0x145ABC'], s === 1, 'green', 19)
    }
    box('l4', 20, 125, 170, 75, 'L4[0]', ['指向 L3 表'])
    box('l3', 240, 125, 170, 75, 'L3[0]', ['指向 L2 表'])
    arrow('M190 163 H228', false)
    box('l2', 460, 125, 190, 75, 'L2[0x91]', [s >= 2 ? 'PS = 1 → 2 MiB 大页' : 'PS = 0 → L1 表'], s === 2, 'blue', 19)
    arrow('M410 163 H448', s === 2)
    if (s < 2) {
      box('l1', 700, 125, 180, 75, 'L1[0x145]', ['PPN = 0x2145'], false, s ? 'muted' : 'blue')
      arrow('M650 163 H688', false)
    } else if (s === 2) text(777, 165, '不再查询 L1', 20, true, 'middle')
    if (s >= 3) {
      box('huge-base', 695, 120, 185, 85, '物理大页基址', ['0x02000000', '大页号 = 0x10'], s === 3, 'green', 19)
      arrow('M650 163 H683', s === 3)
    }
    if (s >= 4) box('pa', 460, 235, 420, 52, '0x02000000 + 0x145ABC = 0x02145ABC', [], s === 4, 'green', 19)
    if (s >= 5) box('coverage', 20, 230, 410, 62, '1 条映射覆盖 512 × 4 KiB', ['少走一级；增加 TLB 覆盖范围'], true, 'blue', 20)
  }
  return scene
}
