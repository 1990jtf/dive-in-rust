## 理解move


## 引用与借用
所有权 `ownership` 、装箱 `box` 和移动`move` 为在堆上进行安全编程提供了基础。
然而，仅支持移动的 API 使用起来可能不太方便。

例如，假设你想读取某些字符串两次：
![borrowing](../../assets/images/ownership/borrowing1.png)

在这个例子中，调用 `greet` 函数会将数据从 m1 和 m2 移动到 `greet` 的参数中。这两个字符串都会在 greet 结束时被丢弃，因此无法在 main 中使用。
如果我们像在操作 format!(..) 中那样尝试读取它们，那将是未定义行为。
因此，Rust 编译器会拒绝这个程序，并给出与上一节相同的错误:

```code
error[E0382]: borrow of moved value: `m1`
 --> test.rs:5:30
 (...rest of the error...)
```
这种移动行为非常不方便。程序经常需要多次使用同一个字符串。
另一种选择 greet 可以返回字符串的所有权：
![borrowing2](../../assets/images/ownership/borrowing2.png)

## 引用是没有"所有权"的指针 = 引用是非拥有型指针
引用是一种指针。（可以简单理解为：引用时变量的别名？）
下面的示例，它以更方便的方式重写了 greet 程序：
![borrowing3](../../assets/images/ownership/borrowing3.png)

## 参考资料
- [Rust 编程语言教程 with RustRover：引用和借用（上）](https://www.bilibili.com/video/BV1bVS4YXEE5/)