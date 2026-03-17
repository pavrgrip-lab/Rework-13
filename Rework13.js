localStorage.setItem("num",5)
console.log(localStorage.getItem("num")) //преобразовывает всегда в строку 


let a = [1,2,3]
localStorage.setItem("array", a)

let b = localStorage.getItem("array")
console.log(b)
console.log(b[2])
console.log(typeof b) // доказательство преобразования в строку 

let c = {a:1, b:2 , c:3}
localStorage.setItem("obj",JSON.stringify(c))
let d = localStorage.getItem("obj")
d = JSON.parse(d)
console.log(d)
console.log(d[2])
console.log(typeof d)

//localStorage.clear() для очистки локального хранилища 
//local.Storage.remove() для удаления отдельного элемента локального хранилища 
// Касательно Postman 
// get получение данных от API // Put изменение данных .. Post добавление нового пользователя или данных .. delete удаление данных 
//Json не понимает данные с одинарными ковычками .. числа пишуться без доп симовлов 
// body > raw > изменение данных пользователя в json формате
// 100 - 199 - Информационне ответы 
// 400 - 499  - Сервер работает но данный  путь страницы не найден 
// 200 - 299 - успешнвй ответ от сервера
// 500 - 599 - ошибки сервера  