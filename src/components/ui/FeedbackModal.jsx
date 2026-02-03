import React from 'react';
import { Smile, Frown } from 'lucide-react';
import Button from './Button';

const FeedbackModal = ({ message, isOpen, onClose, type = 'error' }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 text-center animate-in zoom-in slide-in-from-bottom-8 duration-300">
                <div className={`w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center ${type === 'error' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                    {type === 'error' ? <Frown size={48} /> : <Smile size={48} />}
                </div>
                <h2 className="text-2xl font-black text-slate-800 mb-4">{message}</h2>
                <Button size="large" variant={type === 'error' ? 'primary' : 'success'} onClick={onClose} className="w-full">
                    Entendido
                </Button>
            </div>
        </div>
    );
};

export default FeedbackModal;
