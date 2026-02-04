let arr = [100, 200, 300, 400];
for (let value of arr) {
    console.log(value);

}
for (let index in arr) {
    console.log(index);
}
let sum = 0;
for (let i = 0; i < arr.length; i++) {
    if (i % 2 == 0) {
        sum += arr[i];
    }
}
console.log("Tổng các phần tử ở vị trí index chẵn là:", sum);