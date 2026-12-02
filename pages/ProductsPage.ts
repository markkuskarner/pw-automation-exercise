import { ProductInfo } from '@data/productDetails';
import { Page, Locator, expect } from '@playwright/test';


export class ProductsPage {
  readonly page: Page;
  readonly allProductsText: Locator;
  readonly productList: Locator;
  readonly firstProduct: Locator;
  readonly lastProduct: Locator;
  readonly firstProductName: Locator;
  readonly lastProductName: Locator;
  readonly firstProductPrice: Locator;
  readonly lastProductPrice: Locator;
  readonly firstViewProductButton: Locator;
  readonly searchField: Locator;
  readonly searchButton: Locator;
  readonly contShoppingButton: Locator;
  readonly viewCartButton: Locator
  readonly cartButton: Locator;
  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly viewProductButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.allProductsText = page.getByText('All Products');
    this.productList = page.locator('.product-image-wrapper');
    this.firstProduct = page.locator('.product-image-wrapper').first();
    this.lastProduct = page.locator('.product-image-wrapper').last();
    this.productName = page.locator('.productinfo p');
    this.firstProductName = this.firstProduct.locator('.productinfo p');
    this.lastProductName = this.lastProduct.locator('.productinfo p');
    this.firstViewProductButton = this.firstProduct.getByRole('link', { name: 'View Product' });
    this.searchField = page.getByPlaceholder('Search Product');
    this.searchButton = page.locator('#submit_search');
    this.contShoppingButton = page.getByRole('button', {name : 'Continue Shopping'});
    this.viewCartButton = page.getByRole('link', { name: 'View Cart' });
    this.productPrice = page.locator('.productinfo h2');
    this.firstProductPrice = this.firstProduct.locator('.productinfo h2');
    this.lastProductPrice = this.lastProduct.locator('.productinfo h2');
    this.cartButton = page.locator('#header').getByRole('link', { name: 'Cart' });
    this.viewProductButton = page.getByRole('link', { name: 'View Product' });
  }

  async open() {
    await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
  }

  async assertProductsPageIsOpen() {
    await expect(this.allProductsText).toBeVisible();
  }

  async clickContinueShoppingButton() {
    await this.contShoppingButton.click();
  }

  async addToCart(product: Locator) {
    await product.hover();
    await product.locator('.product-overlay').getByText('Add to cart').click();
  }

  async getAllProductsAndMoveInCart(): Promise<ProductInfo[]> {
    const products: ProductInfo[] = [];

  for(const product of await this.productList.all()) {
            const productId = (await product.locator(this.viewProductButton).getAttribute('href'))!.replace('/product_details/', '');
            const productName = await product.locator(this.productName).textContent();
            const productPrice = await product.locator(this.productPrice).textContent();
            products.push({ id: productId, name : productName!, price : productPrice!});

            await this.addToCart(product);
            await this.clickContinueShoppingButton();
        }
   return products;
  }
}
