const { create, get, list, edit } = require('../orders');
const orderData = require('../data/order1.json');
const productTestHelper = require('./test-utils/productTestHelper');
const db = require('../db');

describe('Orders Module', () => {
  let createdOrder;

  beforeAll(async () => {
  const Product = db.model('Product');
  const Order = db.model('Order');

  await Product.deleteMany({});
  await Order.deleteMany({});

  await productTestHelper.setupTestData();
  await productTestHelper.createTestOrders(5);
  createdOrder = await create(orderData);
  });

  afterAll(async () => {
    await productTestHelper.cleanupTestData();
  });

  describe('list', () => {
    it('should list orders', async () => {
      const orders = await list();
      expect(orders.length).toBeGreaterThan(4);
    });
  });

  describe('create', () => {
    it('should create an order', async () => {
      expect(createdOrder).toBeDefined();
      expect(createdOrder.buyerEmail).toBe(orderData.buyerEmail);
    });
  });

  describe('get', () => {
    it('should get an order by id', async () => {
      const order = await get(createdOrder._id);
      expect(order).toBeDefined();
      expect(order._id.toString()).toBe(createdOrder._id.toString());
    });
  });

  describe('edit', () => {
    it('should edit an order', async () => {
      const change = { buyerEmail: 'newemail@test.com' };
      const editedOrder = await edit(createdOrder._id, change);

      expect(editedOrder).toBeDefined();
      expect(editedOrder.buyerEmail).toBe('newemail@test.com');
    });
  });
});