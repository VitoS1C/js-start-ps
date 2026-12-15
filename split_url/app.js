/*
    Дан произвольный url вида -<https://purpleschool.ru/course/javascript>
    Нужно сделать функцию, которая выводит в консоль:
        • Протокол (https)
        • Доменное имя (purpleschool.ru)
        • Путь внутри сайта (/course/javascript)

 */

const url = 'https://purpleschool.ru/course/javascript';

function getUrlParts(url) {
    const splitSymbol = '/';
    const [protocol, _, host, ...path] = url.split(splitSymbol);

    if (protocol.includes('https:') || protocol.includes('http:')) {
        console.log(`Протокол: ${protocol.split(':')[0]}`);
        console.log(`Доменное имя: ${host}`);
        console.log(`Путь внутри сайта: ${splitSymbol}${path.join(splitSymbol)}`);
    }
}

getUrlParts(url);
