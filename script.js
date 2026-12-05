
let total = 0;

function addItem() {
    let item = document.getElementById("item").value;
    let price = parseFloat(document.getElementById("price").value);
    let quantity = parseInt(document.getElementById("quantity").value);

    if (item.trim() === "" || isNaN(price) ||
        isNaN(quantity) || price < 0 || quantity < 1) {
        alert("Please enter valid information.");
        return;
    }

    let subtotal = price * quantity;
    total += subtotal;

    let list = document.getElementById("shopping-list");
    let newItem = document.createElement("li");

    newItem.textContent = item + " - ₱" + subtotal.toFixed(2);

    list.appendChild(newItem);

    document.getElementById("total").textContent =
        total.toFixed(2);

    document.getElementById("item").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = "1";
}
