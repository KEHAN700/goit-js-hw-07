const categoriesList = document.querySelector('#categories');
const items_length = categoriesList.querySelectorAll('.item').length;
const items = categoriesList.querySelectorAll('.item')
console.log(`Number of categories: ${items_length}`);

const itemsList = categoriesList.querySelectorAll('h2');

items.forEach(items => {
    const titleElement = items.querySelector('h2')
    const elements = items.querySelectorAll('ul li').length
    console.log(`Category: ${titleElement.textContent}`);
    console.log(`Elements: ${elements}`);


});