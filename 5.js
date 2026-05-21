// let mood = "happy";
// console.log("utga0", mood);

// mood = "sad";
// console.log("utga1", mood);

// let pi = 3.14;
// pi = 3.1492;

// console.log(pi);

// const name = "Bayanmunkh";
// let age = 25;
// const birthday = 2001;

// const todaysTask = "Javascript";
// const schoolname = "Pinecone academy";
// let waterintake = "2L"
// console.log("Minii ner", name, "minii nas", age, "Minii tursun on sar", birthday, "Unuudriin hicheel", todaysTask, "School name", schoolname, "Usnii hereglee", waterintake,);

// && and
// || or

// let a = 5;

// if (a / 2 == a && a == 5) {
//   console.log("unen");
// } else {
//   console.log("hudal");
// }

// console.log(5 * 10);
// console.log(5 + 10);
// console.log(5 - 10);
// console.log(5 / 10);
// console.log(7 % 4);

// let a = 19;
// console.log(a % 2 == 0);

// 1. Өгөгдсөн тоо нь 5-д хуваагддаг үгүйг шалгана уу.

let a = 10;
if (a % 5 == 0) {
  console.log("5 t huwaagddag");
} else {
  console.log("5t huwaagdahgvi");
}

// 2. Өгөгдсөн үсгийг шалгаад эгшиг бол "vowel" , гийгүүлэгч бол "consonant" гэж хэвлэнэ үү .

let x = "b"  ;
if (x == 'a' || x =='e' || x =='u' || x =='i'|| x =='o') {
    console.log("vowel");
    
} else {
    console.log("consonant");
}


// 3. Өгөгдсөн тоо 1-ээс 100-н хооронд байвал "include" , байхгүй бол "exclude" гэж хэвлэнэ үү .

let z = 1011;
if( z > 1 && z < 100) {
    console.log("include");
    
} else {
    console.log("exclude");
    
}

// 4. 3 тооноос хамгийн ихийг нь олж хэвлэнэ үү .

let q = 5, w = 10, e = 20;
if(q>=w && q>=e) {
    console.log("q is the largest number");
    
} else if (w>=q && w>=e) {
    console.log("w is the largest number");
} else {
    console.log("e is the largest number");
    
}

// 5. Өгөгдсөн жил нь Олимпийн жил мөн бишийг шалгаад хэвлэнэ үү .

let r = 2016;
if (r % 4 == 0) {
    console.log("Olympic year");
    
} else {
    console.log("Not Olympic year");
    
}

// 6. Check the given number is not a prime number .

let t = 2;
if (t % 2 == 0 || t % 3 == 0) {
    console.log("not prime number");
    
} else if (t == 2 || t == 3) {
    console.log("prime number");
    
} else {
    console.log("prime number");
    
}

// 7. Өгөгдсөн тоог анхны тоо мөн бишийг шалгана уу . (1 болон өөртөө хуваагддаг тоог анхны тоо гэнэ)
// example :
// number = 2 // true
// number = 15 // false

let y = 15;
if (y % 1 == 0 && y % y == 0 && y % 2 == 1 && y % 3 == 1 || y % 3 == 2) {
    console.log("true");
    
} else {
    console.log("false");
    
}

// 8. Өгөгдсөн сурагчийн дүнг A , B , C , D , F бүлэгт ангилж хэвлэнэ үү .
//    80-100, A
//    70-89, B
//    60-69, C
//    50-59, D
//    0-49, F

let u = 15;
if (u >= 80 || u <= 100) {
    console.log("A");
} else if (u >= 70 || u <= 89) {
    console.log("B");
} else if (u >= 60 || u <= 69) {
    console.log("C");
} else if (u >= 50 || u <= 59) {
    console.log("D");
} else if (u >= 0 || u <= 49) {
    console.log("F");
}

// 9. Өгөгдсөн сарыг шалгаад тохирох улирлыг хэвлэнэ үү .
// for example : month = November / Autumn

// 10. Яг одоогийн цагийг шалган өглөө бол "Good morning", өдөр бол "Good afternoon", орой бол "Good evening" гэж хэвлэнэ үү .

// 11. Цаг агаарын температур болон "sunny" эсвэл "rainy" гэж өгөгдөх ба бороотой бол "Don't forget your umbrella!" , нартай бол температур нь 30-аас их бол "It's a hot day!" , 20-30 градус бол "It's a warm day" , 20-оос бага бол "It's a bit cool today" гэж хэвлэнэ үү .
// for example : weather = "sunny" temperature = 25 / It's a warm day.


