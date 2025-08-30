//1
function safeDivide(a, b) {
    try {
        if (b === 0) {
            throw new Error("Деление на ноль невозможно");
        }
        return a / b;
    } catch (error) {
        console.error("Ошибка:", error.message);
        return null; 
    }
}

console.log(safeDivide(10, 2)); 
console.log(safeDivide(8, 0));  
console.log(safeDivide(15, 3)); 

//2
function transformJSON(jsonString) {
    try {
        const obj = JSON.parse(jsonString); 
        return obj;
    } catch (error) {
        console.error("Ошибка парсинга JSON:", error.message);
        return null; 
    }
}

const validJSON = '{"name":"Alice","age":25}';
console.log(transformJSON(validJSON)); 

const invalidJSON = '{"name":"Alice", "age":25,'; 
console.log(transformJSON(invalidJSON));

//3
function checkAccess(age) {
    try {
        if (age < 18) {
            throw new Error("Доступ запрещен");
        }
        console.log("Доступ разрешен");
    } catch (error) {
        console.error("Ошибка:", error.message);
    }
}

checkAccess(20); 
checkAccess(15); 
