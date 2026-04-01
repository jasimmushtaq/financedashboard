import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { useFinanceStore } from '../../store/useFinanceStore';
import { twMerge } from 'tailwind-merge';

const CATEGORIES = [
  'Food & Dining', 'Transport', 'Entertainment', 'Healthcare',
  'Shopping', 'Utilities', 'Salary', 'Freelance', 'Investment', 'Rent'
];

export const AddEditTransactionModal = ({ isOpen, onClose, transactionToEdit }) => {
  const { addTransaction, editTransaction } = useFinanceStore();
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Food & Dining',
    type: 'expense',
    date: new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (transactionToEdit) {
      setFormData({
        ...transactionToEdit,
        amount: transactionToEdit.amount.toString(),
      });
    } else {
      setFormData({
        description: '',
        amount: '',
        category: 'Food & Dining',
        type: 'expense',
        date: new Date().toISOString().split('T')[0],
      });
    }
    setErrors({});
  }, [transactionToEdit, isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.description) newErrors.description = 'Description is required';
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Valid amount > 0 is required';
    }
    if (!formData.date) newErrors.date = 'Date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const transaction = {
      ...formData,
      amount: parseFloat(formData.amount),
    };

    if (transactionToEdit) {
      editTransaction(transactionToEdit.id, transaction);
    } else {
      addTransaction({
        ...transaction,
        id: `txn_${Date.now()}`,
      });
    }
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const setType = (type) => setFormData(prev => ({ ...prev, type }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={transactionToEdit ? 'Adjust Record' : 'Record Transaction'}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} className="rounded-2xl px-6 font-bold tracking-tight uppercase text-xs">
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="rounded-2xl px-8 font-black tracking-tight uppercase text-xs shadow-xl shadow-indigo-600/20 active:scale-95">
            {transactionToEdit ? 'Update Feed' : 'Post Transaction'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-8 py-2">
        <div className="space-y-4">
           {/* Type Toggle */}
           <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl border-2 border-transparent shadow-inner">
             {['income', 'expense'].map((t) => (
               <button
                 key={t}
                 type="button"
                 onClick={() => setType(t)}
                 className={twMerge(
                   "flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-tight transition-all duration-300",
                   formData.type === t 
                     ? (t === 'income' ? 'bg-white dark:bg-emerald-500 text-emerald-600 dark:text-white shadow-xl scale-100' : 'bg-white dark:bg-indigo-500 text-indigo-600 dark:text-white shadow-xl scale-100')
                     : 'text-slate-400 hover:text-slate-600'
                 )}
               >
                 {t}
               </button>
             ))}
           </div>

          <div>
            <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2.5 ml-1">
              Description
            </label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="e.g. Amazon Cloud Services"
              className={twMerge(
                "w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-500/30 focus:bg-white dark:focus:bg-slate-800 rounded-2xl outline-none text-slate-900 dark:text-slate-100 font-bold tracking-tight transition-all shadow-sm",
                errors.description && "border-rose-500/30 ring-4 ring-rose-500/5"
              )}
            />
            {errors.description && <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-2 ml-1">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2.5 ml-1">
                Settlement Amount
              </label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-lg font-black text-slate-400">$</span>
                <input
                  type="number"
                  step="0.01"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="0.00"
                  className={twMerge(
                    "w-full pl-10 pr-5 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-500/30 focus:bg-white dark:focus:bg-slate-800 rounded-2xl outline-none text-xl font-black text-slate-900 dark:text-slate-100 tabular-nums transition-all shadow-sm",
                    errors.amount && "border-rose-500/30 ring-4 ring-rose-500/5"
                  )}
                />
              </div>
              {errors.amount && <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-2 ml-1">{errors.amount}</p>}
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2.5 ml-1">
                Asset Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-500/30 focus:bg-white dark:focus:bg-slate-800 rounded-2xl outline-none text-slate-900 dark:text-slate-100 font-bold transition-all shadow-sm cursor-pointer appearance-none"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2.5 ml-1">
              Payment Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={twMerge(
                "w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-500/30 focus:bg-white dark:focus:bg-slate-800 rounded-2xl outline-none text-slate-900 dark:text-slate-100 font-bold transition-all shadow-sm",
                errors.date && "border-rose-500/30 ring-4 ring-rose-500/5"
              )}
            />
            {errors.date && <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest mt-2 ml-1">{errors.date}</p>}
          </div>
        </div>
      </form>
    </Modal>
  );
};
