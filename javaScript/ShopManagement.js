let totalRevenueSpent = 0,
	totalSales = 0,
	totalProfit = 0;
let totalStock = [],
	soldStock = [];
    let i = 0;
console.log("-------welcome ! to shop management system-------");
while (true) {
	console.log(`Please select the operation below :`);
	let action = prompt("1 - Add Stock 2 - View Stock 3 - View Sales 4 - View Profit 5 - View Total Revenue 6 - Sell item");
  if(action==1)
  {
    console.log("Please fill out the necessary details");
    let name = prompt("Name of product :");
    let type = prompt("type of the product :");
    let quantity = prompt("quantity of the product");
    let price = prompt("Price of the item :");
    let salePrice = prompt("sale price of the item :");
    totalStock.push({
      itemName : name,
      itemType : type,
      itemQuantity : Number(quantity),
      itemPrice : Number(price),
      itemSalePrice : Number(salePrice)
      })
    console.log("Item added successfully in the stock");  
    totalRevenueSpent += (totalStock[length-1].itemQuantity*totalStock[length-1].itemPrice);
  }
  else if(action==2)
  {
    console.log(totalStock);
  }
  else if(action==3)
  {
    console.log(`The total sales are ${totalSales}`);
  }
  else if(action==4)
  {
    console.log(`The total profit ${totalProfit}`);
  }
  else if(action==5)
  {
    console.log(`The total revenue spent is ${totalRevenueSpent}`);

  }
  else if(action==6)
  {
    let nameOfItem = prompt("enter the name of item :");
    for(items of totalStock)
    {
      if(nameOfItem==items.itemName)
      {
        console.log(`The quantity of this item is ${items.itemQuantity}`);
      }
    }
    let quantityOfItem = prompt("enter the quantity of item :");
     for (items of totalStock) {
					if(items.itemQuantity>=quantityOfItem)
          {
            console.log(`The item is sold successfully!`);
            totalSales+=(items.itemSalePrice*quantityOfItem);
            let bill = (items.itemSalePrice*quantityOfItem);
            console.log(`The bill is ${bill}`);
            totalProfit+=(bill-(items.itemPrice*quantityOfItem));
            items.itemQuantity-=quantityOfItem;
            if(items.itemQuantity)
            {
              totalStock.splice(items,1);
            }
          }
			}

  }
  else{
    break;
  }

}
