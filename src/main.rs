
fn main() {
    // 数据类型
    let x1:u32 = 32;
    let x:usize = 32;

    let array = [1,2,3];

    let tuple = ('j',36, 'f');

    const THREE_AND_A_BIT: f32 = 3.4028236;

    println!("{}",THREE_AND_A_BIT);

    println!("{}、{}、{}、{}",tuple.1, array[0] ,x, x1);

    // let n1: i32 = 1;
    //
    // let n2 = &n1;
    // // println!("n1:{}, n2:{}",n1, n2);
    // println!("n1:{}, n2:{:p}",n1, n2);
    // println!("&n1:{:p}, &n2:{:p}",&n1, &n2);
    // println!("*n2:{}",*n2);

    // let mut s = String::from("hello");
    // let s2 = &s;
    // let s3 = &mut s;
    // s3.push_str(" world");
    // println!("{s2}");

}
