import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { employees, ffsFactors } from '../data/mockData';

const UC008_CompatibilityDiagnosis = () => {
  const [step, setStep] = useState(1); // 1: selection, 2: analysis, 3: result
  const [selectedEmployees, setSelectedEmployees] = useState([null, null]);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [compatibilityScore, setCompatibilityScore] = useState(0);

  const handleEmployeeSelect = (index, employeeId) => {
    const newSelected = [...selectedEmployees];
    newSelected[index] = employees.find(emp => emp.id === parseInt(employeeId));
    setSelectedEmployees(newSelected);
  };

  const startAnalysis = () => {
    if (!selectedEmployees[0] || !selectedEmployees[1]) {
      alert('2名の社員を選択してください');
      return;
    }
    if (selectedEmployees[0].id === selectedEmployees[1].id) {
      alert('異なる社員を選択してください');
      return;
    }
    
    setStep(2);
    setAnalysisProgress(0);
    simulateAnalysis();
  };

  const simulateAnalysis = () => {
    const interval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setCompatibilityScore(Math.floor(Math.random() * 40) + 60); // 60-100%
          setTimeout(() => {
            setStep(3);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 600);
  };

  const getCompatibilityLevel = (score) => {
    if (score >= 90) return { level: '非常に良好', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 80) return { level: '良好', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (score >= 70) return { level: '普通', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { level: '要注意', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const renderRadarChart = () => {
    const emp1 = selectedEmployees[0];
    const emp2 = selectedEmployees[1];
    
    if (!emp1 || !emp2) return null;

    return (
      <div className="relative w-64 h-64 mx-auto">
        <svg className="w-full h-full" viewBox="0 0 200 200">
          {/* Grid */}
          <g className="stroke-gray-300 fill-none">
            {[20, 40, 60, 80, 100].map(radius => (
              <circle key={radius} cx="100" cy="100" r={radius} strokeWidth="1" />
            ))}
            {ffsFactors.map((factor, index) => {
              const angle = (index * 72 - 90) * Math.PI / 180;
              const x = 100 + Math.cos(angle) * 100;
              const y = 100 + Math.sin(angle) * 100;
              return (
                <line key={factor.key} x1="100" y1="100" x2={x} y2={y} strokeWidth="1" />
              );
            })}
          </g>
          
          {/* Data lines */}
          <g className="fill-none">
            {/* Employee 1 */}
            <polygon
              points={ffsFactors.map((factor, index) => {
                const angle = (index * 72 - 90) * Math.PI / 180;
                const value = emp1.ffsScores[factor.key] * 16.67; // Scale to 100
                const x = 100 + Math.cos(angle) * value;
                const y = 100 + Math.sin(angle) * value;
                return `${x},${y}`;
              }).join(' ')}
              className="stroke-blue-500 fill-blue-500 fill-opacity-20"
              strokeWidth="2"
            />
            
            {/* Employee 2 */}
            <polygon
              points={ffsFactors.map((factor, index) => {
                const angle = (index * 72 - 90) * Math.PI / 180;
                const value = emp2.ffsScores[factor.key] * 16.67; // Scale to 100
                const x = 100 + Math.cos(angle) * value;
                const y = 100 + Math.sin(angle) * value;
                return `${x},${y}`;
              }).join(' ')}
              className="stroke-red-500 fill-red-500 fill-opacity-20"
              strokeWidth="2"
            />
          </g>
          
          {/* Labels */}
          <g className="text-xs font-medium fill-gray-700">
            {ffsFactors.map((factor, index) => {
              const angle = (index * 72 - 90) * Math.PI / 180;
              const x = 100 + Math.cos(angle) * 120;
              const y = 100 + Math.sin(angle) * 120;
              return (
                <text key={factor.key} x={x} y={y} textAnchor="middle" dominantBaseline="middle">
                  {factor.label}
                </text>
              );
            })}
          </g>
        </svg>
      </div>
    );
  };

  const reset = () => {
    setStep(1);
    setSelectedEmployees([null, null]);
    setAnalysisProgress(0);
    setCompatibilityScore(0);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">相性診断</h2>
        <p className="text-gray-600">2名の社員の相性を分析し、協働のためのアドバイスを提供します</p>
      </div>

      <AnimatePresence mode="wait">
        {/* Employee Selection */}
        {step === 1 && (
          <motion.div
            key="selection"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">社員選択</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Employee 1 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    社員A
                  </label>
                  <select
                    value={selectedEmployees[0]?.id || ''}
                    onChange={(e) => handleEmployeeSelect(0, e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">社員を選択...</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name}（{emp.department}）
                      </option>
                    ))}
                  </select>
                  
                  {selectedEmployees[0] && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 p-4 bg-blue-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedEmployees[0].avatar}`}>
                          <span className="text-sm font-bold text-white">
                            {selectedEmployees[0].name.split(' ')[0]}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{selectedEmployees[0].name}</h4>
                          <p className="text-sm text-gray-600">{selectedEmployees[0].department}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Employee 2 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    社員B
                  </label>
                  <select
                    value={selectedEmployees[1]?.id || ''}
                    onChange={(e) => handleEmployeeSelect(1, e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">社員を選択...</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name}（{emp.department}）
                      </option>
                    ))}
                  </select>
                  
                  {selectedEmployees[1] && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 p-4 bg-red-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedEmployees[1].avatar}`}>
                          <span className="text-sm font-bold text-white">
                            {selectedEmployees[1].name.split(' ')[0]}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{selectedEmployees[1].name}</h4>
                          <p className="text-sm text-gray-600">{selectedEmployees[1].department}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
              
              <div className="mt-6 flex justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startAnalysis}
                  disabled={!selectedEmployees[0] || !selectedEmployees[1]}
                  className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  相性分析を開始
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Analysis Progress */}
        {step === 2 && (
          <motion.div
            key="analysis"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">相性分析中...</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">特性データ収集</span>
                <span className="text-sm font-medium text-green-600">完了</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">相性スコア算出</span>
                <span className="text-sm font-medium text-blue-600">処理中...</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">AI分析生成</span>
                <span className="text-sm font-medium text-gray-400">待機中</span>
              </div>
              
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">分析進捗</span>
                  <span className="text-sm text-gray-600">{analysisProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${analysisProgress}%` }}
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Analysis Results */}
        {step === 3 && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-6"
          >
            {/* Compatibility Score */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">相性スコア</h3>
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${selectedEmployees[0]?.avatar}`}>
                    <span className="text-lg font-bold text-white">
                      {selectedEmployees[0]?.name.split(' ')[0]}
                    </span>
                  </div>
                  <div className="text-2xl text-gray-400">×</div>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${selectedEmployees[1]?.avatar}`}>
                    <span className="text-lg font-bold text-white">
                      {selectedEmployees[1]?.name.split(' ')[0]}
                    </span>
                  </div>
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="text-4xl font-bold text-blue-600 mb-2"
                >
                  {compatibilityScore}%
                </motion.div>
                <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${getCompatibilityLevel(compatibilityScore).bg} ${getCompatibilityLevel(compatibilityScore).color}`}>
                  {getCompatibilityLevel(compatibilityScore).level}
                </div>
              </div>
            </div>

            {/* Radar Chart */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">FFS特性比較</h3>
              {renderRadarChart()}
              <div className="flex justify-center space-x-6 mt-4">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <span className="text-sm text-gray-600">{selectedEmployees[0]?.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span className="text-sm text-gray-600">{selectedEmployees[1]?.name}</span>
                </div>
              </div>
            </div>

            {/* Analysis Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">共通点</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">責任感を持って業務に取り組む</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">チームワークを重視する</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">安定性を好む傾向</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">補完関係</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">分析力と実行力のバランス</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">慎重さと積極性の組み合わせ</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">創造性と論理性の融合</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">協働アドバイス</h3>
              <div className="space-y-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">効果的な協働方法</h4>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>• 定期的な情報共有とフィードバック</li>
                    <li>• 役割分担を明確にした協働</li>
                    <li>• お互いの強みを活かした業務配分</li>
                  </ul>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-medium text-yellow-900 mb-2">注意点</h4>
                  <ul className="text-sm text-yellow-800 space-y-1">
                    <li>• 意思決定スピードの違いに配慮</li>
                    <li>• コミュニケーションスタイルの調整</li>
                    <li>• 価値観の違いを理解し尊重</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={reset}
                className="px-6 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700"
              >
                新しい相性診断
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => alert('詳細レポートを生成します')}
                className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                詳細レポート生成
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UC008_CompatibilityDiagnosis;