class Customer{
    id: number;
    name: string;
    email: string;
    shippingAddress: string;
    getDetail(): string {
        return `ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Address: ${this.shippingAddress}`;
    }
}
abstract class Product {
    id: number;
    name: string;
    price: number;
    stock: number;

    constructor(id: number, name: string, price: number, stock: number) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    sell(quantity: number): void {
        if (this.stock >= quantity) {
            this.stock -= quantity;
        } else {
            console.log("Khong du so luong san pham trong kho.");
        }
    }

    restock(quantity: number): void {
        this.stock += quantity;
    }

    abstract getProductInfo(): string;
    abstract getShippingCost(distance: number): number;
    abstract getCategory(): string;
}
class ElectronicsProduct extends Product {
    warrantyPeriod: number;

    constructor(id: number, name: string, price: number, stock: number, warrantyPeriod: number) {
        super(id, name, price, stock);
        this.warrantyPeriod = warrantyPeriod;
    }

    getProductInfo(): string {
        return `${this.name} - Bao hanh: ${this.warrantyPeriod} months`;
    }

    getShippingCost(distance: number): number {
        return 50000; 
    }

    getCategory(): string {
        return "Electronics";
    }
}
class ClothingProduct extends Product {
    size: string;
    color: string;

    constructor(id: number, name: string, price: number, stock: number, size: string, color: string) {
        super(id, name, price, stock);
        this.size = size;
        this.color = color;
    }

    getProductInfo(): string {
        return `${this.name} - Size: ${this.size}, Color: ${this.color}`;
    }

    getShippingCost(distance: number): number {
        return 25000; 
    }

    getCategory(): string {
        return "Clothing";
    }
}
class Order {
    orderId: number;
    customer: Customer;
    products: { product: Product, quantity: number }[];
    totalAmount: number;

    constructor(orderId: number, customer: Customer, products: { product: Product, quantity: number }[]) {
        this.orderId = orderId;
        this.customer = customer;
        this.products = products;
        this.totalAmount = this.calculateTotal();
    }

    calculateTotal(): number {
        return this.products.reduce((total, item) => total + item.product.price * item.quantity, 0);
    }

