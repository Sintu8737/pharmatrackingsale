import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSales } from '../context/SalesContext';

const SalesForm = ({ editTransaction, onCancel }) => {
  const { currentUser } = useAuth();
  const { products, addTransaction, updateTransaction } = useSales();
  
  const [formData, setFormData] = useState({
    productName: editTransaction?.productName || '',
    quantity: editTransaction?.quantity || '',
    unitPrice: editTransaction?.unitPrice || '',
    customerName: editTransaction?.customerName || '',
    customerContact: editTransaction?.customerContact || '',
    dateOfSale: editTransaction?.dateOfSale || new Date().toISOString().split('T')[0],
    ...editTransaction
  });
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Auto-fill unit price when product is selected
    if (name === 'productName') {
      const selectedProduct = products.find(p => p.name === value);
      if (selectedProduct) {
        setFormData(prev => ({
          ...prev,
          unitPrice: selectedProduct.unitPrice
        }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Validation
    if (!formData.productName || !formData.quantity || !formData.unitPrice || 
        !formData.customerName || !formData.dateOfSale) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    if (parseFloat(formData.quantity) <= 0) {
      setError('Quantity must be greater than 0');
      setLoading(false);
      return;
    }

    if (parseFloat(formData.unitPrice) <= 0) {
      setError('Unit price must be greater than 0');
      setLoading(false);
      return;
    }

    try {
      const transactionData = {
        ...formData,
        quantity: parseInt(formData.quantity),
        unitPrice: parseFloat(formData.unitPrice),
        salesRepId: currentUser.id,
        salesRepName: currentUser.name,
        territory: currentUser.territory
      };

      let result;
      if (editTransaction) {
        result = updateTransaction(editTransaction.id, transactionData);
      } else {
        result = addTransaction(transactionData);
      }

      if (result.success) {
        setSuccess(editTransaction ? 'Transaction updated successfully!' : 'Sale recorded successfully!');
        if (!editTransaction) {
          // Reset form for new transactions
          setFormData({
            productName: '',
            quantity: '',
            unitPrice: '',
            customerName: '',
            customerContact: '',
            dateOfSale: new Date().toISOString().split('T')[0]
          });
        }
        if (onCancel) {
          setTimeout(() => onCancel(), 1500);
        }
      }
    } catch (err) {
      setError('An error occurred while saving the transaction');
    }

    setLoading(false);
  };

  const totalAmount = formData.quantity && formData.unitPrice 
    ? (parseFloat(formData.quantity) * parseFloat(formData.unitPrice)).toFixed(2)
    : '0.00';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="productName" className="block text-sm font-medium text-gray-700">
            Product Name *
          </label>
          <select
            id="productName"
            name="productName"
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={formData.productName}
            onChange={handleChange}
          >
            <option value="">Select a product</option>
            {products.map(product => (
              <option key={product.id} value={product.name}>
                {product.name} - ${product.unitPrice}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">
            Quantity *
          </label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            required
            min="1"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={formData.quantity}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="unitPrice" className="block text-sm font-medium text-gray-700">
            Unit Price ($) *
          </label>
          <input
            type="number"
            id="unitPrice"
            name="unitPrice"
            required
            min="0"
            step="0.01"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={formData.unitPrice}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="totalAmount" className="block text-sm font-medium text-gray-700">
            Total Amount ($)
          </label>
          <input
            type="text"
            id="totalAmount"
            name="totalAmount"
            readOnly
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 text-gray-500 sm:text-sm"
            value={totalAmount}
          />
        </div>

        <div>
          <label htmlFor="customerName" className="block text-sm font-medium text-gray-700">
            Customer Name *
          </label>
          <input
            type="text"
            id="customerName"
            name="customerName"
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={formData.customerName}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="customerContact" className="block text-sm font-medium text-gray-700">
            Customer Contact
          </label>
          <input
            type="email"
            id="customerContact"
            name="customerContact"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={formData.customerContact}
            onChange={handleChange}
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="dateOfSale" className="block text-sm font-medium text-gray-700">
            Date of Sale *
          </label>
          <input
            type="date"
            id="dateOfSale"
            name="dateOfSale"
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={formData.dateOfSale}
            onChange={handleChange}
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
          {success}
        </div>
      )}

      <div className="flex justify-end space-x-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {loading ? 'Saving...' : (editTransaction ? 'Update Sale' : 'Record Sale')}
        </button>
      </div>
    </form>
  );
};

export default SalesForm;
