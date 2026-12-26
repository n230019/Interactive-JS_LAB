// 1. VARIABLES AND SCOPE
// =================================

// Global variable
/*var collegeName = "My College";

// Block scope variable
let studentName = "Rishitha";

// Constant variable
const canteenName = "Campus Canteen";

// Function to demonstrate scope
function showScope() {

    var food = "Biryani";

    if (true) {
        let price = 150;
        const category = "Non-Veg";

        console.log("Food:", food);
        console.log("Price:", price);
        console.log("Category:", category);
    }

    console.log("College:", collegeName);
    console.log("Student:", studentName);
    console.log("Canteen:", canteenName);
}

// Button event
document.getElementById("scopeBtn").addEventListener("click", function() {

    showScope();

    alert("Variable scope example executed! Open Console to see the output.");

});
// 2. JAVASCRIPT FUNCTIONS
// =================================

// 1. Function Declaration
function greetStudent() {
    return "Welcome to Campus Canteen!";
}

document.getElementById("declarationBtn").addEventListener("click", function() {
    document.getElementById("functionOutput").innerHTML = greetStudent();
});


// 2. Function Expression
const addNumbers = function(a, b) {
    return a + b;
};

document.getElementById("expressionBtn").addEventListener("click", function() {
    let result = addNumbers(10, 20);
    document.getElementById("functionOutput").innerHTML = "Sum = " + result;
});


// 3. Arrow Function
const calculateBill = (price, quantity) => price * quantity;

document.getElementById("arrowBtn").addEventListener("click", function() {
    let result = calculateBill(80, 2);
    document.getElementById("functionOutput").innerHTML = "Total Bill = ₹" + result;
});


// 4. Anonymous Function
document.getElementById("anonymousBtn").addEventListener("click", function() {
    document.getElementById("functionOutput").innerHTML = "Hello! This is an Anonymous Function.";
});


// 5. IIFE
document.getElementById("iifeBtn").addEventListener("click", function() {

    (function() {
        document.getElementById("functionOutput").innerHTML = "IIFE executed immediately!";
    })();

});

// 3. JAVASCRIPT EVENTS
// =================================

// 1. Mouse Click Event
document.getElementById("eventBtn").addEventListener("click", function() {

    document.getElementById("eventOutput").innerHTML =
        "You clicked the button successfully!";

});


// 2. Keyboard Input Event
document.getElementById("searchDemo").addEventListener("input", function() {

    let enteredText = this.value;

    document.getElementById("eventOutput").innerHTML =
        "You entered: " + enteredText;

});


// 3. Keydown Event
document.getElementById("searchDemo").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        document.getElementById("eventOutput").innerHTML =
            "You pressed the Enter key!";

    }

});
// 4. JAVASCRIPT EVENT TRIGGERS
// =================================

// Normal event listener
function showMessage() {

    document.getElementById("triggerOutput").innerHTML =
        "Event listener executed successfully!";

}

// Adding event listener
document.getElementById("triggerBtn").addEventListener("click", showMessage);


// Removing event listener
document.getElementById("removeBtn").addEventListener("click", function() {

    document.getElementById("triggerBtn").removeEventListener("click", showMessage);

    document.getElementById("triggerOutput").innerHTML =
        "Event listener removed!";

});


// Programmatic click
document.getElementById("programmaticBtn").addEventListener("click", function() {

    document.getElementById("triggerBtn").click();

});


// Custom event
document.addEventListener("canteenEvent", function() {

    document.getElementById("triggerOutput").innerHTML =
        "Custom event executed successfully!";

});

document.getElementById("customBtn").addEventListener("click", function() {

    let myEvent = new CustomEvent("canteenEvent");

    document.dispatchEvent(myEvent);

});
// 5. JAVASCRIPT POPUP BOXES
// =================================

// 1. Alert Box
document.getElementById("alertBtn").addEventListener("click", function() {

    alert("Welcome to Campus Canteen!");

});


// 2. Confirm Box
document.getElementById("confirmBtn").addEventListener("click", function() {

    let choice = confirm("Do you want to place an order?");

    if (choice == true) {

        document.getElementById("popupOutput").innerHTML =
            "You confirmed your order!";

    } else {

        document.getElementById("popupOutput").innerHTML =
            "You cancelled your order.";

    }

});


// 3. Prompt Box
document.getElementById("promptBtn").addEventListener("click", function() {

    let customerName = prompt("Please enter your name:");

    if (customerName != null && customerName.trim() != "") {

        document.getElementById("popupOutput").innerHTML =
            "Welcome, " + customerName + "!";

    } else {

        document.getElementById("popupOutput").innerHTML =
            "You did not enter a name.";

    }

});
// 6. FOOD MENU AND SHOPPING CART
// =================================

// Food items
const foodItems = [
    { id: 1, name: "Veg Fried Rice", price: 60 },
    { id: 2, name: "Chicken Biryani", price: 120 },
    { id: 3, name: "Masala Dosa", price: 40 },
    { id: 4, name: "Sandwich", price: 60 },
    { id: 5, name: "Fresh Juice", price: 30 },
    { id: 6, name: "Bingo/Lays", price: 20 }
];

// Shopping cart
let cart = [];

// Display food menu
function displayFood() {

    let foodList = document.getElementById("foodList");

    foodList.innerHTML = "";

    foodItems.forEach(function(food) {

        foodList.innerHTML += `
            <div class="food-card">
                <h3>${food.name}</h3>
                <p>Price: ₹${food.price}</p>
                <button onclick="addToCart(${food.id})">
                    Add to Cart
                </button>
            </div>
        `;

    });

}

// Add food to cart
function addToCart(id) {

    let selectedFood = foodItems.find(function(food) {
        return food.id === id;
    });

    let existingItem = cart.find(function(item) {
        return item.id === id;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: selectedFood.id,
            name: selectedFood.name,
            price: selectedFood.price,
            quantity: 1
        });
    }

    displayCart();

}

// Remove food from cart
function removeFromCart(id) {

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    displayCart();

}

// Change quantity
function changeQuantity(id, amount) {

    let item = cart.find(function(food) {
        return food.id === id;
    });

    if (item) {
        item.quantity += amount;

        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
    }

    displayCart();

}

// Calculate discount using arrow function
const calculateDiscount = (amount) =>
    amount >= 300 ? amount * 0.10 : 0;

// Display cart and calculate bill
function displayCart() {

    let cartItems = document.getElementById("cartItems");

    let subtotal = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    } else {

        cartItems.innerHTML = "";

        cart.forEach(function(item) {

            let itemTotal = item.price * item.quantity;

            subtotal += itemTotal;

            cartItems.innerHTML += `
                <div class="food-card">
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>
                    <p>Quantity: ${item.quantity}</p>
                    <p>Total: ₹${itemTotal}</p>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                    <button onclick="changeQuantity(${item.id}, -1)">-</button>

                    <button onclick="removeFromCart(${item.id})">
                        Remove
                    </button>
                </div>
            `;

        });

    }

    let discount = calculateDiscount(subtotal);

    let gst = (subtotal - discount) * 0.05;

    let finalTotal = subtotal - discount + gst;

    document.getElementById("subtotal").innerHTML =
        subtotal.toFixed(2);

    document.getElementById("discount").innerHTML =
        discount.toFixed(2);

    document.getElementById("gst").innerHTML =
        gst.toFixed(2);

    document.getElementById("finalTotal").innerHTML =
        finalTotal.toFixed(2);

}

// Place order
document.getElementById("placeOrderBtn").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    let choice = confirm("Do you want to confirm your order?");

    if (choice) {

        let customerName = prompt("Enter your name:");

        if (customerName === null || customerName.trim() === "") {
            alert("Order cancelled. Please enter your name.");
            return;
        }

        alert(
            "Thank you, " + customerName +
            "! Your order has been placed successfully."
        );

        cart = [];

        displayCart();

    } else {

        alert("You cancelled your order.");

    }

});

// Initially display menu
displayFood();
displayCart();*/


