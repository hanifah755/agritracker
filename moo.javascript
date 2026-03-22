let products = JSON.parse(localStorage.getItem("products"))  || [];
let grandTotal = 0;
let productCount = 0;
products.forEach(item => {
    grandTotal += DataTransferItemList.total;
});

const form = document.getElementById("form");
const output = document.getElementById("output");
const tableBody = document.querySelector("#table tbody");
const summary = document.getElementById("summary");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let product = document.getElementById("product").value.trim();
    let price = parseFloat(document.getElementById("price").value);
    let quantity = parseInt(document.getElementById("quantity").value);

    if (product == "" || isNaN(price) || isNaN(quantity)) {
        output.innerHTML = "<p style='color:red;'>Please fill all fields correctly.</p>";
        return;
    }

    let total = price * quantity;
    let date = new Date().toLocaleString();

    let item = {product, price, quantity, total, date};
    products.push(item);

    localStorage.setItem("products", JSON.stringify(products));

    grandTotal += total;
    productCount++;

    displayTable();
    updateSummary();

    message.innerHTML = "Product added successfully";
    form.reset();
});

function displayTable() {
    tableBody.innerHTML = "";

    products.forEach((item, index) => {
        let row =`
        <tr>
        <td>$${item.product}</td>
        <td>${item.price}</td>
        <td>${item.quantity}</td>
        <td>${item.total.toFixed(2)}</td>
        <td>${item.date}</td>
        <td><button onclick="deleteItem9${index})"Delete</button></td>
        </tr>
        `;
        tableBody.innerHTML += row;
    });
}

function deleteItem(index) {
    grandTotal -= products[index].total;
    products.splice(index, 1);

    displayTable();
    updateSummary();

    localStorage.setItem("products", JSON.stringify(products));
}

function updateSummary() {
    let count = products.length;
    let average = count > 0 ? grandTotal / count : 0;

    summary.innerHTML =`
    <h3>Summary</h3>
    <p>Total Products: ${count}</p>
    <p>Grand Total: ${grandTotal.toFixed(2)}</p>
    <p>Average: ${average.toFixed(2)}</p>
    <p>You are managing your farm produce efficiently</p>
    <p> Your farm business is growing</p>

    `;
}

function clearAll(){
    products = [];
    grandTotal = 0;

    displayTable();
    updateSummary();

    message.innerHTML = 'All data cleared';

    localStorage.removeItem("products");
}

    let average = grandTotal / productCount;

    output.innerHTML = `
    <div class="result-box">
    <h3>Product Added</h3>
    <p><strong>${product}</strong></p>
       <p>Price: ${price}</p>
       <p>Quantity: ${quantity}</p>
       <p>Total: ${total.toFixed(2)}</p>
    </div>

    <td>
    <button onclick="deleteItem(${index})" class="delete-btn">
    <i class="fas fa-trash"></i>
    </button>
    </td>

       `;

       form.reset();



    