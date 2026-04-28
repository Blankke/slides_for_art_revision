# Botticelli Venus Slidev

这是《中外美术鉴赏》课程汇报的 Slidev 工程，主题为“从波提切利的神话四杰作看维纳斯意象：以《维纳斯的诞生》为中心”。

## 本机环境

本项目已按当前机器验证过：

- Node.js: `v24.13.0`
- npm: `11.6.2`
- Slidev: `52.14.2`
- Playwright: `1.59.1`

## 目录结构

```text
.
├─ src/
│  ├─ slides.md          # Slidev 入口
│  ├─ style.css          # Slidev 自定义样式
│  └─ public/images/     # 课堂演示图片，运行时映射为 /images/...
├─ notes/
│  ├─ report-outline.md  # 汇报逻辑与节奏
│  └─ speaker-notes.md   # 逐页讲稿
├─ references/
│  └─ ocr/               # 《人工少女》相关 OCR 摘录与截图来源
├─ scripts/
│  ├─ build-slides.mjs   # 稳定构建静态站点的脚本
│  └─ export-slides.mjs  # 稳定导出 PDF/PPTX 的脚本
├─ doc/                  # 结课论文 LaTeX 工程
├─ exports/              # 导出产物与旧版成稿，不纳入 Git
├─ package.json
└─ package-lock.json
```

## 常用命令

首次在新环境使用：

```powershell
npm ci
```

本地预览：

```powershell
npm run dev
```

构建静态站点：

```powershell
npm run build
```

导出 PDF 和 PPTX：

```powershell
npm run export
```

只导出 PDF：

```powershell
npm run export:pdf
```

只导出 PPTX：

```powershell
npm run export:pptx
```

导出结果会生成到：

- `exports/botticelli-venus.pdf`
- `exports/botticelli-venus.pptx`

说明：Slidev 在当前环境下直接 `slidev export` 曾生成 1 页的异常 PDF；现在的脚本对 PDF 使用 `--per-slide --wait 1000`，并提前创建 `exports/`，可以避开根目录杂乱和空目录导致的失败。

## 结课论文

论文源码在 `doc/main.tex`。本机 Windows 环境没有直接安装 `xelatex`，但 WSL 中可用 XeLaTeX：

```powershell
wsl.exe bash -lc "cd '/mnt/c/Users/Lenovo/Desktop/中外美术鉴赏/doc' && xelatex -interaction=nonstopmode main.tex && xelatex -interaction=nonstopmode main.tex && mkdir -p output && cp main.pdf output/botticelli-venus-paper.pdf"
```

论文 PDF 会生成到：

- `doc/output/botticelli-venus-paper.pdf`

## 清理策略

- `node_modules/`、`dist/`、`exports/` 都是可再生成内容，已加入 `.gitignore`。
- `doc/output/` 和 LaTeX 辅助文件是可再生成内容，不纳入 Git。
- 根目录不再保存临时截图、临时导出 PDF 或旧版成稿。
- 旧版 `波提切利-维纳斯汇报-修订版3.pdf/.pptx` 已移入 `exports/legacy/`，作为本机备份保留但不进入 Git。