document.addEventListener("DOMContentLoaded", function () {

    // 1. VARIABLES AND SCOPE
    document.getElementById("scopeBtn").addEventListener("click", function () {

        let food = "Burger";
        const price = 80;

        if (true) {
            let message = "Welcome to Campus Canteen!";
            document.getElementById("scopeOutput").innerHTML =
                message + "<br>Food: " + food +
                "<br>Price: ₹" + price;
        }
    });
});

    // 2. FUNCTIONS

    // Function Declaration
    document.getElementById("declarationBtn").addEventListener("click", function () {

        function add(a, b) {
            return a + b;
        }

        document.getElementById("functionOutput").innerHTML =
            "Function Declaration Output: " + add(5, 3);
    });


    // Function Expression
    document.getElementById("expressionBtn").addEventListener("click", function () {

        const multiply = function(a, b) {
            return a * b;
        };

        document.getElementById("functionOutput").innerHTML =
            "Function Expression Output: " + multiply(4, 3);
    });


    // Arrow Function
    document.getElementById("arrowBtn").addEventListener("click", function () {

        const greet = (name) => {
            return "Hello " + name;
        };

        document.getElementById("functionOutput").innerHTML =
            "Arrow Function Output: " + greet("Foodies");
    });


    // Anonymous Function
    document.getElementById("anonymousBtn").addEventListener("click", function () {

        setTimeout(function() {
            document.getElementById("functionOutput").innerHTML =
                "Anonymous Function Output: Your order is ready!";
        }, 1000);

    });


    // IIFE
    document.getElementById("iifeBtn").addEventListener("click", function () {

        (function() {
            document.getElementById("functionOutput").innerHTML =
                "IIFE Output: Welcome to Campus Canteen!";
        })();

    });


    // 3. JAVASCRIPT EVENTS

    document.getElementById("eventBtn").addEventListener("click", function () {

        document.getElementById("eventOutput").innerHTML =
            "Output: Button click event successfully executed!";
    });


    document.getElementById("searchDemo").addEventListener("input", function () {

        let value = this.value;

        document.getElementById("eventOutput").innerHTML =
            "Input Event Output: " + value;
    });


    // 4. EVENT TRIGGERS

    let triggerButton = document.getElementById("triggerBtn");
    let triggerOutput = document.getElementById("triggerOutput");

    function clickHandler() {
        triggerOutput.innerHTML =
            "Output: Click event triggered successfully!";
    }

    triggerButton.addEventListener("click", clickHandler);


    // Remove Event Listener
    document.getElementById("removeBtn").addEventListener("click", function () {

        triggerButton.removeEventListener("click", clickHandler);

        triggerOutput.innerHTML =
            "Output: Event listener removed successfully!";
    });


    // Programmatic Click
    document.getElementById("programmaticBtn").addEventListener("click", function () {

        triggerButton.click();

        if (triggerButton.dataset.removed === "true") {
            triggerOutput.innerHTML =
                "Output: Programmatic click executed, but the original listener was removed.";
        }
    });


    // Custom Event
    triggerButton.addEventListener("canteenEvent", function () {

        triggerOutput.innerHTML =
            "Output: Custom event received successfully!";
    });

    document.getElementById("customBtn").addEventListener("click", function () {

        triggerButton.dispatchEvent(new Event("canteenEvent"));
    });

    // Track removal of listener
    document.getElementById("removeBtn").addEventListener("click", function () {
        triggerButton.dataset.removed = "true";
    });


    // 5. POPUP BOXES

    // Alert Box
    document.getElementById("alertBtn").addEventListener("click", function () {

        alert("Welcome to Campus Canteen!");

        document.getElementById("popupOutput").innerHTML =
            "Output: Alert box displayed successfully!";
    });


    // Confirm Box
    document.getElementById("confirmBtn").addEventListener("click", function () {

        let result = confirm("Do you want to confirm your order?");

        if (result) {
            document.getElementById("popupOutput").innerHTML =
                "Output: You confirmed your order!";
        }
        else {
            document.getElementById("popupOutput").innerHTML =
                "Output: You cancelled your order!";
        }
    });


    // Prompt Box
    document.getElementById("promptBtn").addEventListener("click", function () {

        let name = prompt("Enter your name:");

        if (name === null) {
            document.getElementById("popupOutput").innerHTML =
                "Output: Name entry cancelled!";
        }
        else if (name.trim() === "") {
            document.getElementById("popupOutput").innerHTML =
                "Output: Please enter your name!";
        }
        else {
            document.getElementById("popupOutput").innerHTML =
                "Output: Welcome " + name + "!";
        }
    });


    // 6. FOOD MENU AND SHOPPING CART

    /*let foods = [
        { name: "Burger", price: 60 },
        { name: "Veg Fried Rice", price: 80 },
        { name: "Chicken Biryani", price: 150 },
        { name: "Sandwich", price: 50 },
        { name: "Juice", price: 40 }
    ];

    let cart = [];

    let foodList = document.getElementById("foodList");

    // Display Food Items
   foods.forEach(function(food, index) {

    let item = document.createElement("div");

    item.className = "food-card";

    item.innerHTML = `
        <h3>${food.name}</h3>

        <p>Price: ₹${food.price}</p>

        <button type="button">Add to Cart</button>
    `;

    item.querySelector("button").addEventListener("click", function() {

        cart.push(foods[index]);

        updateCart();

    });

    foodList.appendChild(item);

});



    // Update Shopping Cart
    function updateCart() {

        let subtotal = 0;

        let cartItems = document.getElementById("cartItems");

        if (cart.length === 0) {

            cartItems.innerHTML = "Your cart is empty.";

        }
        else {

            let output = "";

            cart.forEach(function(item) {

                output += item.name + " - ₹" + item.price + "<br>";

                subtotal += item.price;
            });

            cartItems.innerHTML = output;
        }

        let discount = subtotal * 0.10;

        let gst = (subtotal - discount) * 0.05;

        let finalTotal = subtotal - discount + gst;

        document.getElementById("subtotal").innerHTML =
            subtotal.toFixed(2);

        document.getElementById("discount").innerHTML =
            discount.toFixed(2);

        document.getElementById("gst").innerHTML =
            gst.toFixed(2);

        document.getElementById("finalTotal").innerHTML =
            finalTotal.toFixed(2);
    }

    // PLACE ORDER WITH POPUP BOXES

document.getElementById("placeOrderBtn").addEventListener("click", function() {

    // Check whether cart is empty
    if (cart.length === 0) {

        alert("Your shopping cart is empty! Please add food items.");

        document.getElementById("orderOutput").innerHTML =
            "Please add food items before placing your order.";

        return;
    }

    // Calculate total
    let subtotal = 0;

    cart.forEach(function(item) {
        subtotal += item.price;
    });

    let discount = subtotal * 0.10;

    let gst = (subtotal - discount) * 0.05;

    let finalTotal = subtotal - discount + gst;

    // First Popup: Order Summary
    alert(
        "YOUR ORDER SUMMARY\n\n" +
        "Total Items: " + cart.length +
        "\nSubtotal: ₹" + subtotal.toFixed(2) +
        "\nDiscount: ₹" + discount.toFixed(2) +
        "\nGST: ₹" + gst.toFixed(2) +
        "\nFinal Total: ₹" + finalTotal.toFixed(2)
    );

    // Second Popup: Confirmation
    let confirmation = confirm(
        "Do you want to confirm your order?"
    );

    if (confirmation) {

        // Third Popup: Customer Name
        let customerName = prompt(
            "Please enter your name:"
        );

        if (customerName === null) {

            alert("Order cancelled. You can try again.");

            document.getElementById("orderOutput").innerHTML =
                "Order was not placed.";

        }
        else if (customerName.trim() === "") {

            alert("Please enter a valid customer name.");

            document.getElementById("orderOutput").innerHTML =
                "Customer name is required.";

        }
        else {

            // Final Success Popup
            alert(
                "ORDER PLACED SUCCESSFULLY!\n\n" +
                "Thank you, " + customerName + "!\n" +
                "Your food will be prepared soon."
            );

            document.getElementById("orderOutput").innerHTML =
                "<strong>Order placed successfully!</strong><br>" +
                "Customer: " + customerName +
                "<br>Final Amount: ₹" + finalTotal.toFixed(2);

            // Clear cart after successful order
            cart = [];

            updateCart();
        }

    }
    else {

        alert("You cancelled your order.");

        document.getElementById("orderOutput").innerHTML =
            "Order confirmation cancelled.";

    }

});*/
// Food Items
let foods = [
    { name: "Burger", price: 60 },
    { name: "Veg Fried Rice", price: 80 },
    { name: "Chicken Biryani", price: 150 },
    { name: "Sandwich", price: 50 },
    { name: "Juice", price: 40 }
];

