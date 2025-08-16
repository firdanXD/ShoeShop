    // src/components/admin/admin-products-page.tsx
    import { ArrowLeft, Plus, Pencil, Trash } from 'lucide-react';
    import React, { useState } from 'react';
    import { Product } from '../product-card'; // Perbarui impor

    interface AdminProductsPageProps {
    products: Product[];
    onViewChange: (view: string) => void;
    onAddProduct: (product: Product) => void;
    onEditProduct: (product: Product) => void;
    onDeleteProduct: (id: string) => void;
    }

    export default function AdminProductsPage({
    products,
    onViewChange,
    onAddProduct,
    onEditProduct,
    onDeleteProduct,
    }: AdminProductsPageProps) {
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [newProduct, setNewProduct] = useState<Product>({
        id: '',
        name: '',
        brand: '',
        price: 0,
        images: [''],
        description: '',
        sizes: [],
        colors: [],
    });

    const handleSave = () => {
        if (editingProduct) {
        onEditProduct(editingProduct);
        } else {
        onAddProduct(newProduct);
        }
        setEditingProduct(null);
        setNewProduct({ id: '', name: '', brand: '', price: 0, images: [''], description: '', sizes: [], colors: [] });
    };

    const handleEditClick = (product: Product) => {
        setEditingProduct({ ...product });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleAddClick = () => {
        setEditingProduct(null);
        setNewProduct({ id: '', name: '', brand: '', price: 0, images: [''], description: '', sizes: [], colors: [] });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    return (
        <main className="container mx-auto px-4 py-12">
        <button onClick={() => onViewChange('admin')} className="flex items-center text-indigo-600 font-semibold mb-8 hover:underline">
            <ArrowLeft className="h-5 w-5 mr-2" /> Kembali ke Dashboard
        </button>
        <h2 className="text-4xl font-extrabold text-center mb-10">Manajemen Produk</h2>
        
        {/* Formulir Tambah/Edit Produk */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">{editingProduct ? 'Edit Produk' : 'Tambah Produk Baru'}</h3>
            <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-4">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nama Produk</label>
                <input
                type="text"
                id="name"
                value={editingProduct?.name || newProduct.name}
                onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, name: e.target.value}) : setNewProduct({...newProduct, name: e.target.value})}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                required
                />
            </div>
            <div>
                <label htmlFor="brand" className="block text-sm font-medium text-gray-700">Merek</label>
                <input
                type="text"
                id="brand"
                value={editingProduct?.brand || newProduct.brand}
                onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, brand: e.target.value}) : setNewProduct({...newProduct, brand: e.target.value})}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                required
                />
            </div>
            <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700">Harga</label>
                <input
                type="number"
                id="price"
                value={editingProduct?.price || newProduct.price}
                onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, price: parseInt(e.target.value)}) : setNewProduct({...newProduct, price: parseInt(e.target.value)})}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                required
                />
            </div>
            <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Deskripsi</label>
                <textarea
                id="description"
                value={editingProduct?.description || newProduct.description}
                onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, description: e.target.value}) : setNewProduct({...newProduct, description: e.target.value})}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                required
                />
            </div>
            <div>
                <label htmlFor="images" className="block text-sm font-medium text-gray-700">URL Gambar (pisahkan dengan koma)</label>
                <input
                type="text"
                id="images"
                value={editingProduct?.images.join(', ') || newProduct.images.join(', ')}
                onChange={(e) => {
                    const images = e.target.value.split(',').map(img => img.trim());
                    editingProduct ? setEditingProduct({...editingProduct, images}) : setNewProduct({...newProduct, images});
                }}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                required
                />
            </div>
            <div className="flex justify-end space-x-4 mt-6">
                <button
                type="submit"
                className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition duration-300"
                >
                Simpan
                </button>
                <button
                type="button"
                onClick={() => {
                    setEditingProduct(null);
                    setNewProduct({ id: '', name: '', brand: '', price: 0, images: [''], description: '', sizes: [], colors: [] });
                }}
                className="px-6 py-2 bg-gray-200 text-gray-700 font-bold rounded-full hover:bg-gray-300 transition duration-300"
                >
                Batal
                </button>
            </div>
            </form>
        </div>

        <div className="flex justify-end mb-4">
            <button
            onClick={handleAddClick}
            className="bg-green-600 text-white font-bold py-2 px-6 rounded-full flex items-center space-x-2 transition-colors duration-300 hover:bg-green-700"
            >
            <Plus className="h-5 w-5" />
            <span>Tambah Produk</span>
            </button>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-2xl font-bold mb-4">Daftar Produk</h3>
            <ul className="divide-y divide-gray-200">
            {products.map((product) => (
                <li key={product.id} className="py-4 flex justify-between items-center">
                <div className="flex-1">
                    <p className="text-lg font-bold">{product.name} ({product.brand})</p>
                    <p className="text-gray-500">Rp{product.price.toLocaleString('id-ID')}</p>
                </div>
                <div className="flex space-x-2">
                    <button
                    onClick={() => handleEditClick(product)}
                    className="p-2 text-indigo-600 hover:text-indigo-800 transition-colors duration-300"
                    >
                    <Pencil className="h-5 w-5" />
                    </button>
                    <button
                    onClick={() => onDeleteProduct(product.id)}
                    className="p-2 text-red-600 hover:text-red-800 transition-colors duration-300"
                    >
                    <Trash className="h-5 w-5" />
                    </button>
                </div>
                </li>
            ))}
            </ul>
        </div>
        </main>
    );
    }
