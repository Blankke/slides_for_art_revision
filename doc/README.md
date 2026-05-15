# 结课论文

本目录用于存放《中外美术鉴赏》结课论文源码。

- `main.tex`：论文主文件，使用 `ctexart` 与 XeLaTeX 编译。
- `output/`：生成的 PDF 输出目录，不纳入 Git。

在本机可通过 WSL 编译：

```powershell
wsl.exe bash -lc "cd '/mnt/c/Users/Lenovo/Desktop/中外美术鉴赏/doc' && xelatex -interaction=nonstopmode main.tex && bibtex main && xelatex -interaction=nonstopmode main.tex && xelatex -interaction=nonstopmode main.tex && mkdir -p output && cp main.pdf output/botticelli-venus-paper.pdf"
```