let cart = [];

let foodList = document.getElementById("foodList");


// Display Food Items
foods.forEach(function(food, index) {

    let item = document.createElement("div");

    item.className = "food-card";

    item.innerHTML = `
        <h3>${food.name}</h3>

        <p>Price: ₹${food.price}</p>

        <button type="button">Add to Cart</button>
    `;

    item.querySelector("button").addEventListener("click", function() {

        // Check whether item already exists in cart
        let existingItem = cart.find(function(cartItem) {
            return cartItem.name === food.name;
        });

        if (existingItem) {

            existingItem.quantity++;

        }
        else {

            cart.push({
                name: food.name,
                price: food.price,
                quantity: 1
            });

        }

        updateCart();

    });

    foodList.appendChild(item);

});


// Update Shopping Cart
function updateCart() {

    let subtotal = 0;

    let cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {

        cartItems.innerHTML = "Your cart is empty.";

    }
    else {

        let output = "";

        cart.forEach(function(item, index) {

            let itemTotal = item.price * item.quantity;

            subtotal += itemTotal;

            output += `
                <div class="cart-card">
                    <div class=cart-details>
                    <h3>${item.name}</h3>
                    <div>
                    <p>Price: ₹${item.price}</p>

                    <p>Quantity: ${item.quantity}</p>

                    <p>Item Total: ₹${itemTotal.toFixed(2)}</p>
                    </div>
                    <div class="cart-button">
                    <button type="button"
                    onclick="changeQuantity(${index}, -1)">-</button>

                    <button type="button"
                    onclick="changeQuantity(${index}, 1)">+</button>

                    <button type="button"
                    onclick="removeItem(${index})">Remove</button>
                    </div>
                  </div>
                </div>    
            `;

        });

        cartItems.innerHTML = output;

    }


    // Calculate Discount, GST and Final Total
    let discount = subtotal * 0.10;

    let gst = (subtotal - discount) * 0.05;

    let finalTotal = subtotal - discount + gst;


    document.getElementById("subtotal").innerHTML =
        subtotal.toFixed(2);

    document.getElementById("discount").innerHTML =
        discount.toFixed(2);

    document.getElementById("gst").innerHTML =
        gst.toFixed(2);

    document.getElementById("finalTotal").innerHTML =
        finalTotal.toFixed(2);

}


