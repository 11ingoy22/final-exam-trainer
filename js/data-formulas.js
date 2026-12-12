// 数学物理方法 & 电磁学 核心公式速查卡片（25张）
window.FORMULA_CARDS = [
  {
    "id": "fm-math-01",
    "subject": "math",
    "category": "复数运算",
    "title": "复数三形式、棣莫弗公式与方根",
    "tags": [
      "复数",
      "欧拉公式",
      "棣莫弗",
      "De Moivre",
      "开方",
      "三角形式",
      "指数形式"
    ],
    "content": "- **三种表示形式**：$z = x + iy = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$，其中 $r = |z| = \\sqrt{x^2+y^2}$，$\\operatorname{Arg} z = \\theta + 2k\\pi$。\n- **欧拉公式与三角反解**：\n  $$e^{i\\theta} = \\cos\\theta + i\\sin\\theta, \\qquad \\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}, \\qquad \\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$$\n- **棣莫弗（De Moivre）公式**：\n  $$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$$\n- **$n$ 次方根公式**：$z = r e^{i\\theta}$（$r>0$）共有 $n$ 个互异方根：\n  $$\\sqrt[n]{z} = \\sqrt[n]{r}\\,\\exp\\left(i\\frac{\\theta + 2k\\pi}{n}\\right) \\qquad (k = 0, 1, \\dots, n-1)$$\n- **复指数和差化积技巧**：$e^{i\\alpha} + e^{i\\beta} = 2\\cos\\dfrac{\\alpha-\\beta}{2}\\,e^{i\\frac{\\alpha+\\beta}{2}}$。"
  },
  {
    "id": "fm-math-02",
    "subject": "math",
    "category": "解析/调和函数",
    "title": "柯西-黎曼（C-R）条件与调和函数",
    "tags": [
      "C-R条件",
      "柯西-黎曼",
      "解析函数",
      "调和函数",
      "拉普拉斯方程",
      "共轭调和"
    ],
    "content": "- **直角坐标 C-R 条件**（$f(z) = u(x,y) + iv(x,y)$ 可导/解析充要条件：$u,v$ 偏导连续且满足）：\n  $$\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}, \\qquad \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}$$\n  导数公式：$f'(z) = u_x + iv_x = v_y - iu_y$。\n- **极坐标 C-R 条件**（$z = r e^{i\\theta}$）：\n  $$\\frac{\\partial u}{\\partial r} = \\frac{1}{r}\\frac{\\partial v}{\\partial\\theta}, \\qquad \\frac{1}{r}\\frac{\\partial u}{\\partial\\theta} = -\\frac{\\partial v}{\\partial r}$$\n- **调和函数性质**：解析函数的实部和虚部均满足二维拉普拉斯方程 $\\Delta u = u_{xx} + u_{yy} = 0$。\n- **已知 $u\\pm v$ 求 $f(z)$ 技巧**：构造 $(1+i)f(z) = (u-v) + i(u+v)$ 或 $(1-i)f(z) = (u+v) + i(v-u)$，转化为标准已知实部求解析函数问题。"
  },
  {
    "id": "fm-math-03",
    "subject": "math",
    "category": "解析/调和函数",
    "title": "初等超越解析函数与多值函数",
    "tags": [
      "对数函数",
      "幂函数",
      "双曲函数",
      "支点",
      "支割线",
      "超越方程"
    ],
    "content": "- **复对数函数**：$\\operatorname{Ln} z = \\ln|z| + i(\\arg z + 2k\\pi)$（$k\\in\\mathbb{Z}$），主值 $\\ln z = \\ln|z| + i\\arg z$（$-\\pi < \\arg z \\le \\pi$）。\n- **一般幂函数**：$z^\\alpha = e^{\\alpha\\operatorname{Ln} z}$；当 $\\alpha = \\frac{p}{q}$（既约分数）时有 $q$ 个分支，当 $\\alpha$ 为无理数或虚数（如 $i^i$）时有无穷多值。\n- **三角函数与双曲函数转换**：\n  $$\\sin(iy) = i\\sinh y, \\qquad \\cos(iy) = \\cosh y$$\n  $$\\sin z = \\sin x\\cosh y + i\\cos x\\sinh y, \\qquad \\cos z = \\cos x\\cosh y - i\\sin x\\sinh y$$\n  （注意：复数域内 $|\\sin z|$ 和 $|\\cos z|$ 无界，$\\cos z = 2$ 有复数解！）"
  },
  {
    "id": "fm-math-04",
    "subject": "math",
    "category": "留数与实积分",
    "title": "柯西积分定理与高阶导数积分公式",
    "tags": [
      "柯西积分定理",
      "柯西积分公式",
      "高阶导数",
      "闭路积分",
      "解析函数积分"
    ],
    "content": "- **柯西积分定理**：若 $f(z)$ 在单连通域 $D$ 内解析，$C \\subset D$ 为任意分段光滑闭曲线，则 $\\displaystyle\\oint_C f(z)\\,\\mathrm{d}z = 0$。\n- **柯西积分公式**（$f(z)$ 在闭曲线 $C$ 内部及 $C$ 上解析，$z_0$ 在 $C$ 内部，$C$ 取逆时针正向）：\n  $$f(z_0) = \\frac{1}{2\\pi i}\\oint_C \\frac{f(z)}{z - z_0}\\,\\mathrm{d}z \\iff \\oint_C \\frac{f(z)}{z - z_0}\\,\\mathrm{d}z = 2\\pi i\\,f(z_0)$$\n- **高阶导数公式**：\n  $$f^{(n)}(z_0) = \\frac{n!}{2\\pi i}\\oint_C \\frac{f(z)}{(z - z_0)^{n+1}}\\,\\mathrm{d}z \\iff \\oint_C \\frac{f(z)}{(z - z_0)^{n+1}}\\,\\mathrm{d}z = \\frac{2\\pi i}{n!}f^{(n)}(z_0)$$"
  },
  {
    "id": "fm-math-05",
    "subject": "math",
    "category": "泰勒/洛朗展开",
    "title": "幂级数收敛半径与常用泰勒/洛朗级数",
    "tags": [
      "泰勒级数",
      "洛朗级数",
      "收敛半径",
      "几何级数",
      "展开范围"
    ],
    "content": "- **收敛半径公式**（$\\sum c_n(z-z_0)^n$）：\n  $$R = \\lim_{n\\to\\infty}\\left|\\frac{c_n}{c_{n+1}}\\right| \\quad \\text{或} \\quad R = \\frac{1}{\\limsup_{n\\to\\infty}\\sqrt[n]{|c_n|}}$$\n  （函数 $f(z)$ 在 $z_0$ 处泰勒级数的收敛半径 $R$ 等于 $z_0$ 到 $f(z)$ **最近奇点**的距离！）\n- **五大核心麦克劳林展开**：\n  $$\\frac{1}{1-z} = \\sum_{n=0}^{\\infty} z^n \\ (|z|<1), \\qquad \\frac{1}{(1+z)^2} = \\sum_{n=0}^{\\infty}(-1)^n(n+1)z^n \\ (|z|<1)$$\n  $$e^z = \\sum_{n=0}^{\\infty}\\frac{z^n}{n!}, \\qquad \\sin z = \\sum_{n=0}^{\\infty}\\frac{(-1)^n}{(2n+1)!}z^{2n+1}, \\qquad \\cos z = \\sum_{n=0}^{\\infty}\\frac{(-1)^n}{(2n)!}z^{2n} \\ (|z|<\\infty)$$\n- **洛朗展开黄金法则**：在环域 $R_1 < |z-z_0| < R_2$ 内，将 $|z-z_0| < |a|$ 的因子凑成 $\\frac{1}{a}\\frac{1}{1+(z-z_0)/a}$ 展成正幂；将 $|z-z_0| > |b|$ 的因子凑成 $\\frac{1}{z-z_0}\\frac{1}{1+b/(z-z_0)}$ 展成负幂。"
  },
  {
    "id": "fm-math-06",
    "subject": "math",
    "category": "奇点分类",
    "title": "孤立奇点分类、无穷远奇点与整函数性质",
    "tags": [
      "孤立奇点",
      "可去奇点",
      "极点",
      "本性奇点",
      "无穷远点",
      "刘维尔定理"
    ],
    "content": "- **有限远孤立奇点 $z_0$ 的三类判据**：\n  1. **可去奇点**：$\\lim_{z\\to z_0} f(z)$ 存在且有限 $\\iff$ 洛朗展开无负幂项（$c_{-n}=0,\\ \\forall n\\ge 1$）；\n  2. **$m$ 阶极点**：$\\lim_{z\\to z_0} f(z) = \\infty$，且 $\\lim_{z\\to z_0}(z-z_0)^m f(z) = A \\neq 0,\\infty$ $\\iff$ 最高负幂项为 $c_{-m}(z-z_0)^{-m}$；\n  3. **本性奇点**：$\\lim_{z\\to z_0} f(z)$ 不存在且不为 $\\infty$ $\\iff$ 洛朗展开有**无穷多项负幂项**。\n- **无穷远点 $z = \\infty$ 的奇点类型**：令 $z = \\dfrac{1}{t}$，则 $z=\\infty$ 对 $f(z)$ 的奇点类型（含极点阶数）与 $t=0$ 对 $\\varphi(t) = f(1/t)$ 的奇点类型完全一致！（注意：若极点列趋于 $\\infty$，如 $1/\\sin z$，则 $\\infty$ 为**非孤立奇点**。）\n- **整函数与刘维尔定理**：全平面解析函数若在 $\\infty$ 可去（有界）必为常数；若在 $\\infty$ 为 $m$ 阶极点必为 $m$ 次多项式；若在 $\\infty$ 为本性奇点则泰勒展开有无穷多非零项。"
  },
  {
    "id": "fm-math-07",
    "subject": "math",
    "category": "留数与实积分",
    "title": "留数计算公式与全平面留数定理",
    "tags": [
      "留数",
      "Residue",
      "单极点",
      "高阶极点",
      "无穷远点留数",
      "留数定理"
    ],
    "content": "- **留数定理**：$\\displaystyle\\oint_C f(z)\\,\\mathrm{d}z = 2\\pi i \\sum_{k=1}^{n} \\operatorname{Res}[f(z), z_k]$。\n- **一阶极点（单极点）留数**：\n  $$\\operatorname{Res}[f(z), z_0] = \\lim_{z\\to z_0}(z - z_0)f(z); \\quad \\text{若 } f(z)=\\frac{P(z)}{Q(z)}\\ (P(z_0)\\neq 0, Q(z_0)=0, Q'(z_0)\\neq 0)\\text{，则 } \\operatorname{Res} = \\frac{P(z_0)}{Q'(z_0)}$$\n- **$m$ 阶极点留数**：\n  $$\\operatorname{Res}[f(z), z_0] = \\frac{1}{(m-1)!}\\lim_{z\\to z_0}\\frac{\\mathrm{d}^{m-1}}{\\mathrm{d}z^{m-1}}\\left[(z - z_0)^m f(z)\\right]$$\n- **无穷远点留数与全平面留数定理**：\n  设在 $R < |z| < +\\infty$ 内 $f(z) = \\sum_{n=-\\infty}^{+\\infty} c_n z^n$，则：\n  $$\\operatorname{Res}[f(z), \\infty] = -c_{-1} = -\\operatorname{Res}\\left[\\frac{1}{z^2}f\\left(\\frac{1}{z}\\right), 0\\right], \\qquad \\sum_{k=1}^{N}\\operatorname{Res}[f, z_k] + \\operatorname{Res}[f, \\infty] = 0$$\n  当闭曲线 $C$ 包围全部有限远奇点时：$\\displaystyle\\oint_C f(z)\\,\\mathrm{d}z = -2\\pi i\\operatorname{Res}[f(z), \\infty]$！"
  },
  {
    "id": "fm-math-08",
    "subject": "math",
    "category": "留数与实积分",
    "title": "利用留数计算三类实积分与若尔当/小圆弧引理",
    "tags": [
      "实积分",
      "若尔当引理",
      "Jordan",
      "小圆弧引理",
      "柯西主值",
      "三角积分"
    ],
    "content": "1. **三角有理积分 $\\displaystyle\\int_0^{2\\pi} R(\\cos\\theta,\\sin\\theta)\\,\\mathrm{d}\\theta$**：\n   令 $z = e^{i\\theta}$（$|z|=1$），$\\cos\\theta = \\dfrac{z+z^{-1}}{2}$，$\\sin\\theta = \\dfrac{z-z^{-1}}{2i}$，$\\mathrm{d}\\theta = \\dfrac{\\mathrm{d}z}{iz}$，化为单位圆内留数和。\n2. **有理无穷积分 $\\displaystyle\\int_{-\\infty}^{+\\infty}\\frac{P(x)}{Q(x)}\\,\\mathrm{d}x$**（$Q$ 在实轴无零点，$\\deg Q \\ge \\deg P + 2$）：\n   $$I = 2\\pi i \\sum_{\\operatorname{Im} z_k > 0} \\operatorname{Res}\\left[\\frac{P(z)}{Q(z)}, z_k\\right]$$\n3. **傅里叶型积分 $\\displaystyle\\int_{-\\infty}^{+\\infty} g(x)\\cos(mx)\\,\\mathrm{d}x$ 或 $\\sin(mx)$（$m > 0$）**：\n   必须将 $\\cos(mx), \\sin(mx)$ 替换为 $e^{imz}$！当 $m > 0$ 且 $\\max_{|z|=R}|g(z)| \\to 0$（$R\\to\\infty$）时，由**若尔当引理**知上半大圆弧积分为 $0$，取 $2\\pi i\\sum_{\\operatorname{Im}z_k>0}\\operatorname{Res}[g(z)e^{imz}, z_k]$ 的实部或虚部。\n4. **实轴上单极点 $x_0$ 的小圆弧引理（柯西主值 P.V.）**：\n   上半小半圆顺时针绕过实轴单极点 $x_0$ 时，$\\lim_{\\varepsilon\\to 0^+}\\int_{C_\\varepsilon} f(z)\\,\\mathrm{d}z = -\\pi i\\operatorname{Res}[f(z), x_0]$。"
  },
  {
    "id": "fm-math-09",
    "subject": "math",
    "category": "勒让德展开",
    "title": "勒让德多项式性质与函数展开公式",
    "tags": [
      "勒让德多项式",
      "Legendre",
      "正交性",
      "罗德里格斯",
      "递推公式",
      "特殊函数"
    ],
    "content": "- **前四阶显式与特殊值**：\n  $$P_0(x) = 1, \\quad P_1(x) = x, \\quad P_2(x) = \\frac{1}{2}(3x^2 - 1), \\quad P_3(x) = \\frac{1}{2}(5x^3 - 3x)$$\n  $P_l(1) = 1$，$P_l(-1) = (-1)^l$，$P_{2k+1}(0) = 0$，$P_{2k}(0) = (-1)^k\\dfrac{(2k)!}{2^{2k}(k!)^2}$。\n- **罗德里格斯公式**：$P_l(x) = \\dfrac{1}{2^l l!}\\dfrac{\\mathrm{d}^l}{\\mathrm{d}x^l}(x^2 - 1)^l$。\n- **正交归一关系**：\n  $$\\int_{-1}^{1} P_l(x)P_m(x)\\,\\mathrm{d}x = \\frac{2}{2l + 1}\\delta_{lm}$$\n- **按勒让德多项式展开**：$f(x) = \\displaystyle\\sum_{l=0}^{\\infty} c_l P_l(x)$（$-1 < x < 1$），展开系数：\n  $$c_l = \\frac{2l + 1}{2}\\int_{-1}^{1} f(x)P_l(x)\\,\\mathrm{d}x$$\n- **导数积分递推公式**（算分段常数函数展开神器）：$(2l + 1)P_l(x) = P'_{l+1}(x) - P'_{l-1}(x)$（$l \\ge 1$）。"
  },
  {
    "id": "fm-math-10",
    "subject": "math",
    "category": "拉普拉斯/傅里叶变换",
    "title": "傅里叶变换（教材约定 e^{-iωx}，逆变换带 1/2π）",
    "tags": [
      "傅里叶变换",
      "Fourier",
      "逆变换",
      "1/2π",
      "高斯函数",
      "卷积定理",
      "达朗贝尔",
      "泊松公式"
    ],
    "content": "- **本课程严格约定（正变换无系数、指数 $-i\\omega x$；逆变换带 $\\dfrac{1}{2\\pi}$、指数 $+i\\omega x$）**：\n  $$F(\\omega) = \\mathcal{F}[f(x)] = \\int_{-\\infty}^{+\\infty} f(x)e^{-i\\omega x}\\,\\mathrm{d}x, \\qquad f(x) = \\mathcal{F}^{-1}[F(\\omega)] = \\frac{1}{2\\pi}\\int_{-\\infty}^{+\\infty} F(\\omega)e^{i\\omega x}\\,\\mathrm{d}\\omega$$\n- **核心运算性质**：\n  - 微分性质：$\\mathcal{F}[f^{(n)}(x)] = (i\\omega)^n F(\\omega)$（特别地 $\\mathcal{F}[u_{xx}] = -\\omega^2 U$），$\\mathcal{F}[x f(x)] = i F'(\\omega)$；\n  - 位移性质：$\\mathcal{F}[f(x - x_0)] = e^{-i\\omega x_0}F(\\omega)$，$\\mathcal{F}[e^{i\\omega_0 x}f(x)] = F(\\omega - \\omega_0)$；\n  - 卷积定理：$\\mathcal{F}[f * g] = F(\\omega)G(\\omega)$，其中 $(f*g)(x) = \\int_{-\\infty}^{+\\infty} f(\\xi)g(x-\\xi)\\,\\mathrm{d}\\xi$。\n- **高频常用变换对**：\n  1. 矩形脉冲 $|x|<a$ 为 $1$：$F(\\omega) = \\dfrac{2\\sin(\\omega a)}{\\omega}$；\n  2. 双边指数 $e^{-\\alpha|x|}$（$\\alpha>0$）：$F(\\omega) = \\dfrac{2\\alpha}{\\alpha^2 + \\omega^2}$；\n  3. 高斯函数 $e^{-ax^2}$（$a>0$）：$F(\\omega) = \\sqrt{\\dfrac{\\pi}{a}}\\,e^{-\\frac{\\omega^2}{4a}}$；\n  4. $\\delta$ 函数与常数：$\\mathcal{F}[\\delta(x)] = 1$，$\\mathcal{F}[1] = 2\\pi\\delta(\\omega)$。"
  },
  {
    "id": "fm-math-11",
    "subject": "math",
    "category": "拉普拉斯/傅里叶变换",
    "title": "拉普拉斯变换与逆变换（部分分式与留数法）",
    "tags": [
      "拉普拉斯变换",
      "Laplace",
      "拉普拉斯逆变换",
      "留数反演",
      "微分性质",
      "位移性质"
    ],
    "content": "- **定义**：$F(p) = \\mathcal{L}[f(t)] = \\displaystyle\\int_0^{+\\infty} f(t)e^{-pt}\\,\\mathrm{d}t$。\n- **常用变换对**：\n  $$\\mathcal{L}[1] = \\frac{1}{p}, \\quad \\mathcal{L}[t^n] = \\frac{n!}{p^{n+1}}, \\quad \\mathcal{L}[e^{at}] = \\frac{1}{p-a}$$\n  $$\\mathcal{L}[\\sin\\omega t] = \\frac{\\omega}{p^2+\\omega^2}, \\quad \\mathcal{L}[\\cos\\omega t] = \\frac{p}{p^2+\\omega^2}, \\quad \\mathcal{L}[t\\sin\\omega t] = \\frac{2\\omega p}{(p^2+\\omega^2)^2}, \\quad \\mathcal{L}[t\\cos\\omega t] = \\frac{p^2-\\omega^2}{(p^2+\\omega^2)^2}$$\n- **核心性质**：\n  - 原函数导数：$\\mathcal{L}[f'(t)] = pF(p) - f(0)$，$\\mathcal{L}[f''(t)] = p^2 F(p) - pf(0) - f'(0)$；\n  - 像函数位移与微分：$\\mathcal{L}[e^{at}f(t)] = F(p-a)$，$\\mathcal{L}[t^n f(t)] = (-1)^n F^{(n)}(p)$。\n- **留数反演求逆变换**（$F(p)$ 为有理真分式，全部极点为 $p_1, \\dots, p_N$）：\n  $$f(t) = \\sum_{k=1}^{N} \\operatorname{Res}\\left[F(p)e^{pt}, p_k\\right] \\qquad (t > 0)$$"
  },
  {
    "id": "fm-math-12",
    "subject": "math",
    "category": "分离变量法定解问题",
    "title": "分离变量法三大本征系、非齐次方程与非齐次边界",
    "tags": [
      "分离变量法",
      "弦振动",
      "热传导",
      "本征函数",
      "特征展开法",
      "边界齐次化"
    ],
    "content": "- **区间 $(0, l)$ 上 $X'' + \\lambda X = 0$ 的三类标准齐次边界本征系**：\n  1. 两端第一类 $X(0)=X(l)=0$：$\\lambda_n = \\left(\\dfrac{n\\pi}{l}\\right)^2$，$X_n(x) = \\sin\\dfrac{n\\pi x}{l}$（$n=1,2,\\dots$）；\n  2. 两端第二类 $X'(0)=X'(l)=0$：$\\lambda_0 = 0, X_0 = 1$；$\\lambda_n = \\left(\\dfrac{n\\pi}{l}\\right)^2$，$X_n(x) = \\cos\\dfrac{n\\pi x}{l}$（$n=1,2,\\dots$，**勿忘常数项 $n=0$！**）；\n  3. 混合边界 $X(0)=X'(l)=0$：$\\lambda_k = \\left[\\dfrac{(2k-1)\\pi}{2l}\\right]^2$，$X_k(x) = \\sin\\dfrac{(2k-1)\\pi x}{2l}$（$k=1,2,\\dots$）。\n- **时间因子通解**（记 $\\omega_n = a\\sqrt{\\lambda_n}$）：\n  - 齐次波动 $u_{tt} = a^2 u_{xx}$：$T_n(t) = A_n\\cos(\\omega_n t) + B_n\\sin(\\omega_n t)$；\n  - 齐次热传导 $u_t = a^2 u_{xx}$：$T_n(t) = C_n e^{-a^2\\lambda_n t}$。\n- **非齐次边界处理**：令 $u(x,t) = v(x,t) + w(x,t)$，其中：\n  - 第一类边界 $u(0,t)=\\mu_1, u(l,t)=\\mu_2$：取 $w = \\mu_1 + \\dfrac{\\mu_2-\\mu_1}{l}x$；\n  - 第二类边界 $u_x(0,t)=\\mu_1, u_x(l,t)=\\mu_2$：取 $w = \\mu_1 x + \\dfrac{\\mu_2-\\mu_1}{2l}x^2$！"
  },
  {
    "id": "fm-math-13",
    "subject": "math",
    "category": "分离变量法定解问题",
    "title": "极坐标拉普拉斯/泊松方程与无界初值公式",
    "tags": [
      "极坐标",
      "拉普拉斯方程",
      "圆盘",
      "圆环",
      "泊松方程",
      "达朗贝尔公式",
      "泊松公式"
    ],
    "content": "- **极坐标拉普拉斯方程**：$\\Delta u = u_{rr} + \\dfrac{1}{r}u_r + \\dfrac{1}{r^2}u_{\\theta\\theta} = 0$，周期通解（$0\\le\\theta<2\\pi$）：\n  - **圆环域 $r_1 < r < r_2$**：\n    $$u(r,\\theta) = C_0 + D_0\\ln r + \\sum_{n=1}^{\\infty}\\left[(A_n r^n + B_n r^{-n})\\cos n\\theta + (E_n r^n + F_n r^{-n})\\sin n\\theta\\right]$$\n  - **圆盘内 $0 \\le r < a$**（圆心有界：$D_0=B_n=F_n=0$）：仅保留 $C_0$ 与 $r^n$ 项；\n  - **圆外域 $r > a$**（无穷远有界：$D_0=A_n=E_n=0$）：仅保留 $C_0$ 与 $r^{-n}$ 项。\n- **轴对称泊松方程 $\\Delta u = g(r)$ 特解**：直接对 $\\dfrac{1}{r}\\dfrac{\\mathrm{d}}{\\mathrm{d}r}\\left(r\\dfrac{\\mathrm{d}u}{\\mathrm{d}r}\\right) = g(r)$ 积分两次！\n- **一维无界初值公式**：\n  - 波动达朗贝尔公式：$u(x,t) = \\dfrac{1}{2}[\\varphi(x-at)+\\varphi(x+at)] + \\dfrac{1}{2a}\\displaystyle\\int_{x-at}^{x+at}\\psi(\\xi)\\,\\mathrm{d}\\xi$；\n  - 热传导泊松公式：$u(x,t) = \\dfrac{1}{2a\\sqrt{\\pi t}}\\displaystyle\\int_{-\\infty}^{+\\infty}\\varphi(\\xi)e^{-\\frac{(x-\\xi)^2}{4a^2 t}}\\,\\mathrm{d}\\xi$。"
  },
  {
    "id": "fm-em-01",
    "subject": "em",
    "category": "静电场电势/场强计算",
    "title": "静电场基本定理与典型带电体场强/电势速查",
    "tags": [
      "高斯定理",
      "电势",
      "电势梯度",
      "圆盘",
      "半球",
      "实心球",
      "球壳"
    ],
    "content": "- **真空高斯定理与环路定理**：$\\displaystyle\\oiint_S \\mathbf{E}\\cdot\\mathrm{d}\\mathbf{S} = \\frac{q_{\\text{内}}}{\\varepsilon_0}$，$\\displaystyle\\oint_L \\mathbf{E}\\cdot\\mathrm{d}\\mathbf{l} = 0$，$\\mathbf{E} = -\\nabla U$。\n- **高频典型带电体公式**：\n  1. **均匀带电圆盘（半径 $R$，面密度 $\\sigma$）轴线 $x>0$**：\n     $$U(x) = \\frac{\\sigma}{2\\varepsilon_0}\\left(\\sqrt{R^2+x^2} - x\\right), \\qquad E(x) = \\frac{\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{x}{\\sqrt{R^2+x^2}}\\right)$$\n  2. **均匀带电实心球（半径 $R$，体密度 $\\rho$，总电量 $Q$）**：\n     - 球内（$r \\le R$）：$\\mathbf{E} = \\dfrac{\\rho}{3\\varepsilon_0}\\mathbf{r}$，$U(r) = \\dfrac{\\rho}{6\\varepsilon_0}(3R^2 - r^2) = \\dfrac{Q(3R^2-r^2)}{8\\pi\\varepsilon_0 R^3}$；\n     - 偏心空腔内（心距矢量 $\\mathbf{a}$）：匀强电场 $\\mathbf{E} = \\dfrac{\\rho}{3\\varepsilon_0}\\mathbf{a}$。\n  3. **均匀带电半球技巧**：\n     - 赤道底面上任一点电势 $U_{\\text{半球}}(r) = \\dfrac{1}{2}U_{\\text{整球}}(r)$；\n     - 球心 $O$ 处场强大小：薄半球面（面密度 $\\sigma$）为 $E_O = \\dfrac{\\sigma}{4\\varepsilon_0}$；实心半球（体密度 $\\rho$，半径 $R$）为 $E_O = \\dfrac{\\rho R}{4\\varepsilon_0}$。"
  },
  {
    "id": "fm-em-02",
    "subject": "em",
    "category": "电容器与电介质",
    "title": "电介质极化规律、极化电荷与标准电容器电容",
    "tags": [
      "电介质",
      "电位移",
      "极化强度",
      "极化电荷",
      "平行板",
      "球形电容器",
      "圆柱形电容器"
    ],
    "content": "- **电介质三大矢量关系**：\n  $$\\mathbf{D} = \\varepsilon_0\\mathbf{E} + \\mathbf{P} = \\varepsilon_0\\varepsilon_r\\mathbf{E}, \\qquad \\mathbf{P} = \\varepsilon_0(\\varepsilon_r - 1)\\mathbf{E} = \\frac{\\varepsilon_r - 1}{\\varepsilon_r}\\mathbf{D}$$\n- **有介质时的高斯定理**：$\\displaystyle\\oiint_S \\mathbf{D}\\cdot\\mathrm{d}\\mathbf{S} = Q_{0\\text{内}}$（仅计**自由电荷**！）。\n- **极化（束缚）电荷计算**：\n  - 介质表面极化面电荷密度：$\\sigma' = \\mathbf{P}\\cdot\\hat{n}$（$\\hat{n}$ 为介质**外法线**！两介质界面 $\\sigma' = (\\mathbf{P}_1-\\mathbf{P}_2)\\cdot\\hat{n}_{1\\to 2}$）；\n  - 非均匀介质内部体极化电荷密度：$\\rho' = -\\nabla\\cdot\\mathbf{P}$。\n- **典型电容器电容（充有均匀介质 $\\varepsilon = \\varepsilon_0\\varepsilon_r$）**：\n  - 平行板：$C = \\dfrac{\\varepsilon S}{d}$；球形：$C = \\dfrac{4\\pi\\varepsilon R_1 R_2}{R_2 - R_1}$；圆柱形（长 $l$）：$C = \\dfrac{2\\pi\\varepsilon l}{\\ln(R_2/R_1)}$；平行双线（单位长，$d\\gg a$）：$C_0 = \\dfrac{\\pi\\varepsilon}{\\ln(d/a)}$。"
  },
  {
    "id": "fm-em-03",
    "subject": "em",
    "category": "电容器与电介质",
    "title": "静电场能量、介质抽插做功与虚功原理",
    "tags": [
      "静电能",
      "电场能量密度",
      "虚功原理",
      "抽介质",
      "静电力做功"
    ],
    "content": "- **静电能与能量密度**：\n  $$W_e = \\frac{1}{2}\\sum q_i U_i = \\frac{Q^2}{2C} = \\frac{1}{2}C U^2 = \\frac{1}{2}Q U = \\iiint_V \\frac{1}{2}\\mathbf{D}\\cdot\\mathbf{E}\\,\\mathrm{d}V, \\qquad w_e = \\frac{1}{2}\\mathbf{D}\\cdot\\mathbf{E} = \\frac{1}{2}\\varepsilon E^2$$\n  （均匀实心带电球自能 $W_e = \\dfrac{3Q^2}{20\\pi\\varepsilon_0 R}$；均匀带电球壳自能 $W_e = \\dfrac{Q^2}{8\\pi\\varepsilon_0 R}$，表面向外静电压强 $p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0}$。）\n- **电容器抽插介质能量判据（必考重点！）**：\n  1. **断开电源（恒电量 $Q = \\text{const}$）**：无电源做功，$A_{\\text{电}} = -\\Delta W_e = -\\left(\\dfrac{Q^2}{2C_{\\text{末}}} - \\dfrac{Q^2}{2C_{\\text{初}}}\\right)$，广义静电力 $F_x = -\\left(\\dfrac{\\partial W_e}{\\partial x}\\right)_Q$（抽走介质 $C\\downarrow \\implies W_e\\uparrow \\implies A_{\\text{电}} < 0$）；\n  2. **接恒压电源（恒电压 $U = \\text{const}$）**：电源做功 $A_{\\text{电源}} = \\Delta C\\cdot U^2 = 2\\Delta W_e$，静电场力做功 $A_{\\text{电}} = +\\Delta W_e = \\dfrac{1}{2}\\Delta C\\cdot U^2$，广义静电力 $F_x = +\\left(\\dfrac{\\partial W_e}{\\partial x}\\right)_U = \\dfrac{1}{2}U^2\\dfrac{\\partial C}{\\partial x}$。"
  },
  {
    "id": "fm-em-04",
    "subject": "em",
    "category": "多电源直流电路基尔霍夫定律",
    "title": "恒定电流、基尔霍夫定律与并联电源弥尔曼公式",
    "tags": [
      "基尔霍夫定律",
      "KCL",
      "KVL",
      "弥尔曼定理",
      "节点电压",
      "欧姆定律",
      "漏电电阻"
    ],
    "content": "- **恒定电流场与静电比拟**：$\\nabla\\cdot\\mathbf{j} = 0$，$\\mathbf{j} = \\sigma\\mathbf{E}$，均匀漏电介质恒满足 **$R C = \\dfrac{\\varepsilon}{\\sigma} = \\varepsilon\\rho$**。\n- **基尔霍夫定律**：\n  - 节点电流定律（KCL）：$\\sum I_{\\text{入}} = \\sum I_{\\text{出}}$（$\\sum I_k = 0$）；\n  - 回路电压定律（KVL）：沿任意闭合回路绕行一周，$\\sum I_k R_k = \\sum \\varepsilon_k$（电流与绕向一致取正；绕行从电源负极穿向正极时 $\\varepsilon_k$ 取正）。\n- **多支路并联节点电压（弥尔曼公式 / 并联电源等效定理）**：\n  $n$ 条含源支路（电动势 $\\varepsilon_k$ 朝向节点 $A$ 为正、背离为负，支路总电阻 $R_k$）并联于 $A, B$ 间：\n  $$U_{AB} = \\mathcal{E}_{\\text{eq}} = \\frac{\\sum_{k=1}^{n} \\dfrac{\\pm\\varepsilon_k}{R_k}}{\\sum_{k=1}^{n} \\dfrac{1}{R_k}}, \\qquad \\frac{1}{r_{\\text{eq}}} = \\sum_{k=1}^{n}\\frac{1}{R_k}, \\qquad I_k(B\\to A) = \\frac{\\pm\\varepsilon_k - U_{AB}}{R_k}$$"
  },
  {
    "id": "fm-em-05",
    "subject": "em",
    "category": "磁场计算（毕奥-萨伐尔定律）",
    "title": "毕奥-萨伐尔定律与典型载流导线磁场公式",
    "tags": [
      "毕奥-萨伐尔",
      "直导线",
      "圆电流",
      "螺线管",
      "旋转带电盘",
      "偏心空腔磁场"
    ],
    "content": "- **毕奥-萨伐尔定律**：$\\displaystyle\\mathrm{d}\\mathbf{B} = \\frac{\\mu_0}{4\\pi}\\frac{I\\,\\mathrm{d}\\mathbf{l}\\times\\hat{r}}{r^2}$。\n- **高频典型磁场公式**：\n  1. **有限长载流直导线**（垂距 $d$，两端张角 $\\theta_1,\\theta_2$）：$B = \\dfrac{\\mu_0 I}{4\\pi d}(\\cos\\alpha_1 - \\cos\\alpha_2) = \\dfrac{\\mu_0 I}{4\\pi d}(\\sin\\theta_2 - \\sin\\theta_1)$；无限长：$B = \\dfrac{\\mu_0 I}{2\\pi d}$。\n  2. **圆电流（半径 $R$）轴线上距圆心 $x$ 处**：$B = \\dfrac{\\mu_0 I R^2}{2(R^2+x^2)^{3/2}}$；圆心处一段圆心角为 $\\varphi$ 的圆弧：$B_O = \\dfrac{\\varphi}{2\\pi}\\cdot\\dfrac{\\mu_0 I}{2R} = \\dfrac{\\mu_0 I \\varphi}{4\\pi R}$。\n  3. **有限长密绕直螺线管轴线**：$B = \\dfrac{1}{2}\\mu_0 n I(\\cos\\beta_1 - \\cos\\beta_2)$（无限长内部 $\\mu_0 n I$，半无限长端口 $\\frac{1}{2}\\mu_0 n I$）。\n  4. **轴向等线匝密度 $n$ 密绕球面线圈**：球内及两极点处磁感应强度均为 $B = \\dfrac{2}{3}\\mu_0 n I$。\n  5. **均匀载流圆柱偏心空腔**：柱内完整场 $\\mathbf{B}=\\dfrac{1}{2}\\mu_0\\mathbf{j}\\times\\mathbf{r}$，空腔内匀强场 $\\mathbf{B} = \\dfrac{1}{2}\\mu_0\\mathbf{j}\\times\\mathbf{a}$。"
  },
  {
    "id": "fm-em-06",
    "subject": "em",
    "category": "线圈受力/力矩/磁力做功与感应电动势",
    "title": "安培力、磁矩、磁力矩与常电流磁力做功",
    "tags": [
      "安培力",
      "磁矩",
      "磁力矩",
      "磁力做功",
      "磁能增量",
      "洛伦兹力",
      "霍尔效应"
    ],
    "content": "- **安培力与洛伦兹力**：$\\mathbf{F} = \\int_L I\\,\\mathrm{d}\\mathbf{l}\\times\\mathbf{B}$（匀强磁场中弯曲导线等效于首尾直导线 $I\\mathbf{L}_{ab}\\times\\mathbf{B}$；闭合线圈在匀强磁场中合力为零），$\\mathbf{f} = q(\\mathbf{E} + \\mathbf{v}\\times\\mathbf{B})$。\n- **两平行无限长直导线单位长度相互作用力**：$f = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$（同向相吸，反向相斥）。\n- **载流线圈磁矩与匀强磁场中的力矩**：\n  $$\\mathbf{m} = N I S\\hat{n}, \\qquad \\mathbf{M} = \\mathbf{m}\\times\\mathbf{B}, \\qquad W_{\\text{外场势能}} = -\\mathbf{m}\\cdot\\mathbf{B} = -m B\\cos\\theta$$\n  （旋转均匀带电圆盘磁矩 $m = \\frac{1}{4}\\pi\\sigma\\omega R^4 = \\frac{1}{4}Q\\omega R^2$；旋转均匀带电球壳磁矩 $m = \\frac{1}{3}Q\\omega R^2$。）\n- **常电流条件下磁力/磁力矩做功与磁能增量（高频考点！）**：\n  - 维持电流 $I$ 不变时，载流回路位移或转动过程中**磁力（矩）做的功**：$A_{\\text{磁}} = I\\Delta\\Phi_{\\text{外}} = I(\\Phi_2 - \\Phi_1)$（对单回路自感变化则为 $A_{\\text{磁}} = +\\frac{1}{2}I^2\\Delta L$）；\n  - 维持两回路电流 $I_1, I_2$ 不变而互感变化时，**体系磁能增量** $\\Delta W_m = I_2\\Delta\\Phi_{21} = +A_{\\text{磁}}$（电源额外做功 $2I_2\\Delta\\Phi_{21}$！）。"
  },
  {
    "id": "fm-em-07",
    "subject": "em",
    "category": "磁介质同轴圆柱",
    "title": "磁介质规律、磁化电流与同轴圆柱自感/磁能",
    "tags": [
      "磁介质",
      "磁场强度",
      "磁化强度",
      "磁化面电流",
      "安培环路定理",
      "自感",
      "磁能"
    ],
    "content": "- **磁介质三大矢量关系**：\n  $$\\mathbf{B} = \\mu_0(\\mathbf{H} + \\mathbf{M}) = \\mu_0\\mu_r\\mathbf{H}, \\qquad \\mathbf{M} = \\chi_m\\mathbf{H} = (\\mu_r - 1)\\mathbf{H}$$\n- **有磁介质时的安培环路定理**：\n  $$\\oint_L \\mathbf{H}\\cdot\\mathrm{d}\\mathbf{l} = \\sum I_{0\\text{内}} \\quad (\\text{仅计穿过回路的自由/传导电流！})$$\n- **磁化电流密度公式**：\n  - 介质表面**磁化面电流密度**：$\\mathbf{j}'_s = \\mathbf{M}\\times\\hat{n}$（$\\hat{n}$ 为该介质**外法线**！两介质分界面总磁化面电流 $\\mathbf{j}'_s = (\\mathbf{M}_1 - \\mathbf{M}_2)\\times\\hat{n}_{1\\to 2}$）；\n  - 介质内部**体磁化电流密度**：$\\mathbf{j}' = \\nabla\\times\\mathbf{M}$。\n- **同轴圆柱（内柱 $R_1,\\mu_{r1}$ 均匀流 $I$，外筒面 $R_2$ 反向流 $I$，中间充满 $\\mu_{r2}$）**：\n  - 磁场能量密度 $w_m = \\dfrac{1}{2}\\mathbf{B}\\cdot\\mathbf{H} = \\dfrac{1}{2}\\mu H^2$；\n  - 单位长度磁能与自感：$w_l = \\dfrac{1}{2}L_0 I^2 = \\dfrac{\\mu_0 I^2}{4\\pi}\\left(\\dfrac{\\mu_{r1}}{4} + \\mu_{r2}\\ln\\dfrac{R_2}{R_1}\\right)$，$L_0 = \\dfrac{\\mu_0}{2\\pi}\\left(\\dfrac{\\mu_{r1}}{4} + \\mu_{r2}\\ln\\dfrac{R_2}{R_1}\\right)$。"
  },
  {
    "id": "fm-em-08",
    "subject": "em",
    "category": "线圈受力/力矩/磁力做功与感应电动势",
    "title": "法拉第电磁感应定律、动生与感生电动势",
    "tags": [
      "法拉第定律",
      "楞次定律",
      "动生电动势",
      "感生电动势",
      "涡旋电场",
      "感应电量",
      "Betatron"
    ],
    "content": "- **法拉第电磁感应定律**：$\\varepsilon = -\\dfrac{\\mathrm{d}\\Psi}{\\mathrm{d}t} = -N\\dfrac{\\mathrm{d}\\Phi}{\\mathrm{d}t}$；**总感应电量公式**：$\\Delta q = -\\dfrac{\\Delta\\Psi}{R}$（与自感 $L$ 及变化快慢无关！）。\n- **动生电动势**（磁场恒定，导体运动）：\n  $$\\varepsilon_{\\text{动}} = \\int_a^b (\\mathbf{v}\\times\\mathbf{B})\\cdot\\mathrm{d}\\mathbf{l}$$\n  （直杆绕一端在垂直匀强磁场中以 $\\omega = 2\\pi n$ 旋转：$\\varepsilon = \\dfrac{1}{2}B\\omega l^2 = \\pi n B l^2$。）\n- **感生电动势与涡旋电场**（导体静止，磁场随时间变化）：\n  $$\\varepsilon_{\\text{感}} = \\oint_L \\mathbf{E}_k\\cdot\\mathrm{d}\\mathbf{l} = -\\iint_S \\frac{\\partial\\mathbf{B}}{\\partial t}\\cdot\\mathrm{d}\\mathbf{S}$$\n  - 半径为 $R$ 的圆柱匀强时变磁场激发的涡旋电场：柱内（$r\\le R$）$E_k = \\dfrac{r}{2}\\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right|$；柱外（$r>R$）$E_k = \\dfrac{R^2}{2r}\\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right|$；\n  - 柱外对圆心张角为 $\\alpha$ 的任意直导体棒上的感生电动势（径向辅助回路法）：$|\\varepsilon_{ab}| = \\dfrac{1}{2}\\alpha R^2\\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right|$；\n  - 电子感应加速器定轨条件：$B(r_0, t) = \\dfrac{1}{2}\\bar{B}(t)$。"
  },
  {
    "id": "fm-em-09",
    "subject": "em",
    "category": "RL/RC 暂态能量转化分析",
    "title": "RL 与 RC 暂态过程及能量守恒分析模板",
    "tags": [
      "暂态过程",
      "RL电路",
      "RC电路",
      "时间常数",
      "能量转化",
      "能量守恒",
      "焦耳热"
    ],
    "content": "- **$RL$ 串联接通直流电源 $\\varepsilon$**（时间常数 $\\tau = \\dfrac{L}{R}$）：\n  $$i(t) = \\frac{\\varepsilon}{R}\\left(1 - e^{-\\frac{R}{L}t}\\right), \\qquad \\varepsilon i\\,\\mathrm{d}t = i^2 R\\,\\mathrm{d}t + \\mathrm{d}\\left(\\frac{1}{2}L i^2\\right)$$\n  任意时段电源输出功 $A_{\\text{电源}} = Q_R + W_m$（一部分转化为电阻焦耳热，另一部分克服自感电动势做功储存为电感磁能 $\\frac{1}{2}L i^2$）。\n- **$RL$ 断电放电回路**：$i(t) = I_0 e^{-\\frac{R}{L}t}$，全过程总焦耳热 $\\int_0^\\infty i^2 R\\,\\mathrm{d}t = \\dfrac{1}{2}L I_0^2 = W_{m0}$（磁能 100% 转化为焦耳热）。\n- **$RC$ 串联接通直流电源 $\\varepsilon$（初电量为零）**（时间常数 $\\tau = RC$）：\n  $$q(t) = C\\varepsilon\\left(1 - e^{-\\frac{t}{RC}}\\right), \\qquad i(t) = \\frac{\\varepsilon}{R}e^{-\\frac{t}{RC}}$$\n  全充电过程（$0\\to\\infty$）：**电源做功 $A_{\\text{电源}} = C\\varepsilon^2$，电容器最终储能 $W_e = \\dfrac{1}{2}C\\varepsilon^2$，电阻总焦耳热 $Q_R = \\dfrac{1}{2}C\\varepsilon^2$**（恒为各占一半，与 $R$ 阻值无关！）。"
  },
  {
    "id": "fm-em-10",
    "subject": "em",
    "category": "交流电路复阻抗",
    "title": "简谐交流电路复阻抗与端电压相量法",
    "tags": [
      "交流电路",
      "复阻抗",
      "相量法",
      "感抗",
      "容抗",
      "并联谐振",
      "简谐形式"
    ],
    "content": "- **三大元件的复阻抗与电抗**（角频率 $\\omega = 2\\pi f$）：\n  $$\\tilde{Z}_R = R, \\qquad \\tilde{Z}_L = j\\omega L = j X_L \\ (X_L = \\omega L), \\qquad \\tilde{Z}_C = \\frac{1}{j\\omega C} = -j X_C \\ \\left(X_C = \\frac{1}{\\omega C}\\right)$$\n- **串并联法则与欧姆定律复数形式**：\n  - 串联：$\\tilde{Z} = \\sum \\tilde{Z}_k$；并联：$\\dfrac{1}{\\tilde{Z}} = \\tilde{Y} = \\sum \\dfrac{1}{\\tilde{Z}_k}$；\n  - 若 $\\tilde{Z} = |Z|e^{j\\varphi_Z} = R_{\\text{eq}} + j X_{\\text{eq}}$，则 $|Z| = \\sqrt{R_{\\text{eq}}^2 + X_{\\text{eq}}^2}$，阻抗角 $\\varphi_Z = \\operatorname{atan2}(X_{\\text{eq}}, R_{\\text{eq}})$。\n- **高频真题模型（$R, L$ 串联后与 $C$ 并联，已知 $i_R(t) = A\\cos(\\omega t + \\varphi_0)$）**：\n  1. 总复阻抗：$\\tilde{Z} = \\dfrac{(R+j\\omega L)\\cdot\\frac{1}{j\\omega C}}{R+j\\omega L+\\frac{1}{j\\omega C}} = \\dfrac{R + j\\omega[L(1-\\omega^2 LC) - R^2 C]}{(1-\\omega^2 LC)^2 + (\\omega RC)^2}$；\n  2. **端电压 $u(t)$ 防错要点**：$i_R(t)$ 是 $RL$ 支路电流，故 $\\tilde{U} = \\tilde{I}_R \\cdot \\tilde{Z}_{RL} = A\\sqrt{R^2+\\omega^2 L^2}\\,e^{j(\\varphi_0 + \\arctan\\frac{\\omega L}{R})}$，切勿误乘总阻抗 $\\tilde{Z}$！"
  },
  {
    "id": "fm-em-11",
    "subject": "em",
    "category": "默写麦克斯韦方程组",
    "title": "麦克斯韦方程组满分默写卡（积分+微分+本构，年年必考5分）",
    "tags": [
      "麦克斯韦方程组",
      "Maxwell",
      "位移电流",
      "全电流定律",
      "本构关系",
      "必考"
    ],
    "content": "- **积分形式**：\n  $$\\oiint_S \\mathbf{D}\\cdot\\mathrm{d}\\mathbf{S} = \\iiint_V \\rho_0\\,\\mathrm{d}V, \\qquad \\oint_L \\mathbf{E}\\cdot\\mathrm{d}\\mathbf{l} = -\\iint_S \\frac{\\partial\\mathbf{B}}{\\partial t}\\cdot\\mathrm{d}\\mathbf{S}$$\n  $$\\oiint_S \\mathbf{B}\\cdot\\mathrm{d}\\mathbf{S} = 0, \\qquad \\oint_L \\mathbf{H}\\cdot\\mathrm{d}\\mathbf{l} = \\iint_S \\left(\\mathbf{j}_0 + \\frac{\\partial\\mathbf{D}}{\\partial t}\\right)\\cdot\\mathrm{d}\\mathbf{S}$$\n- **微分形式**：\n  $$\\nabla\\cdot\\mathbf{D} = \\rho_0, \\qquad \\nabla\\times\\mathbf{E} = -\\frac{\\partial\\mathbf{B}}{\\partial t}, \\qquad \\nabla\\cdot\\mathbf{B} = 0, \\qquad \\nabla\\times\\mathbf{H} = \\mathbf{j}_0 + \\frac{\\partial\\mathbf{D}}{\\partial t}$$\n- **符号注释与线性各向同性介质本构方程**（默写加上稳拿满分）：\n  其中 $\\rho_0$ 为自由电荷体密度，$\\mathbf{j}_0$ 为传导电流密度，$\\mathbf{j}_d = \\dfrac{\\partial\\mathbf{D}}{\\partial t}$ 为位移电流密度；\n  $$\\mathbf{D} = \\varepsilon\\mathbf{E} = \\varepsilon_0\\varepsilon_r\\mathbf{E}, \\qquad \\mathbf{B} = \\mu\\mathbf{H} = \\mu_0\\mu_r\\mathbf{H}, \\qquad \\mathbf{j}_0 = \\sigma\\mathbf{E}$$"
  },
  {
    "id": "fm-em-12",
    "subject": "em",
    "category": "默写麦克斯韦方程组",
    "title": "电磁场分界面边值关系与坡印廷能流矢量",
    "tags": [
      "边值关系",
      "边界条件",
      "切向连续",
      "法向跃变",
      "电磁波",
      "光速"
    ],
    "content": "- **介质分界面四大边值关系**（法线 $\\hat{n}$ 由介质 $1$ 指向介质 $2$，界面自由面电荷 $\\sigma_0$，自由面电流 $\\mathbf{i}_0$）：\n  1. 法向 $\\mathbf{D}$：$D_{2n} - D_{1n} = \\sigma_0$（无自由面电荷时 **$D_{2n} = D_{1n}$**）；\n  2. 切向 $\\mathbf{E}$：**$E_{2t} = E_{1t}$**（恒连续）；\n  3. 法向 $\\mathbf{B}$：**$B_{2n} = B_{1n}$**（恒连续）；\n  4. 切向 $\\mathbf{H}$：$\\hat{n}\\times(\\mathbf{H}_2 - \\mathbf{H}_1) = \\mathbf{i}_0$（无自由面电流时 **$H_{2t} = H_{1t}$**）。\n- **电磁场总能量密度与电磁波速**：\n  $$w = \\frac{1}{2}(\\mathbf{D}\\cdot\\mathbf{E} + \\mathbf{B}\\cdot\\mathbf{H}), \\qquad \\mathbf{S} = \\mathbf{E}\\times\\mathbf{H}, \\qquad v = \\frac{1}{\\sqrt{\\varepsilon\\mu}} = \\frac{c}{\\sqrt{\\varepsilon_r\\mu_r}}, \\quad c = \\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}}$$"
  }
];
