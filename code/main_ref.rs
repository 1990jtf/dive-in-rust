use std;
use String;
fn main() {
    let m1:String = String::from("hello");
    let m2:String = String::from("world");
    greet(m1, m2);
    // m1,m2的所有权moved
    // Tips：为什么println 没有错误提示？
    // println!("{}, {}",m1, m2);
    let s = format!("{}-{}",m1,m2); // Error: m1 and m2 are moved
}

fn greet(g1:String, g2:String) {
    println!("{}, {}!", g1, g2);
}