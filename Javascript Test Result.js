/**
 * Direction:
 * Find maximum number of words from given sentences.
 *
 * Expected:
 * 23
 */
const sentences = [
  'Mauris ultricies sed sapien eget malesuada. Suspendisse et aliquet odio, id ultrices erat. Praesent vehicula erat nulla. Aliquam a lorem urna. Donec.',
  'Duis at tellus et ex bibendum pellentesque sed in nibh. Sed aliquet, diam id mollis facilisis, massa metus accumsan elit, at mattis magna.',
  'Sed non nibh quam. Pellentesque eget ultrices diam. Aliquam diam justo, consectetur ac dui lobortis, vestibulum bibendum lorem. Sed porta pulvinar.',
];

function result(sentences) {
  // Soal:
    // Diberikan array berisi 3 kalimat
    // Diminta untuk mencari kalimat dengan jumlah kata terbanyak, kemudian hitung jumlah kata di kalimat tersebut
  
    //Langkah pengerjaan:
    // Hitung jumlah kata pada masing-masing kalimat
    const wordCounts = sentences.map(sentence => sentence.split(' ').length);
                        // Ini berfungsi untuk menghitung tiap kalimat dari array yang ada
                        // Parameter pemisahan kata adalah spasi (' ')
                        // Kata-kata perlu dipisah berdasarkan paramater tersebut sehingga dapat dihitung jumlahnya berapa.

    // Didapatkan output berupa jumlah kata pada masing-masing kalimat
    // Gunakan fungsi math max untuk membandingkan output tersebut, sehingga didapat jumlah kata terbanyak
    return Math.max(...wordCounts);
                        // Fungsi ini membandingkan jumlah kata pada masing-masing kalimat
                        // Kemudian me-return nilai yang paling besar (max)
}

console.log(result(sentences));