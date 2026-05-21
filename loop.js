for (let i = 1; i <= 5; i++) {
    console.log(i);
}

for (let i = 10; i >= 1; i--) {
    console.log(i);
}
for ( let i = 0; i <= 100; i+=3) {
    console.log(i);  
}
for ( let i = 1; i <= 10; i++) {
    if(i % 2 === 0) {
        console.log(i + "Even number");
    } else {
        console.log(i + "Odd number");
    }
}
for ( let i = 0; i <= 100; i++) {
    if (i % 3 == 0) {
        console.log(i + "-3t huvaagdah too");
    } 
}

for (let i = 1; i <= 4; i++) {
    for (let j = i+1; j <= 5; j++) {
        console.log(`i=${i}, j=${j}`);   //i heden udaa baina j davhar yvna
    }
}
for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <=10; j++) {
        console.log("1-iin hurd");
        
    }for (let ij = 1; ij <= 10; ij+=1) {
            console.log(`${i} * ${j} = ${ij}`); 
        }
}