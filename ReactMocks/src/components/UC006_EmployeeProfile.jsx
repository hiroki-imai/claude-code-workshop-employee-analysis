import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { employees, strengthsFinderTraits, ffsFactors } from '../data/mockData';

const UC006_EmployeeProfile = () => {
  const [selectedEmployee, setSelectedEmployee] = useState(employees[0]);
  const [editMode, setEditMode] = useState(false);
  const [showCompatibilityModal, setShowCompatibilityModal] = useState(false);
  const [isRegeneratingAI, setIsRegeneratingAI] = useState(false);
  const [selfComment, setSelfComment] = useState('チームワークを大切にし、メンバーの個性を理解して協力することを心がけています。責任感を持って業務に取り組み、目標達成に向けて継続的に努力しています。');

  const handleSaveProfile = () => {
    alert('プロフィールを保存しました');
    setEditMode(false);
  };

  const handleGenerateReport = () => {
    alert('取扱説明書の生成を開始します');
  };

  const handleCompatibilityCheck = () => {
    alert('相性診断機能に遷移します');
    setShowCompatibilityModal(false);
  };

  const handleRegenerateAI = () => {
    setIsRegeneratingAI(true);
    setTimeout(() => {
      setIsRegeneratingAI(false);
      alert('AI解説を再生成しました');
    }, 2000);
  };

  const renderFFSChart = (ffsScores) => {
    return (
      <div className="space-y-4">
        {ffsFactors.map((factor) => (
          <div key={factor.key} className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">{factor.label}</span>
            <div className="flex items-center space-x-2">
              <div className="w-20 bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${factor.color}`}
                  style={{ width: `${(ffsScores[factor.key] / 6) * 100}%` }}
                />
              </div>
              <span className="text-sm text-gray-600 w-8">{ffsScores[factor.key]}.0</span>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center text-blue-600 hover:text-blue-800"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            社員一覧に戻る
          </motion.button>
        </div>
        <div className="flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGenerateReport}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
          >
            取扱説明書を生成
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCompatibilityModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            相性診断
          </motion.button>
        </div>
      </div>

      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow p-6 mb-6"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-6">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center ${selectedEmployee.avatar}`}>
              <span className="text-2xl font-bold text-white">
                {selectedEmployee.name.split(' ')[0]}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{selectedEmployee.name}</h1>
              <p className="text-gray-600 mt-1">{selectedEmployee.department} / {selectedEmployee.position}</p>
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                <span>入社年: {selectedEmployee.joinYear}年</span>
                <span>年齢: {selectedEmployee.age}歳</span>
                <span>最終ログイン: {selectedEmployee.lastLogin}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">閲覧可能</span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setEditMode(!editMode)}
              className="text-blue-600 hover:text-blue-800"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* ストレングスファインダー */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">ストレングスファインダー</h2>
              <button className="text-sm text-blue-600 hover:text-blue-800">詳細を見る</button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">上位5資質</span>
                <span className="text-sm text-gray-500">順位</span>
              </div>
              <div className="space-y-2">
                {selectedEmployee.strengthsFinderTop.map((trait, index) => (
                  <motion.div
                    key={trait}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className={`flex items-center justify-between p-2 rounded ${
                      index === 0 ? 'bg-green-50' :
                      index === 1 ? 'bg-blue-50' :
                      index === 2 ? 'bg-purple-50' :
                      index === 3 ? 'bg-orange-50' :
                      'bg-pink-50'
                    }`}
                  >
                    <span className={`font-medium ${
                      index === 0 ? 'text-green-800' :
                      index === 1 ? 'text-blue-800' :
                      index === 2 ? 'text-purple-800' :
                      index === 3 ? 'text-orange-800' :
                      'text-pink-800'
                    }`}>
                      {trait}
                    </span>
                    <span className={`text-sm ${
                      index === 0 ? 'text-green-600' :
                      index === 1 ? 'text-blue-600' :
                      index === 2 ? 'text-purple-600' :
                      index === 3 ? 'text-orange-600' :
                      'text-pink-600'
                    }`}>
                      {index + 1}位
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 自己コメント */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-3">自己コメント</h3>
            <AnimatePresence mode="wait">
              {!editMode ? (
                <motion.div
                  key="view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {selfComment}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="edit"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  <textarea
                    value={selfComment}
                    onChange={(e) => setSelfComment(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows="4"
                    placeholder="自己コメントを入力してください..."
                  />
                  <div className="flex justify-end space-x-2">
                    <button
                      onClick={() => setEditMode(false)}
                      className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      キャンセル
                    </button>
                    <button
                      onClick={handleSaveProfile}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      保存
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* FFS理論5因子 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">FFS理論5因子</h2>
            {renderFFSChart(selectedEmployee.ffsScores)}
          </motion.div>

          {/* AI生成解説 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">AI生成特性解説</h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleRegenerateAI}
                disabled={isRegeneratingAI}
                className="text-sm text-blue-600 hover:text-blue-800 flex items-center disabled:opacity-50"
              >
                <svg className={`w-4 h-4 mr-1 ${isRegeneratingAI ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                {isRegeneratingAI ? '生成中...' : '再生成'}
              </motion.button>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">一般的特徴</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  責任感が強く、チームの調和を重視する性格です。個人の特性を理解し、それぞれに適した接し方を心がけます。
                  目標達成に向けて継続的に取り組み、安定した成果を出す傾向があります。
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">効果的な接し方</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• 具体的で明確な期待値を伝える</li>
                  <li>• 個人の意見を尊重し、時間を与える</li>
                  <li>• チーム全体の調和を重視したアプローチ</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">推奨マネジメント</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• 段階的な目標設定で成果を積み重ねる</li>
                  <li>• 定期的な1on1で個別サポートを提供</li>
                  <li>• チームメンバーの調整役として活用</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 相性診断モーダル */}
      <AnimatePresence>
        {showCompatibilityModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg max-w-md w-full p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">相性診断</h3>
                <button
                  onClick={() => setShowCompatibilityModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    相性診断する相手を選択
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option value="">社員を選択...</option>
                    {employees.filter(emp => emp.id !== selectedEmployee.id).map(emp => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name}（{emp.department}）
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => setShowCompatibilityModal(false)}
                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    キャンセル
                  </button>
                  <button
                    onClick={handleCompatibilityCheck}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    診断開始
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UC006_EmployeeProfile;