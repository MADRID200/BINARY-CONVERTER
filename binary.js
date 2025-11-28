import React, { useState, useEffect } from 'react';
import { Calculator, ArrowRight, Copy, Trash2, Binary, ChevronDown, ChevronUp } from 'lucide-react';

export default function App() {
  const [decimalStr, setDecimalStr] = useState('');
  const [binary, setBinary] = useState('');
  const [steps, setSteps] = useState([]);
  const [showSteps, setShowSteps] = useState(true);
  const [error, setError] = useState('');

  const calculateBinary = (inputVal) => {
    setError('');
    
    if (!inputVal) {
      setBinary('');
      setSteps([]);
      return;
    }

    const num = parseInt(inputVal, 10);

    if (isNaN(num)) {
      setError('Please enter a valid number');
      setBinary('');
      setSteps([]);
      return;
    }

    if (num < 0) {
      setError('Positive integers only for this simple converter');
      setBinary('');
      setSteps([]);
      return;
    }

    if (num === 0) {
      setBinary('0');
      setSteps([{ dividend: 0, quotient: 0, remainder: 0 }]);
      return;
    }

    // Standard Divide by 2 algorithm
    let current = num;
    let binaryResult = '';
    const calculationSteps = [];

    while (current > 0) {
      const quotient = Math.floor(current / 2);
      const remainder = current % 2;
      
      calculationSteps.push({
        dividend: current,
        quotient: quotient,
        remainder: remainder
      });

      binaryResult = remainder + binaryResult;
      current = quotient;
    }

    setBinary(binaryResult);
    setSteps(calculationSteps);
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    // Only allow digits
    if (val === '' || /^\d+$/.test(val)) {
      setDecimalStr(val);
      calculateBinary(val);
    }
  };

  const copyToClipboard = () => {
    if (binary) {
      const el = document.createElement('textarea');
      el.value = binary;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      
      // Visual feedback could be added here, but simplicity is key
    }
  };

  const clearAll = () => {
    setDecimalStr('');
    setBinary('');
    setSteps([]);
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-8 font-sans selection:bg-cyan-500 selection:text-white">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="flex items-center gap-3 mb-8 border-b border-slate-700 pb-6">
          <div className="p-3 bg-cyan-500 rounded-xl shadow-lg shadow-cyan-500/20">
            <Binary size={32} className="text-slate-900" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Decimal to Binary
            </h1>
            <p className="text-slate-400 text-sm">Interactive base-2 converter</p>
          </div>
        </header>

        {/* Main Converter Card */}
        <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            
            {/* Input Section */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-400 uppercase tracking-wider">
                Decimal Number (Base 10)
              </label>
              <div className="relative group">
                <input
                  type="text"
                  value={decimalStr}
                  onChange={handleInputChange}
                  placeholder="e.g. 42"
                  className="w-full bg-slate-900 border-2 border-slate-700 rounded-xl px-4 py-4 text-3xl font-mono text-cyan-400 focus:border-cyan-500 focus:ring-0 focus:outline-none transition-all placeholder:text-slate-700"
                />
                {decimalStr && (
                  <button 
                    onClick={clearAll}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
            </div>

            {/* Arrow Divider (Desktop) */}
            <div className="hidden md:flex justify-center text-slate-600">
              <ArrowRight size={32} />
            </div>

            {/* Output Section */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-400 uppercase tracking-wider">
                Binary Result (Base 2)
              </label>
              <div className="relative group">
                <div className="w-full bg-slate-900/50 border-2 border-dashed border-slate-700 rounded-xl px-4 py-4 min-h-[80px] flex items-center overflow-x-auto">
                  <span className={`text-3xl font-mono ${binary ? 'text-green-400' : 'text-slate-700'}`}>
                    {binary || '0000'}
                  </span>
                </div>
                {binary && (
                  <button 
                    onClick={copyToClipboard}
                    className="absolute right-2 top-2 p-2 bg-slate-800 rounded-lg border border-slate-600 hover:bg-slate-700 hover:text-green-400 transition-all shadow-lg"
                    title="Copy to Clipboard"
                  >
                    <Copy size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Explanation / Steps Section */}
        {binary && steps.length > 0 && (
          <div className="bg-slate-800 rounded-2xl shadow-xl border border-slate-700 overflow-hidden">
            <button 
              onClick={() => setShowSteps(!showSteps)}
              className="w-full flex items-center justify-between p-6 hover:bg-slate-700/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Calculator size={20} className="text-cyan-400" />
                <h3 className="font-semibold text-lg text-slate-200">Calculation Steps</h3>
              </div>
              {showSteps ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
            </button>
            
            {showSteps && (
              <div className="p-6 pt-0 border-t border-slate-700/50 bg-slate-800/50">
                <div className="mt-6 mb-4 p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-200 text-sm">
                  <p>
                    <strong>Method:</strong> Divide the number by 2 repeatedly. Keep track of the remainder (0 or 1). 
                    The binary result is the sequence of remainders read from <strong>bottom to top</strong> (last remainder is the first bit).
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr>
                        <th className="pb-3 text-slate-400 font-medium text-sm border-b border-slate-700">Operation</th>
                        <th className="pb-3 text-slate-400 font-medium text-sm border-b border-slate-700">Quotient</th>
                        <th className="pb-3 text-slate-400 font-medium text-sm border-b border-slate-700">Remainder</th>
                        <th className="pb-3 text-slate-400 font-medium text-sm border-b border-slate-700 text-right">Bit Value</th>
                      </tr>
                    </thead>
                    <tbody className="font-mono text-sm">
                      {steps.map((step, index) => (
                        <tr key={index} className="group hover:bg-slate-700/30 transition-colors">
                          <td className="py-3 text-slate-300 border-b border-slate-700/50">
                            {step.dividend} ÷ 2
                          </td>
                          <td className="py-3 text-slate-300 border-b border-slate-700/50">
                            {step.quotient}
                          </td>
                          <td className="py-3 text-slate-300 border-b border-slate-700/50">
                            <span className="inline-block px-2 py-1 rounded bg-slate-700 text-slate-300">
                              {step.dividend} % 2 = <strong>{step.remainder}</strong>
                            </span>
                          </td>
                          <td className="py-3 text-right border-b border-slate-700/50">
                             <span className={`font-bold text-lg ${index === steps.length - 1 ? 'text-green-400' : 'text-cyan-400'}`}>
                               {step.remainder}
                             </span>
                             {index === steps.length - 1 && <span className="text-xs text-slate-500 ml-2">(MSB)</span>}
                             {index === 0 && <span className="text-xs text-slate-500 ml-2">(LSB)</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="mt-6 flex justify-center">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xs text-slate-500 uppercase tracking-widest">Reading Direction</span>
                    <div className="h-12 w-0.5 bg-gradient-to-t from-green-400 to-transparent"></div>
                    <p className="font-mono text-xl text-green-400 tracking-[0.2em]">{binary}</p>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}