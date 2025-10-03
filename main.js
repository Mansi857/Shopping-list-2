// Get references to elements
const addButton = document.getElementById('addButton');
const itemInput = document.getElementById('itemInput');
const shoppingList = document.getElementById('shoppingList');

// Add button click event
addButton.addEventListener('click', () => {
  const itemText = itemInput.value.trim();
  if (itemText === '') return;

  addItemToList(itemText);
  itemInput.value = ''; // Clear input
});

// Function to add an item
function addItemToList(text) {
  const li = document.createElement('li');
  li.textContent = text;

  // Create delete button
  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Delete';
  deleteButton.style.marginLeft = '10px';

  // Add delete functionality
  deleteButton.addEventListener('click', () => {
    shoppingList.removeChild(li);
  });

  li.appendChild(deleteButton);
  shoppingList.appendChild(li);
}
