const products = [
    { 
    	id: 1,
    	item: "JET 1", 
    	image: "i4.png", 
    	price: 20000 
    },
    { 
    	id: 2, 
    	item: "JET 2", 
    	image: "i5.png", 
    	price: 30000 
    },
    { 
    	id: 3, 
    	item: "JET 3", 
    	image: "i6.png", 
    	price: 50000 
    },
    { 
    	id: 4, 
    	item: "JET 4", 
    	image: "i7.png", 
    	price: 60000 
    },
    { 
    	id: 5, 
    	item: "JET 5", 
    	image: "i8.png", 
    	price: 60000 
    },
    { 
    	id: 6, 
    	item: "JET 6", 
    	image: "i9.png", 
    	price: 60000 
    },
    { 
    	id: 7, 
	    item: "JET 7", 
	    image: "i4.png", 
	    price: 60000 
	},
    { 
    	id: 8, 
	    item: "JET 8", 
	    image: "i5.png", 
	    price: 60000 
	}
  ];

  let cart = [];

  fetch("fake-api")
    .then(() => {
      return products;
  })  
  .then((data) => {
    const productList = document.getElementById("products");

    data.forEach((pro) => {
      const div = document.createElement("div");

      div.innerHTML = `
        <div class="card">
          <img src="${pro.image}" class="image" alt="${pro.item}">
          <p class="item">${pro.item}</p>
          <p class="price">₹${pro.price}</p>
          <button class="buy-now" onclick="addcart(${pro.id})">
            BUY NOW
          </button>
        </div>
      `;

      productList.appendChild(div);
    });
  })
  .catch((error) => {
    console.log("Error:", error);
  });

  function addcart(id) {
    const product = products.find(function(item) {
      return item.id === id;
    });

    cart.push(product);
    showcart();
  }

  function showcart() {
    const cartcontainer = document.getElementById("cartItems");
    cartcontainer.innerHTML = "";

    const [featured,...otherItems] = cart;

    let total = 0;

    if (featured) {
      total += featured.price;
      cartcontainer.innerHTML +=
       `
        <h2>Featured Product:</h2>
        <div class="card featured">
          <img src="${featured.image}" class="image" alt="JET">
          <h3>${featured.item}</h3>
          <p>$${featured.price}</p>
          <button class="buy-now" onclick="remove(0)">
            Remove
          </button>
        </div>
      `;
    }

    otherItems.forEach(function(ite, index) {
      total += ite.price;

      cartcontainer.innerHTML += `
        <div class="card">
          <img src="${ite.image}" class="image" alt="JET">
          <h3>${ite.item}</h3>
          <p>$${ite.price}</p>
          <button class="buy-now" onclick="remove(${index+1})">
            Remove
          </button>
        </div>
      `;
    });

    document.getElementById("total").innerText = "Total: $" + total;
  }

  function remove(index) {
    cart.splice(index, 1);
    showcart();
  }

  Display();

  let prices = [];
  function addprice() {
    let ip = document.getElementById("item-price");
    let val = Number(ip.value);
    prices.push(val);
    document.getElementById("price-list").innerHTML = prices.join(",");;
    ip.value = "";
  }

  function calcprice(...items) {
      let total = prices.reduce((sum, item) => sum + item, 0);
      return total;
    }

  function totalPrice() {
    let total = calcprice(...prices);
    document.getElementById("totalbill").innerHTML = "Total Bill = " + total + "/-";
  }