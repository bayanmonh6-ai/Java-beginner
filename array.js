// const hobby = ["gaming", " basketball", " watching movie", " anime"];
// console.log("Minii hobby bol " + hobby);

//const fruits = [" apple", " watermelon", " banana", " orange", " kiwi", " mango"];
// console.log(fruits[2]);
// console.log(fruits[3], fruits[5]);
// console.log(fruits[4], fruits[5]);
// console.log(fruits.length);



//for (let i = 0; i <= fruits.length - 1; i++ ) {
    //console.log(fruits[i]);
//}

// const num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// // for (let i = 0; i <= num.length - 1; i++ ) {
// //     if (num[i] % 2 === 0) {
// //         console.log(num[i] + " is even number");
        
// //     } else {
// //         console.log(num[i] + " is odd number");
        
// //     }
// // }

// let odd = [];
// let oddIndex = 0;
// let even = [];
// let evenIndex = 0;

// for (let i = 0; i <= num.length - 1; i++) {
//     if (num[i] % 2 == 0) {
//         even[evenIndex] = num[i];
//         evenIndex++;
//     } else {
//         odd[oddIndex] = num[i];
//         oddIndex++;
//     }
// }

// console.log(odd, "odd numbers");
// console.log(even, "even numbers");

// 1. Өгөгдсөн Массивийн элэментүүдийг эсрэг дарааллаар буцаа
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let hooson = [];
for (let i = numbers.length - 1; i < numbers.length; i--) {
    hooson.push(numbers);
}
console.log(hooson);
// 2. Хөрш элэментүүдээсээ их буюу орой элэментүүдийн тоог буцаа
// 3. Өгөгдсөн массивийн бүх хосыг хэвлэ
// 4. Массив болон тоо өгөгдөв. Нийлбэр нь өгөгдсөн тоотой тэнцүү байдаг хосын тоог ол
// 5. Өгөгдсөн 2 массивийн огтлолцлыг ол
// 6. Өгөгдсөн массивийн сөрөг тоонуудыг зүүн талд нь байрлуул
// 7. Дараалсан тоонуудаас бүрдэх массив өгөгдөх байсан боловч 1 тоо нь дутуу байв. Тэр тоог ол


// 1. Өгөгдсөн массивын гишүүдийн нийлбэрийг ол. [12,98,80,80,76,27]
// 2. Өгөгдсөн массивын 0-ээс их элементүүдийн нийлбэрийг ол.[2,-2,-4,9,80,76,89]
// 3. Өгөгдсөн массивын хамгийн бага элементийг ол.[12,45,67,2,67,4,7]
// 4. Өгөгдсөн массивын хамгийн их элемент хэд дэх нь вэ? Хэрэв хамгийн их элементийн тоо 1-ээс олон бол бага дугаарыг нь хэвлэнэ.[12,1,25,67,87,90,98]

// function addnumbers(parameter1, parameter2) {
//     console.log(parameter1 * parameter2);
    
// }

// addnumbers (1, 2);
// addnumbers (3, 3);
// addnumbers (2, 5);

// function sum(parameter1, parameter2) {
//     return parameter1 + parameter2;
    
// }
// const result = sum(5, 10);
// const result2 = result + 5;
// console.log(result2);

// function priceOfProducts(product) {
//     if (product === "Apple") {
//         return 1500;
//     } else if (product === "Banana") {
//         return 1200;
//     } else if (product === "Orange") {
//         return 750;
//     } else {
//         return 0;
//     }
// }
// let priceOfApple = priceOfProducts("Apple");
// let priceOfBanana = priceOfProducts("Banana");
// let priceOfOrange = priceOfProducts("Orange");
// let priceOfGrape = priceOfProducts("Grape");

// console.log(priceOfApple);
// console.log(priceOfBanana);
// console.log(priceOfOrange);
// console.log(priceOfGrape);

// let numbers = [12, 98, 80, 76, 27, 7]

// function SumOfArray(x) {
//     let sum = 0;
//     for (let i=0; i < x.length; i++) {
//         sum= sum + x[i];
//     }
//     return sum;
// }
// const niilber = SumOfArray(numbers);
// console.log(niilber);

// let numbers = [12, 98, 80, 76, 27, 7]
// let numbers2 = [12, 98, 80, 76, 27, 72]
// let numbers3 = [12, 98, 80, 76, 27, 73]

// function SumOfArray(x) {
//     let sum = 0;
//     for (let i = 0; i < x.length; i++) {
//         sum = sum + x[i];
//     }
//     return sum;
// }
// const niilber = SumOfArray(numbers);
// const niilber2 = SumOfArray(numbers2);
// const niilber3 = SumOfArray(numbers3);

// let hoosonArr = [];
// hoosonArr.push(niilber);
// hoosonArr.push(niilber2);
// hoosonArr.push(niilber3);
// console.log(SumOfArray(hoosonArr));




