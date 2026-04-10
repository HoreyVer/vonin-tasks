/*Преобразовать массив в массив объектов { fullName, age, birthDate, position }.
Удалить лишние пробелы по краям (методы строк).
Возраст (age) должен быть числом.
    Дата рождения должна стать объектом Date.
    Фильтрация: Оставить только совершеннолетних (старше 18). Посчитать средний возраст оставшихся.
    Форматирование: Вывести итоговый список в формате: "Иванов И.
(разработчик), дата рождения: 15.03.1999". (Здесь нужно будет поработать с деструктуризацией, split для ФИО, методами массива и датами).*/

const dirtyData = [
    "  Иван Петров, 25, 1999-03-15, разработчик  ",
    "Anna Sidorova, 30, 1993-07-20,  аналитик",
    "Борис, 17, 2006-11-02, дизайнер", // Несовершеннолетний
    "Елена Воробей, 22, 2002-10-10,   " // Должность пустая
];

let data = [];

for (let i = 0; i < dirtyData.length; i++) {
    let arr = dirtyData[i].split(',');

    let obj = {
        fullName: arr[0].trim(),
        age: +arr[1].trim(),
        birthDate: new Date(arr[2].trim()),
        position: arr[3].trim()
    }
    data.push(obj)
}

let filteredData = data.filter(element => element.age >= 18);

let middleAge = Math.round(filteredData.reduce((accumulator, current) => accumulator + current.age, 0) / filteredData.length);

let result1 = filteredData.map(item => {
        [firstName, lastName] = item.fullName.split(' ');
        let fullName = lastName.trim() + " " + firstName.charAt(0) + '.';
        let position = item.position ? ` (${item.position})` : '';
        let date = item.birthDate.getDate() + "." + item.birthDate.getMonth() + 1 + "." + item.birthDate.getFullYear();
        return `${fullName}${position}, дата рождения: ${date}`
    }
)

/*--------------------------------------------------------------------------------------------------------------------------------------------*/
/*Создать функцию getCartDetails(cart, products), которая вернет новый массив для отображения корзины, где у каждого элемента будет:
    name (найти товар по id)
totalPrice (цена * количество)
available (достаточно ли inStock для этого количества)
Использовать деструктуризацию в параметрах функции-колбэка для map или filter.
    Посчитать итоговую сумму корзины (reduce).
(Дополнительно) Преобразовать массив товаров в Map (ключ - id, значение - товар) для быстрого поиска в функции getCartDetails. Это покажет преимущество Map перед массивом.
*/

const products = [
    {id: 1, name: 'Ноутбук', price: 1500, inStock: 5},
    {id: 2, name: 'Мышь', price: 25, inStock: 100},
    {id: 3, name: 'Коврик', price: 15, inStock: 0},
    {id: 4, name: 'Монитор', price: 500, inStock: 3},
];

let cart = [
    {productId: 1, quantity: 2},
    {productId: 4, quantity: 1},
    {productId: 3, quantity: 1}, // Этого товара нет в наличии!
];

let getCartDetails = (cart, products) => {
    let detail = [];

    for (let i = 0; i < cart.length; i++) {
        product = products.find(item => item.id === cart[i].productId);
        detail.push({
                name: product.name,
                totalPrice: cart[i].quantity * product.price,
                available: !!product.inStock,
            }
        );
    }
    return detail;
}

let result2 = getCartDetails(cart, products)

let coast = result2.reduce((accumulator, current) => accumulator + (current.available ? current.totalPrice : 0), 0)

let productsMap = new Map(products.map(obj => [obj.id, obj.name]));

/*--------------------------------------------------------------------------------------------------------------------------------------------*/

/*Очистить текст от знаков препинания и привести к нижнему регистру (методы строк).
Разбить на массив слов (метод split).
Set: Получить список уникальных слов (лексикон).
    Map: Подсчитать частоту использования каждого слова (сколько раз встречается).
Object.entries: Преобразовать полученный Map в массив вида [['привет', 2], ['мир', 1]] и отсортировать его по убыванию частоты.
    Деструктуризация: Вывести топ-3 самых частых слова в консоль, используя деструктуризацию в цикле.*/

