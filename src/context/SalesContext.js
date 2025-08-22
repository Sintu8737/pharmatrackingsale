import React, { createContext, useContext, useState, useEffect } from 'react';
import { salesTransactions as initialTransactions, products } from '../data/dummyData';

const SalesContext = createContext();

export const useSales = () => {
  const context = useContext(SalesContext);
  if (!context) {
    throw new Error('useSales must be used within a SalesProvider');
  }
  return context;
};

export const SalesProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    // Load transactions from localStorage or use initial data
    const savedTransactions = localStorage.getItem('salesTransactions');
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    } else {
      setTransactions(initialTransactions);
    }
  }, []);

  // Save to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem('salesTransactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transactionData) => {
    const newTransaction = {
      id: Date.now(), // Simple ID generation
      ...transactionData,
      totalAmount: transactionData.quantity * transactionData.unitPrice,
      status: 'completed'
    };

    setTransactions(prev => [...prev, newTransaction]);
    return { success: true, transaction: newTransaction };
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(prev => 
      prev.map(transaction => 
        transaction.id === id 
          ? { 
              ...transaction, 
              ...updatedData,
              totalAmount: updatedData.quantity * updatedData.unitPrice
            }
          : transaction
      )
    );
    return { success: true };
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(transaction => transaction.id !== id));
    return { success: true };
  };

  const getTransactionsByUser = (userId) => {
    return transactions.filter(transaction => transaction.salesRepId === userId);
  };

  const getAllTransactions = () => {
    return transactions;
  };

  const getTransactionById = (id) => {
    return transactions.find(transaction => transaction.id === id);
  };

  const getSalesReport = (filters = {}) => {
    let filteredTransactions = transactions;

    // Apply filters
    if (filters.startDate) {
      filteredTransactions = filteredTransactions.filter(
        t => new Date(t.dateOfSale) >= new Date(filters.startDate)
      );
    }

    if (filters.endDate) {
      filteredTransactions = filteredTransactions.filter(
        t => new Date(t.dateOfSale) <= new Date(filters.endDate)
      );
    }

    if (filters.territory && filters.territory !== 'all') {
      filteredTransactions = filteredTransactions.filter(
        t => t.territory === filters.territory
      );
    }

    if (filters.salesRepId) {
      filteredTransactions = filteredTransactions.filter(
        t => t.salesRepId === filters.salesRepId
      );
    }

    // Calculate summary statistics
    const totalSales = filteredTransactions.reduce((sum, t) => sum + t.totalAmount, 0);
    const totalQuantity = filteredTransactions.reduce((sum, t) => sum + t.quantity, 0);
    const averageOrderValue = filteredTransactions.length > 0 ? totalSales / filteredTransactions.length : 0;

    // Group by product
    const productSales = filteredTransactions.reduce((acc, t) => {
      if (!acc[t.productName]) {
        acc[t.productName] = { quantity: 0, revenue: 0, orders: 0 };
      }
      acc[t.productName].quantity += t.quantity;
      acc[t.productName].revenue += t.totalAmount;
      acc[t.productName].orders += 1;
      return acc;
    }, {});

    // Group by territory
    const territorySales = filteredTransactions.reduce((acc, t) => {
      if (!acc[t.territory]) {
        acc[t.territory] = { quantity: 0, revenue: 0, orders: 0 };
      }
      acc[t.territory].quantity += t.quantity;
      acc[t.territory].revenue += t.totalAmount;
      acc[t.territory].orders += 1;
      return acc;
    }, {});

    return {
      transactions: filteredTransactions,
      summary: {
        totalSales,
        totalQuantity,
        averageOrderValue,
        totalOrders: filteredTransactions.length
      },
      productSales,
      territorySales
    };
  };

  const value = {
    transactions,
    products,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getTransactionsByUser,
    getAllTransactions,
    getTransactionById,
    getSalesReport
  };

  return (
    <SalesContext.Provider value={value}>
      {children}
    </SalesContext.Provider>
  );
};