    getDetails(): string {
        return `Order ID: ${this.orderId}, Customer: ${this.customer.getDetail()}, Total Amount: ${this.totalAmount}`;
    }
}
class Store{
    products: Product[] = [];
    customers: Customer[] = [];
    orders: Order[] = [];
    addProduct(product: Product): void {
        this.products.push(product);
    }
    addCustomer(name: string, email: string, address: string): void {
        const newCustomer = new Customer();
        newCustomer.id = this.customers.length + 1;
        newCustomer.name = name;
        newCustomer.email = email;
        newCustomer.shippingAddress = address;
        this.customers.push(newCustomer);
    }
    createOrder(customerId: number, productQuantities: { productId: number, quantity: number }[]): Order | null {
        const customer = this.customers.find(c => c.id === customerId);
        if (!customer) return null;

        const productsInOrder = productQuantities.map(pq => {
            const product = this.products.find(prod => prod.id === pq.productId);
            if (product) {
                product.sell(pq.quantity);
                return { product, quantity: pq.quantity };
            }
            return null;
        }).filter(item => item !== null);

        const orderId = this.orders.length + 1;
        const newOrder = new Order(orderId, customer, productsInOrder);
        this.orders.push(newOrder);
        return newOrder;
    }
    cancelOrder(orderId: number): void {
        const orderIndex = this.orders.findIndex(o => o.orderId === orderId);
        if (orderIndex !== -1) {
            const order = this.orders[orderIndex];
            order.products.forEach(item => {
                item.product.restock(item.quantity);
            });
            this.orders.splice(orderIndex, 1);
        } else {
            console.log("Khong tim thay don hang.");
        }
    }
    listAvailableProducts(): void {
        const availableProducts = this.products.filter(product => product.stock > 0);
        console.log("Available Products:");
        availableProducts.forEach(product => console.log(product.getProductInfo()));
    }
    listCustomerOrders(customerId: number): void {
        const customerOrders = this.orders.filter(order => order.customer.id === customerId);
        console.log(`Orders for Customer ID ${customerId}:`);
        customerOrders.forEach(order => console.log(order.getDetails()));
    }
    calculateTotalRevenue(): number {
        return this.orders.reduce((total, order) => total + order.totalAmount, 0);
    }
    countProductsByCategory(): void {
        const categoryCount = this.products.reduce((acc, product) => {
            const category = product.getCategory();
            acc[category] = (acc[category] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        console.log("Product Count by Category:", categoryCount);
    }
    updateProductStock(productId: number, newStock: number): void {
        const productIndex = this.products.findIndex(prod => prod.id === productId);
        if (productIndex !== -1) {
            this.products[productIndex].stock = newStock;
        } else {
            console.log("Khong tim thay san pham.");
        }
    }
    findEntityById<T extends { id: number }>(collection: T[], id: number): T | undefined {
        return collection.find(item => item.id === id);
    }
}
const store = new Store();
let choice;
do{
        choice = prompt(`1. Thêm khách hàng mới
        2. Thêm sản phẩm mới (Đồ điện tử, Quần áo)
        3. Tạo đơn hàng mới
        4. Hủy đơn hàng
        5. Hiển thị danh sách sản phẩm còn hàng
        6. Hiển thị danh sách đơn hàng của một khách hàng
        7. Tính và hiển thị tổng doanh thu
        8. Thống kê sản phẩm theo danh mục
        9. Cập nhật tồn kho cho một sản phẩm
        10. Tìm kiếm thông tin bằng ID
        11. Xem thông tin chi tiết sản phẩm
        12. Thoát chương trình`);
        switch (choice) {
            case '1':
                const name = prompt("Nhập tên khách hàng:");
                const email = prompt("Nhập email khách hàng:");
                const address = prompt("Nhập địa chỉ giao hàng:");
                store.addCustomer(name, email, address);
                break;
            case '2':
                const productType = prompt("Chọn loại sản phẩm (1: Đồ điện tử, 2: Quần áo):");
                const productName = prompt("Nhập tên sản phẩm:");
                const productPrice = parseFloat(prompt("Nhập giá sản phẩm:") || "0");
                const productStock = parseInt(prompt("Nhập số lượng tồn kho:") || "0");
                if (productType === '1') {
                    const warrantyPeriod = parseInt(prompt("Nhập thời gian bảo hành (tháng):") || "0");
                    store.addProduct(new ElectronicsProduct(store.products.length + 1, productName, productPrice, productStock, warrantyPeriod));
                } else if (productType === '2') {
                    const size = prompt("Nhập kích cỡ:");
                    const color = prompt("Nhập màu sắc:");
                    store.addProduct(new ClothingProduct(store.products.length + 1, productName, productPrice, productStock, size, color));
                }
                break;
            case '3':
                const customerId = parseInt(prompt("Nhập ID khách hàng:") || "0");
                const productQuantitiesInput = prompt("Nhập danh sách sản phẩm và số lượng (vd: 1-2,2-3):");
                if (productQuantitiesInput) {
                    const productQuantities = productQuantitiesInput.split(',').map(item => {
                        const [productId, quantity] = item.split('-').map(Number);
                        return { productId, quantity };
                    });
                    store.createOrder(customerId, productQuantities);
                }
                break;
            case '4':
                const orderIdToCancel = parseInt(prompt("Nhập ID đơn hàng cần hủy:") || "0");
                store.cancelOrder(orderIdToCancel);
                break;
            case '5':
                store.listAvailableProducts();
                break;
            case '6':
                const customerOrdersId = parseInt(prompt("Nhập ID khách hàng để xem đơn hàng:") || "0");
                store.listCustomerOrders(customerOrdersId);
                break;
            case '7':
                const totalRevenue = store.calculateTotalRevenue();
                console.log(`Tổng doanh thu: ${totalRevenue}`);
                break;
            case '8':
                store.countProductsByCategory();
                break;
            case '9':
                const productIdToUpdate = parseInt(prompt("Nhập ID sản phẩm cần cập nhật tồn kho:") || "0");
                const newStock = parseInt(prompt("Nhập số lượng tồn kho mới:") || "0");
                store.updateProductStock(productIdToUpdate, newStock);
                break;
            case '10':
                const entityId = parseInt(prompt("Nhập ID để tìm kiếm:") || "0");
                const customer = store.findEntityById(store.customers, entityId);
                const product = store.findEntityById(store.products, entityId);
                if (customer) {
                    console.log(customer.getDetail());
                } else if (product) {
                    console.log(product.getProductInfo());
                } else {
                    console.log("Không tìm thấy thông tin.");
                }
                break;
            case '11':
                const productIdToView = parseInt(prompt("Nhập ID sản phẩm để xem chi tiết:") || "0");
                const foundProduct = store.findEntityById(store.products, productIdToView);
                if (foundProduct) {
                    console.log(foundProduct.getProductInfo());
                } else {
                    console.log("Không tìm thấy sản phẩm.");
                }
                break;
            case '12':
                console.log("Thoát chương trình.");
                break;
            default:
                console.log("Lựa chọn không hợp lệ.");
                break;
        }
}while (choice !== '12');