const text = "Привет мир. Привет всем. Кто не работает, тот ест. А кто работает, тот ...";

let textLowerCaseReplaced = text.toLowerCase().replace(/[.,\/#!$%^&*;:{}=-_`~()]/g, "").trim()

let textArray = textLowerCaseReplaced.split(' ')

let textSet = [...new Set(textArray)]

let count = textSet.map(element => [element, textArray.filter(el => el === element).length]);

let countSorted = count.sort((a, b) => b[1] - a[1])

let [first, second, third] = countSorted;

/*--------------------------------------------------------------------------------------------------------------------------------------------*/
/*
JSON: Преобразовать массив visitors в JSON-строку для отправки на сервер (использовать JSON.stringify с заменой дат на toISOString).
Разобрать JSON: Представьте, что вы получили этот JSON с сервера. Нужно распарсить его обратно, превратив строки с датами
обратно в объекты Date (использовать JSON.parse с функцией reviver).
WeakMap: Почему мы использовали WeakMap для visitsCount? Что произойдет, если мы удалим объект ivan = null,
а сборщик мусора сработает? Будет ли запись в visitsCount мешать удалению? (Вопрос на понимание).
*/

let visitors = [];
let visitsCount = new WeakMap(); // Ключ - объект посетителя, значение - счетчик

function createVisitor(name) {
    let visitor = {name, visitedAt: new Date()};
    visitors.push(visitor);
    visitsCount.set(visitor, 1);
    return visitor;
}

// Добавим пару посетителей
let ivan = createVisitor('Иван');
let petr = createVisitor('Петр');


let visitorsJSON = JSON.stringify(visitors, function (key, value) {
    if (value instanceof Date) {
        return value.toISOString();
    }
    return value;
});

let visitorsJSONParse = JSON.parse(visitorsJSON, function (key, value) {
    if (key === 'visitedAt') return new Date(value);
    return value;
});

/*--------------------------------------------------------------------------------------------------------------------------------------------*/
/*Функции:
addTask(tasks, title, tags) - добавить задачу. (Spread-оператор, методы массивов, работа с датами).
getTasksByTag(tasks, tag) - вернуть массив задач с тегом, используя перебор объектов.
formatTasksToDisplay(tasks) - используя map и деструктуризацию, создать новый массив строк: "[X] Купить продукты (создано: 01.10.2023)", где [X] - галочка, если completed: true.
getStats(tasks) - используя reduce или Object.entries, вернуть объект статистики: { total: 2, completed: 1, pending: 1, tagsCount: { дом: 1, работа: 1, routine: 1 } }.
*/

let tasks = [
    {id: 1, title: 'Купить продукты', createdAt: '2023-10-01', completed: false, tags: ['дом', 'routine']},
    {id: 2, title: 'Сдать отчет', createdAt: '2023-10-02', completed: true, tags: ['работа']}
];


let addTask = (tasks, title, tags) => {
    let createdAt = new Date();
    return [...tasks,
        {
            id: tasks.length + 1,
            title: title,
            createdAt: createdAt.toISOString().slice(0, 10),
            completed: false,
            tags: tags,
        }]
}

tasks = addTask(tasks, 'title', ['дом', 'работа', 'routine']);


let getTasksByTag = (tasks, tag) => {
    return tasks.filter(task => task.tags.includes(tag));
}

let formatTasksToDisplay = (tasks) => {
    return tasks.map(task => {
        let x = task.completed ? "[X] " : "";
        return `${x}${task.title} (создано ${task.createdAt})`;
    });
}
/*
используя reduce или Object.entries, вернуть объект статистики: { total: 2, completed: 1, pending: 1, tagsCount: { дом: 1, работа: 1, routine: 1 } }
*/
let getStats = (tasks) => {
    let tagsCount = tasks.reduce((accumulator, current) => {
        return [...accumulator, current.tags];
    }, [])


    const count = [].concat(...tagsCount).reduce((acc, tag) => {
        acc[tag] = (acc[tag] || 0) + 1;
        return acc;
    }, {});

    return {
        total: tasks.length,
        completed: tasks.filter(task => task.completed).length,
        pending: tasks.filter(task => !task.completed).length,
        tagsCount:count,
    }
}

console.log(getStats(tasks))