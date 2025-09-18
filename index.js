// function foreach(arr, callback) {
//   let resultArray = [];

//   for (let i = 0; i < arr.length; i++) {
//     let transformedValue = callback(arr[i]);
//     resultArray[i] = transformedValue;
//   }

//   return resultArray;
// }

// //Test 1
// let result = foreach([1,2,3,4,5], function(num) { return num * 2; });
// console.log(result);

// //Test 2
// result = foreach([1,2,3,"v88","training"], function(val) {
//   return (typeof val === 'number') ? 0 : val;
// });
// console.log(result);

// //Test 3
// result = foreach([1,2,3,"hello"], function(val) { return typeof(val); });
// console.log(result); 



// // FILTER
// function filter(arr, callback) {
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (callback(arr[i])) {
//       result[result.length] = arr[i]; 
//     }
//   }

//   return result;
// }

// function reject(arr, callback) {
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (!callback(arr[i])) {
//       result[result.length] = arr[i]; 
//     }
//   }

//   return result;
// }


// // Test 1
// let result = filter([1, 2, 3, 4, 15], function (val) {
//   return val < 10;
// });
// console.log(result); 

// // Test 2
// result = filter([1, 2, 3, 4, 15], function (val) {
//   return val < 3;
// });
// console.log(result); 

// // Reject test cases

// // Test 1
// result = reject([1, 2, 3, 4, 15], function (val) {
//   return val < 10;
// });
// console.log(result); 

// // Test 2
// result = reject([1, 2, 3, 4, 15], function (val) {
//   return val < 3;
// });
// console.log(result); 
