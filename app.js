// lastIndexof - elementlarning indexini qaytaradi (oxiridan)
 console.log(fruits.lastIndexOf('Apple'));

// // includes - array ichida malum element bor yoki yoqligini tekshradi (boolean)
 console.log(fruits.includes('Apircot')); //false
 console.log(fruits.includes('Apple')); //true

// // find - shartni bajaruvchi birinchi elementni qaytaradi (boshidan)
 console.log(fruits.find(el => el == 'Orange'));

// // findLast - shartni bajaruvchi birinchi elementni qaytaradi (oxiridan)
 const array = [5, 12, 50, 130, 44];
 const found = array.findLast((element) => element > 45);
 console.log(found);