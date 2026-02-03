import React from 'react';
import { Brain } from 'lucide-react';
import Button from '../../components/ui/Button';

const Welcome = ({ onEnter }) => (
    <div className="h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-6 max-w-xs">
            <div className="bg-blue-600 w-20 h-20 rounded-3xl mx-auto flex items-center justify-center shadow-xl rotate-3">
                <Brain className="text-white w-10 h-10" />
            </div>
            <div>
                <h1 className="text-3xl font-black text-slate-800">NeuroFit</h1>
                <p className="text-slate-400">Ginástica para o cérebro</p>
            </div>
            <Button size="large" onClick={onEnter}>Entrar</Button>
        </div>
    </div>
);

export default Welcome;
