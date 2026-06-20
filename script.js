//getElementById();
const title = document.getElementById('title');
console.log(title);
//querySelector();
const firstParagraph = document.querySelector('.text');
console.log(firstParagraph);
//querySelectorAll();
const allParagraphs = document.querySelectorAll('.text');
console.log(allParagraphs);

document.getElementById('heading').textContent = 'New Text';

document.getElementById('box').innerHTML = '<h3>This is HTML Content</h3>';

document.getElementById('heading').style.color = 'blue';
document.getElementById('heading').style.fontSize = '30px';

const newItem = document.createElement('li');
newItem.textContent = 'New List Item';
document.getElementById('list').appendChild(newItem);

const element = document.getElementById('removeMe');
element.remove();

document.getElementById('btn').addEventListener('click', function () {
  alert('Button Clicked!');
});

document.getElementById('nameInput').addEventListener('input', function () {
  console.log(this.value);
});

document.getElementById('myForm').addEventListener('submit', function (event) {
  event.preventDefault();
  console.log('Form Submitted');
});
