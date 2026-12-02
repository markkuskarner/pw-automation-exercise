import { Page, Locator, expect } from '@playwright/test';
import { ProductInfo } from '@data/productDetails';

export class CartPage {
  readonly page: Page;
  readonly subscriptionText: Locator;
  readonly subEmailField: Locator;
  readonly subEmailButton: Locator;
  readonly cartTable: Locator;
  readonly cartRows: Locator;
  readonly breadcrumbs: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly regLogButton: Locator;
  readonly loginButton: Locator;
  readonly productPrice: Locator;
  readonly productQuantity: Locator;
  readonly productTotal: Locator;
  readonly productName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.subscriptionText = page.getByText('Subscription');
    this.subEmailField = page.getByPlaceholder('Your email address');
    this.subEmailButton = page.locator('#subscribe');
    this.cartTable = page.locator('#cart_info_table');
    this.cartRows = this.cartTable.locator('tbody tr');
    this.breadcrumbs = page.locator('.breadcrumbs');
    this.proceedToCheckoutButton = page.getByText('Proceed To Checkout');
    this.regLogButton = page.getByRole('link', {name: 'Register / Login'});
    this.loginButton = page.getByRole('link', {name: 'Signup / Login'})
    this.productName = page.locator('.cart_description h4 a');
    this.productPrice = page.locator('.cart_price'); //supposed to be used with productRow method at the beggining
    this.productQuantity = page.locator('.cart_quantity'); //supposed to be used with productRow method at the beggining
    this.productTotal = page.locator('.cart_total'); //supposed to be used with productRow method at the beggining
  }

  async open() {
    await this.page.goto('/view_cart');
  }

  productRow(name: string) {
    return this.cartRows.filter({ hasText: name });
  }

  async assertCartPageIsOpen() {
  await expect(this.page).toHaveURL(/view_cart/);
  await this.page.waitForLoadState('load');
  await expect(this.breadcrumbs).toContainText('Shopping Cart');
  }

  async getAllProductsInCart(): Promise<ProductInfo[]> {
  const productsFromCart: ProductInfo[] = [];

  for(const product of await this.cartRows.all()) { //cycle to collect products from cart.
            const productId = (await product.locator(this.productName).getAttribute('href'))!.replace('/product_details/', '');
            const productName = await product.locator(this.productName).textContent();
            const productPrice = await product.locator(this.productPrice).textContent();
            productsFromCart.push({ id: productId, name : productName!, price : productPrice!.trim()});
        }

  return productsFromCart;
}
}
