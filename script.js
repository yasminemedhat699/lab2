// 1
function capitalizeWords(str) {
    let words = str.split(" ");
    let result = [];
    for (let i = 0; i < words.length; i++) {
        result.push(words[i][0].toUpperCase() + words[i].slice(1));
    }
    return result.join(" ");
}

// 2
function mergeSortedArrays(arr1, arr2) {
    let result = [];
    let i = 0,
        j = 0;
    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) result.push(arr1[i++]);
        else result.push(arr2[j++]);
    }
    while (i < arr1.length) result.push(arr1[i++]);
    while (j < arr2.length) result.push(arr2[j++]);
    return result;
}

// 3
function sumOfSquares(arr) {
    return arr.reduce(function(total, num) {
        return total + (num * num);
    }, 0);
}

// 4
function filterArray(arr, callback) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i])) result.push(arr[i]);
    }
    return result;
}

// 5
function mapArray(arr, callback) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }
    return result;
}

// 6
function reduceArray(arr, callback, initial) {
    let result = initial;
    for (let i = 0; i < arr.length; i++) {
        result = callback(result, arr[i]);
    }
    return result;
}

// 7
function forEachArray(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        callback(arr[i]);
    }
}

// 8
function findMax(arr) {
    return Math.max(...arr);
}

// 9
function mergeObjects(obj1, obj2) {
    let result = {};
    for (let key in obj1) result[key] = obj1[key];
    for (let key in obj2) result[key] = obj2[key];
    return result;
}

// 10
function invertObject(obj) {
    let result = {};
    for (let key in obj) {
        result[obj[key]] = key;
    }
    return result;
}

// 11
function omitKeys(obj, keys) {
    let result = {};
    for (let key in obj) {
        if (!keys.includes(key)) result[key] = obj[key];
    }
    return result;
}

// 12
function pickKeys(obj, keys) {
    let result = {};
    for (let i = 0; i < keys.length; i++) {
        if (obj.hasOwnProperty(keys[i])) {
            result[keys[i]] = obj[keys[i]];
        }
    }
    return result;
}

// 13
function reverseArray(arr) {
    let result = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        result.push(arr[i]);
    }
    return result;
}

// 14
function countOccurrences(arr, value) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) count++;
    }
    return count;
}