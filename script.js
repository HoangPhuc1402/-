// ===== CẤU TRÚC CÂY NHỊ PHÂN =====
class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

// ===== HÀM DUYỆT CÂY LRN ĐỆ QUY (POST-ORDER TRAVERSAL) =====
// LRN: Left - Right - Node (Trái - Phải - Gốc)
function traverseLRN(node, result = []) {
  if (node === null) {
    return result;
  }
  
  // Duyệt cây con trái
  traverseLRN(node.left, result);
  
  // Duyệt cây con phải
  traverseLRN(node.right, result);
  
  // Xử lý nút hiện tại
  result.push(node.value);
  
  return result;
}

// ===== HÀM DUYỆT CÂY LRN VỚI CALLBACK =====
function traverseLRNWithCallback(node, callback) {
  if (node === null) {
    return;
  }
  
  // Duyệt cây con trái
  traverseLRNWithCallback(node.left, callback);
  
  // Duyệt cây con phải
  traverseLRNWithCallback(node.right, callback);
  
  // Thực thi callback với nút hiện tại
  callback(node);
}

// ===== VÍ DỤ SỬ DỤNG =====
// Tạo cây nhị phân mẫu:
//       1
//      / \
//     2   3
//    / \
//   4   5

const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);

// Duyệt cây LRN và in kết quả
console.log("=== DUYỆT CÂY LRN ĐỆ QUY ===");
const lrnResult = traverseLRN(root);
console.log("Kết quả LRN:", lrnResult); // [4, 5, 2, 3, 1]

console.log("\n=== DUYỆT CÂY LRN VỚI CALLBACK ===");
traverseLRNWithCallback(root, (node) => {
  console.log("Giá trị nút:", node.value);
});

// ===== PHẦN SẢN PHẨM =====
const products = [
    { id: 1, name: "Áo Thun", price: 150000 },
    { id: 2, name: "Quần Jeans", price: 250000 },
    { id: 3, name: "Giày Sneaker", price: 500000 },
  ];
  
  const cart = [];
  
  function renderProducts() {
    const productsEl = document.getElementById("products");
    products.forEach(product => {
      const div = document.createElement("div");
      div.className = "product";
      div.innerHTML = `
        <h3>${product.name}</h3>
        <p>Giá: ${product.price.toLocaleString()} VND</p>
        <button onclick="addToCart(${product.id})">Thêm vào giỏ</button>
      `;
      productsEl.appendChild(div);
    });
  }
  
  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCart();
  }
  
  function updateCart() {
    const cartItemsEl = document.getElementById("cart-items");
    cartItemsEl.innerHTML = "";
    let total = 0;
  
    cart.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.name} - ${item.price.toLocaleString()} VND`;
      cartItemsEl.appendChild(li);
      total += item.price;
    });
  
    document.getElementById("total").textContent = total.toLocaleString();
  }
  
  renderProducts();
  