// Change Quantity
function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}


// Remove Item from Cart
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// PLACE ORDER WITH POPUP BOXES
document.getElementById("placeOrderBtn").addEventListener("click", function() {


    // Check whether cart is empty
    if (cart.length === 0) {

        alert("Your shopping cart is empty! Please add food items.");

        document.getElementById("orderOutput").innerHTML =
            "Please add food items before placing your order.";

        return;

    }


    // Calculate Total
    let subtotal = 0;

    let totalItems = 0;

    cart.forEach(function(item) {

        subtotal += item.price * item.quantity;

        totalItems += item.quantity;

    });


    let discount = subtotal * 0.10;

    let gst = (subtotal - discount) * 0.05;

    let finalTotal = subtotal - discount + gst;


    // First Popup: Order Summary
    alert(
        "YOUR ORDER SUMMARY\n\n" +
        "Total Items: " + totalItems +
        "\nSubtotal: ₹" + subtotal.toFixed(2) +
        "\nDiscount: ₹" + discount.toFixed(2) +
        "\nGST: ₹" + gst.toFixed(2) +
        "\nFinal Total: ₹" + finalTotal.toFixed(2)
    );


    // Second Popup: Confirmation
    let confirmation = confirm(
        "Do you want to confirm your order?"
    );


    if (confirmation) {


        // Third Popup: Customer Name
        let customerName = prompt(
            "Please enter your name:"
        );


        if (customerName === null) {

            alert("Order cancelled. You can try again.");

            document.getElementById("orderOutput").innerHTML =
                "Order was not placed.";

        }

        else if (customerName.trim() === "") {

            alert("Please enter a valid customer name.");

            document.getElementById("orderOutput").innerHTML =
                "Customer name is required.";

        }

        else {


            // Final Success Popup
            alert(
                "ORDER PLACED SUCCESSFULLY!\n\n" +
                "Thank you, " + customerName + "!\n" +
                "Your food will be prepared soon."
            );


            document.getElementById("orderOutput").innerHTML =
                "<strong>Order placed successfully!</strong><br>" +
                "Customer: " + customerName +
                "<br>Final Amount: ₹" + finalTotal.toFixed(2);


            // Clear Cart After Successful Order
            cart = [];

            updateCart();

        }

    }

    else {

        alert("You cancelled your order.");

        document.getElementById("orderOutput").innerHTML =
            "Order confirmation cancelled.";

    }

});





