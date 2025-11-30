import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';
import { createPortal } from 'react-dom';

const App = () => {
  const apiURL = 'https://fakestoreapi.com/products';

  type Product = {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
  };

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [products, setProducts] = useState<Product[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [productTitle, setProductTitle] = useState<string>('');
  const [productPrice, setProductPrice] = useState<number | null>(null);
  const [productDescription, setProductDescription] = useState<string>('');
  const [productCategory, setProductCategory] = useState<string>('');

  const inputClass = 'border border-blue-500 rounded-sm';

  useEffect(() => {
    setLoading(true);
    axios
      .get(apiURL)
      .then(({ data }) => {
        setProducts(data);
        setError('');
      })
      .catch(() => {
        setError('Error loading products');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const formValid =
    productTitle.trim() !== '' &&
    productDescription.trim() !== '' &&
    productCategory.trim() !== '' &&
    productPrice !== null &&
    productPrice > 0;

  const addProduct = () => {
    if (!formValid) return;

    const newProduct: Product = {
      id: Date.now(),
      title: productTitle,
      price: productPrice!,
      description: productDescription,
      category: productCategory,
    };

    setProducts((prev) => [...prev, newProduct]);
    cleanForm();
  };

  const cleanForm = () => {
    setEditingId(null);
    setProductTitle('');
    setProductPrice(null);
    setProductDescription('');
    setProductCategory('');
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setProductTitle(product.title);
    setProductPrice(product.price);
    setProductDescription(product.description);
    setProductCategory(product.category);
  };

  const saveEdit = () => {
     if (!formValid) return;
    setProducts((prev) =>
      prev.map((product) =>
        product.id === editingId
          ? {
              ...product,
              title: productTitle,
              price: productPrice!,
              description: productDescription,
              category: productCategory,
            }
          : product,
      ),
    );
    cleanForm();
  };

  const deleteProduct = (productId: number) => {
    setProducts((prev) => prev.filter((product) => product.id !== productId));
  };

  return (
    <div className="flex flex-col p-4 gap-2">
      <div className="flex flex-row">
        <h1 className="text-2xl">Products manager</h1>
      </div>
      {loading &&
        createPortal(
          <div className="flex flex-col bg-gray-400 w-1/2 items-center rounded-sm">
            <div className="flex flex-row">Products are loading</div>
          </div>,
          document.body,
        )}
      <div className="grid grid-cols-4">
        {products.map((product) => (
          <div className="flex flex-row gap-4 m-4 " key={product.id}>
            <div className="flex flex-col">
              <div className="flex flex-row">{product.title}</div>
              <div className="flex flex-row">{product.description}</div>
              <div className="flex flex-row">{product.category}</div>
              <div className="flex flex-row">{product.price}</div>
              <div className="flex flex-row gap-4">
                <button
                  type="button"
                  className="bg-amber-400 p-2 rounded-sm"
                  onClick={() => startEdit(product)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="bg-red-700 p-2 rounded-sm"
                  onClick={() => deleteProduct(product.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-row">
        <div className="flex flex-col">
          <form>
            <div className="flex flex-row gap-2">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                value={productTitle}
                name="title"
                className={inputClass}
                onChange={(e) => setProductTitle(e.target.value)}
              />
            </div>
            <div className="flex flex-row gap-2">
              <label htmlFor="description">Description</label>
              <input
                type="text"
                value={productDescription}
                name="description"
                className={inputClass}
                onChange={(e) => setProductDescription(e.target.value)}
              />
            </div>
            <div className="flex flex-row gap-2">
              <label htmlFor="category">Category</label>
              <input
                type="text"
                value={productCategory}
                name="category"
                className={inputClass}
                onChange={(e) => setProductCategory(e.target.value)}
              />
            </div>
            <div className="flex flex-row gap-2">
              <label htmlFor="price">Price</label>
              <input
                type="number"
                value={productPrice ?? ''}
                name="price"
                className={inputClass}
                onChange={(e) => setProductPrice(parseFloat(e.target.value))}
              />
            </div>
          </form>
          <div className="flex flex-row gap-2">
            <button
              type="button"
              disabled={!formValid}
              className="bg-blue-600 p-2 rounded-sm disabled:bg-blue-300"
              onClick={() => (editingId ? saveEdit() : addProduct())}
            >
              {editingId ? 'Save' : 'Add Product'}
            </button>
          </div>
        </div>
      </div>
      {error ? <div className="flex flex-row text-red-500">{error}</div> : ''}
    </div>
  );
};

export default App;
