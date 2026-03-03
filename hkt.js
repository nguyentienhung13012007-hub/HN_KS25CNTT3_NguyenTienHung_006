const books=[
    {
        id:1,
        name:"nhà giả kim",
        author:"Hùng",
        price:50,
        category:"Tiểu thuyết",

    },
    {
        id:2,
        name:"khám phá thế giới",
        author:"hà",
        price:60,
        category:"Khoa  học",

    },
    {
        id:3,
        name:"chiến thắng điện biên phủ",
        author:"Hải",
        price:70,
        category:"Lịch sử",

    },
    {
        id:4,
        name:"Kinh tế thế giới",
        author:"Hòa",
        price:80,
        category:"Kinh tế",

    },
];
const Category=["Tiểu thuyết","Lịch sử","Kinh tế","Khoa học"];
// case 1:Hiển thị danh sách
const displayBooks=(list)=>{
list.forEach((book)=>{
console.log(book);

});
};

//case 2:thêm sách
const addBooks = (list) => {
    let id = prompt("Nhập ID:");
    if (list.some(w => w.id === id)) {
        console.log("ID đã tồn tại !");
        return;
    }else{
let name = prompt("Nhập tên:");
    if (list.some(w => w.name.toLowerCase() === name.toLowerCase())) {
        console.log("Tên sách đã có trong kho.");
        return;
    }
let author=prompt("nhập tên tác giả");
    let Category = prompt("Nhập Thể loại sách:");
    if (!Category.includes(Category)) {
        console.log( "Thể loại không hợp lệ. Phải là một trong các giá trị: 'Tiểu thuyết', 'Kinh tế', 'Khoa học', 'Lịch sử'.");
        return;
    }


    let price = +prompt("Nhập giá sách (dương):");
    if (price<0&&!isNaN) {
        console.log("Giá phải là số và lớn hơn 0");
        return;
    }

    list.push({ id, name,author, Category, price});
    console.log(`Đã thêm sách: ${name}`);
    }

    
};
// case 3: xóa sách
const deleteBooks=(list)=>{
    let name = prompt("Nhập tên cần xóa:");
    let index = list.findIndex(ele => ele.name.toLowerCase() === name.toLowerCase());

    if (index === -1) {
        console.log(`Sách  ${name} không tồn tại trong kho`);
        return;
    }else{
let confirmDelete = prompt("Bạn có muốn xóa không (yes/no)?");
    if (confirmDelete === "yes") {
        list.splice(index, 1);
        console.log(`Đã xóa sách ${name} thành công!`);
    } else {
        console.log("sách không bị xóa khỏi kho");
    }
    }

    
};
// case 4: cập nhật sách
const updateBooks=(list)=>{
let name = prompt("Nhập tên cần cập nhật:");
    let index = list.findIndex(ele => ele.name.toLowerCase() === name.toLowerCase());
if (index === -1) {
        console.log(`Sách  ${name} không tồn tại trong kho`);
        return;
    }else{
let price=+prompt("Nhập giá  mới cho sách: ");
    if(!isNaN&&price<0){
console.log("giá sách phải là số và lớn hơn 0");
return;
    }
  
    let Category = prompt("Nhập Thể loại sách:");
    if (!Category.includes(Category)) {
        console.log( "Thể loại không hợp lệ. Phải là một trong các giá trị: 'Tiểu thuyết', 'Kinh tế', 'Khoa học', 'Lịch sử'.");
        return;
    }
     list[index].price = price;
    list[index].category = Category;
    console.log(`Đã cập nhật sách: ${name}`);
    displayBooks(list);
    }

    
};

// case 5:tìm sách
const searchBooks = (list) => {
    let option = prompt("Tìm theo (name/author)?");

    if (option === "name") {
        let name = prompt("Nhập tên sách cần tìm:");
        let value = list.find(ele =>ele.name.toLowerCase() === name.toLowerCase());

        if (!value) {
            console.log(`Không tìm thấy  tên  sách ${name}.`);
        } else {
            console.log(`Sách tìm thấy: ${value.name}, Tác giả: ${value.author}, Giá: ${value.price}.`);
        }
    }

    if (option === "author") {
        let author = prompt("Nhập thể tên tác giả:");
        let results = list.filter(ele => ele.author === author);

      if (!results) {
            alert("Tác giả không tồn tại!");
        } else {
            console.log(`Sách của tác giả tìm thấy:${results}`);
        }
    }
};

// case 6:tìm theo thể loại
const filterBooks=(list)=>{
let Category=prompt("Nhập thể loại sách để lọc");
if (!Category.includes(Category)) {
        console.log( "Thể loại không hợp lệ. Phải là một trong các giá trị: 'Tiểu thuyết', 'Kinh tế', 'Khoa học', 'Lịch sử'.");
        return;
    }else{
let listFilter=list.filter(ele=>ele.category===Category);
console.log(`danh sách sau khi lọc:${listFilter}`);
    }

    

};

// case 7:Tính tổng giá trị sách
const totalPrice=(list)=>{
let sum=list.reduce((cur,acc)=>{
    cur+acc.price;
},0);
console.log(`Tổng giá trị tồn kho là:${sum}VND`);

};


// case 8: sắp xếp sách theo giá
let sortBooksByPrice=(list)=>{
let confirm=prompt("mời bạn nhập lựa chọn(increase/decrease):");
if(confirm==="increase"){
    list.sort((a,b)=>{
        a.price-b.price
    });
    console.log("đã sắp xếp giá sách theo chiều tăng dần ");
}
if(confirm==="decrease"){
    list.sort((a,b)=>{
        b.price-a.price
    });
}
    console.log("đã sắp xếp giá sách theo chiều tăng dần");
};
// case 9: sắp xêp theo khoảng giá
const sortByPriceRange=(list)=>{

}

let choice;
const displayMenu=()=>{
    choice=+prompt(`
========= menu sách==========
1.Hiển thị danh sách
2.Thêm sách
3.Xóa sách
4.Sửa sách
5.Tìm sách
6.Lọc sách theo thể loại
7.Tính tổng giá trị kho
8.Sắp xếp sách theo giá
9.Tìm kiếm sách theo khoảng giá
0.Thoát


        `)
};

do {
    displayMenu();
    switch (choice) {
        case 1:
            displayBooks(books);
            break;
        case 2:
            addBooks(books);
            break;
        case 3:
            deleteBooks(books);
            break;
        case 4:
            updateBooks(books);
            break;
        case 5:
            searchBooks(books);
            break;
        case 6:
            filterBooks(books);
            break;
        case 7:
            totalPrice(books);
            break;
        case 8:
            sortBooksByPrice(books);
            break;
        case 9:
            
            break;
        case 0:
            console.log("thoát");
            
            break;
       
    
        default:
         console.log("Lỗi,vui lòng nhập lại (0-9)");
         break;
    }
} while (choice!==0);
