
# 🛍️ Products Manager App

A **React + TypeScript** application that fetches products from an external API and allows users to **add, edit, and delete products locally**. The project includes **form validation**, **loading state with React Portal**, and full **CRUD-style UI behavior on the client side**.

---

![Products Manager](./public/screenshot.png)

## ✨ Features

✅ Fetch products from **Fake Store API**
✅ Display products in a responsive grid
✅ Add new products
✅ Edit existing products
✅ Delete products
✅ Form validation
✅ Loading state with **React Portal**
✅ Error handling
✅ Fully typed with **TypeScript**
✅ Clean and simple UI

---

## 🧱 Tech Stack

* **React**
* **TypeScript**
* **Axios**
* **React DOM Portals**
* **Fake Store API**
* **CSS / Utility Classes**

---

## 🌐 API Used

```txt
https://fakestoreapi.com/products
```

Used to **fetch the initial product list**.
All add, edit, and delete operations are handled **locally in state**.

---

## 📁 Project Structure

```bash
src/
│
├── App.tsx
├── App.css
└── main.tsx
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
# or
pnpm install
```

### 2. Start the development server

```bash
npm run dev
# or
pnpm dev
```

The application will run at:

```txt
http://localhost:3000
```

---

## 🧠 Core Logic Overview

### 📌 Product Type

```ts
type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
};
```

---

### 📌 Fetching Products

```ts
useEffect(() => {
  setLoading(true);
  axios.get(apiURL)
    .then(({ data }) => setProducts(data))
    .catch(() => setError('Error loading products'))
    .finally(() => setLoading(false));
}, []);
```

---

### ✅ Form Validation

```ts
const formValid =
  productTitle.trim() !== '' &&
  productDescription.trim() !== '' &&
  productCategory.trim() !== '' &&
  productPrice !== null &&
  productPrice > 0;
```

---

### ➕ Add Product

```ts
const newProduct: Product = {
  id: Date.now(),
  title: productTitle,
  price: productPrice!,
  description: productDescription,
  category: productCategory,
};
```

---

### ✏️ Edit Product

```ts
const saveEdit = () => {
  setProducts((prev) =>
    prev.map((product) =>
      product.id === editingId
        ? { ...product, title, price, description, category }
        : product
    )
  );
};
```

---

### 🗑️ Delete Product

```ts
const deleteProduct = (productId: number) => {
  setProducts((prev) => prev.filter((product) => product.id !== productId));
};
```

---

### ⏳ Loading Overlay with Portal

```ts
{loading &&
  createPortal(
    <div className="flex flex-col bg-gray-400 w-1/2 items-center rounded-sm">
      Products are loading
    </div>,
    document.body
)}
```

---

## 📄 License

This project is free to use for **learning, portfolio, and personal projects**.

---
