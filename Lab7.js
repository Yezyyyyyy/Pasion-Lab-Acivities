// Inventory Manager Object
const InventoryManager = {
  inventory: [
    { id: 1, name: "Laptop", price: 1200, stock: 10 },
    { id: 2, name: "Smartphone", price: 800, stock: 25 },
    { id: 3, name: "Headphones", price: 150, stock: 40 },
    { id: 4, name: "Keyboard", price: 70, stock: 30 },
    { id: 5, name: "Monitor", price: 300, stock: 15 }
  ],

  // Method to render table
  renderTable() {
    const tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = ""; // Clear current table body

    this.inventory.forEach(product => {
      const row = `
        <tr>
          <td>${product.id}</td>
          <td>${product.name}</td>
          <td>$${product.price.toFixed(2)}</td>
          <td>${product.stock}</td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  },

  // Method to add a new product
  addProduct(newProduct) {
    this.inventory.unshift(newProduct); // Add on top of the list
    this.renderTable();
  }
};

// Handle Form Submission
document.getElementById("productForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("productName").value;
  const price = parseFloat(document.getElementById("productPrice").value);
  const stock = parseInt(document.getElementById("productStock").value);

  const newProduct = {
    id: InventoryManager.inventory.length + 1,
    name: name,
    price: price,
    stock: stock
  };

  InventoryManager.addProduct(newProduct);

  // Reset form
  this.reset();
});

// Initial render
InventoryManager.renderTable();