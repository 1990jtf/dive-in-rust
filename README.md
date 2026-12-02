# dive-in-rust

面向资深前端工程师（JS / Node / Vue / React）的 Rust 核心概念可视化学习仓库，配套《Rust程序设计（第2版）》（*Programming Rust, 2nd Edition*）。

## 快速打开可视化学习站点

纯原生 HTML / CSS / JS，无需构建步骤：

- **方式 1（直接双击）**：在 Finder 中直接打开 `visual-rust/index.html`
- **方式 2（本地静态服务）**：
  ```bash
  npx serve visual-rust
  # 或
  python3 -m http.server 8080 -d visual-rust
  ```

## 8 大核心概念导航

| 编号 | 交互可视化页面 | 配套《Rust程序设计（第2版）》 | 前端心智映射 |
| --- | --- | --- | --- |
| 01 | `visual-rust/01-stack-heap-memory.html` | 第 3 章（基本类型） | V8 堆 + GC vs 确定性栈帧 + RAII `Drop` |
| 02 | `visual-rust/02-ownership-move-copy.html` | 第 4 章（所有权与移动） | JS 引用共享坑 vs Move 所有权树 & `Rc` |
| 03 | `visual-rust/03-borrowing-references.html` | 第 5 章（引用） | React Immutable 约定 vs 编译期读写锁 |
| 04 | `visual-rust/04-lifetimes.html` | 第 5 章（引用的安全性） | JS 闭包 GC 续命 vs 几何区间包含证明 `'a` |
| 05 | `visual-rust/05-enums-option-result.html` | 第 7、10 章（错误与枚举） | TS 联合类型 + `throw` vs ADT + `Option`/`Result` |
| 06 | `visual-rust/06-traits-generics-dispatch.html` | 第 11 章（特型与泛型） | TS Interface + 原型链 vs 单态化 & `dyn` 胖指针 |
| 07 | `visual-rust/07-closures-iterators.html` | 第 14、15 章（闭包与迭代器） | JS 闭包/数组拷贝 vs 匿名 Struct + 惰性流水线 |
| 08 | `visual-rust/08-concurrency-async.html` | 第 19、20 章（并发与异步） | Node Event Loop + Promise vs `Send/Sync` + `Future` 状态机 |
