let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
    { id: "P02", name: "Chuột không day Logitech", price: 45, category: "Phụ kiện", inStock: true },
    { id: "P03", name: "Ban phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
    { id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
    { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true },
];


function findItem(){
    let result = products.filter(p=>p==="P03");
    if(result){
        console.log(`ID: ${products[2].id} | Name: ${products[2].name} | Price: ${products[2].price} | Category: ${products[2].category} | Instock: ${products[2].inStock}`);
    }else{
        console.log("Không tìm thấy sản phẩm");
    }
}

findItem();


function checkPrice(){
    let check = (products.price).every(prices=>prices>0);
    if(check){
        console.log("Danh sách bảng giá hợp lệ");
        for(let i = 0; i < products.length; i++){
            console.log(`Name: ${products[i].name} | Price: ${products[i].price}`);
        }
    }
}

checkPrice();

function catalogDisplay() {
    let productList = [];
    for(let j = 0 ; j < products.length; j++){
        products.push(productList);
        productList.join("-");
    }
    console.log(`${products.id} - Giá: ${products.price} - Trạng thái: ${products.inStock== true? "Còn hàng": "Hết hàng"}`)
}

catalogDisplay();