use std::io::stdin;
use std::cmp::Ordering;
use rand;
fn main() {
    // 猜数游戏：随机生成一个1-100的数字
    let secret_number: u32 = rand::random_range(1..=100);
    println!("猜一个 1-100 的数字：");

    loop {
        // 可编辑的字符串
        let mut guess_number:String = String::new();
        println!("Input the number: ");
        // 错误处理
        stdin().read_line(&mut guess_number).expect("Failed to read line");
        // shadowing
        let guess_number: u32 = match guess_number.trim().parse() {
            Ok(n) => n,
            Err(_) => {
                println!("Please type a number!");
                // 继续循环吗？还是继续输入
                continue;
            }
        };
        println!("Input the number: {}", guess_number);
        // let mut guess_number:u32 = guess_number.trim().parse().expect("Please type a number!");
        match guess_number.cmp(&secret_number) {
            Ordering::Less => println!("Too small!"),
            Ordering::Greater => println!("Too big!"),
            Ordering::Equal => {
                println!("You win!");
                break;
            }
        }
    }
}
