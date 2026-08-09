/**
 * Mencari string yang paling sering muncul dalam array.
 * Jika ada yang frekuensinya sama, kembalikan yang pertama muncul.
 *
 * @param {string[]} arr - array of string (tidak ada yang kosong, huruf kecil semua)
 * @returns {string} - string dengan frekuensi tertinggi
 */
function palingSering(arr) {
    const ngitung = {}; 

    for (let i = 0; i < arr.length; i++) {
        const item = arr[i];

        if (ngitung[item] === undefined) {
            ngitung[item] = 1;
        } else {
            ngitung[item] += 1;
        }
    }

    let itemTerbanyak = "";
    let jumlahTotal = 0;

    for (let i = 0; i < arr.length; i++) {
        const kata = arr[i];

        if (ngitung[kata] > jumlahTotal) {
            jumlahTotal = ngitung[kata];
            itemTerbanyak = kata;
        }
    }

    return itemTerbanyak;
}
// Test cases - tidak perlu diubah
// Test 1
const test1 = ["apel", "jeruk", "apel", "mangga", "jeruk", "apel"];
console.log("Test 1:", palingSering(test1));
// Expected: apel
// Test 2
const test2 = ["satu", "dua", "tiga", "dua", "satu"];
console.log("Test 2:", palingSering(test2));
// Expected: satu
// Test 3
const test3 = ["x"];
console.log("Test 3:", palingSering(test3));
// Expected: x
// Test 4
const test4 = ["a", "b", "c"];
console.log("Test 4:", palingSering(test4));
// Expected: a (semua 1x, a muncul pertama)
// Test 5
const test5 = ["kopi", "teh", "kopi", "teh", "susu", "kopi", "susu", "kopi"];
console.log("Test 5:", palingSering(test5));
// Expected: kopi (4x, terbanyak)
