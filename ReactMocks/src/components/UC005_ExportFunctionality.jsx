import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { employees } from '../data/mockData';

const UC005_ExportFunctionality = () => {
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [exportFormat, setExportFormat] = useState('csv');
  const [exportItems, setExportItems] = useState({
    basic: true,
    strengthsfinder: true,
    ffs: true,
    activity: false
  });
  const [detailLevel, setDetailLevel] = useState('summary');
  const [exportProgress, setExportProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);
  const [exportError, setExportError] = useState(false);
  const [exportType, setExportType] = useState('all'); // 'all', 'selected', 'current'

  const handleEmployeeToggle = (employeeId) => {
    setSelectedEmployees(prev =>
      prev.includes(employeeId)
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId]
    );
  };

  const handleExportClick = (type) => {
    setExportType(type);
    setShowExportDialog(true);
  };

  const handleExportItemToggle = (item) => {
    setExportItems(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  const calculateFileSize = () => {
    const targetCount = exportType === 'selected' ? selectedEmployees.length : employees.length;
    const baseSize = targetCount * 0.5; // Base size per employee
    const multiplier = detailLevel === 'summary' ? 1 : detailLevel === 'detailed' ? 1.5 : 2.5;
    const formatMultiplier = exportFormat === 'csv' ? 1 : exportFormat === 'excel' ? 1.5 : 2;
    return Math.round(baseSize * multiplier * formatMultiplier);
  };

  const calculateGenerationTime = () => {
    const targetCount = exportType === 'selected' ? selectedEmployees.length : employees.length;
    return Math.ceil(targetCount / 10);
  };

  const startExport = async () => {
    setIsExporting(true);
    setExportProgress(0);
    setExportError(false);

    try {
      // Simulate export process
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));
        setExportProgress(i);
      }
      
      setIsExporting(false);
      setExportComplete(true);
    } catch (error) {
      setIsExporting(false);
      setExportError(true);
    }
  };

  const getExportFileName = () => {
    const timestamp = new Date().toISOString().slice(0, 10);
    const typePrefix = exportType === 'selected' ? 'selected_' : exportType === 'current' ? 'filtered_' : '';
    return `${typePrefix}employee_list_${timestamp}.${exportFormat}`;
  };

  const getTargetCount = () => {
    return exportType === 'selected' ? selectedEmployees.length : employees.length;
  };

  const formatOptions = [
    {
      value: 'csv',
      label: 'CSV',
      description: '汎用的なデータ形式',
      icon: '📊'
    },
    {
      value: 'excel',
      label: 'Excel',
      description: 'グラフ・フィルター付き',
      icon: '📈'
    },
    {
      value: 'pdf',
      label: 'PDF',
      description: '印刷・共有向け',
      icon: '📄'
    }
  ];

  const detailOptions = [
    {
      value: 'summary',
      label: 'サマリー',
      description: '上位5資質のみ、主要な情報のみ'
    },
    {
      value: 'detailed',
      label: '詳細',
      description: '全34資質、5因子の詳細データ'
    },
    {
      value: 'complete',
      label: '完全',
      description: '全データ、コメント、履歴も含む'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">社員一覧</h2>
        <p className="text-gray-600">検索結果をファイルとしてエクスポートできます</p>
      </div>

      {/* Export Actions */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow p-6 mb-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              現在の検索結果: <span className="font-semibold">{employees.length}人</span>
            </span>
            <span className="text-sm text-gray-600">|</span>
            <span className="text-sm text-gray-600">
              選択中: <span className="font-semibold">{selectedEmployees.length}人</span>
            </span>
          </div>
          <div className="flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleExportClick('all')}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 flex items-center"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              全件エクスポート
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleExportClick('selected')}
              disabled={selectedEmployees.length === 0}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              選択した社員のみエクスポート
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Sample Employee List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-lg shadow overflow-hidden"
      >
        <div className="p-4 bg-gray-50 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">社員一覧</h3>
            <span className="text-sm text-gray-600">{employees.length}件の検索結果</span>
          </div>
        </div>
        <div className="divide-y divide-gray-200">
          {employees.map((employee, index) => (
            <motion.div
              key={employee.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={selectedEmployees.includes(employee.id)}
                    onChange={() => handleEmployeeToggle(employee.id)}
                    className="h-4 w-4 text-blue-600 rounded"
                  />
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${employee.avatar}`}>
                    <span className="text-sm font-semibold">{employee.name.split(' ')[0]}</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{employee.name}</h4>
                    <p className="text-sm text-gray-600">{employee.department} | {employee.position}</p>
                  </div>
                </div>
                <div className="flex space-x-1">
                  {employee.strengthsFinderTop.slice(0, 2).map((trait, i) => (
                    <span
                      key={trait}
                      className={`text-xs px-2 py-1 rounded ${
                        i === 0 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Export Dialog */}
      <AnimatePresence>
        {showExportDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50"
            onClick={() => setShowExportDialog(false)}
          >
            <div className="flex items-center justify-center min-h-full p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Dialog Header */}
                <div className="flex items-center justify-between p-6 border-b">
                  <h3 className="text-lg font-semibold text-gray-900">データエクスポート</h3>
                  <button
                    onClick={() => setShowExportDialog(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                  </button>
                </div>

                {/* Dialog Content */}
                <div className="p-6 space-y-6">
                  {/* Export Format Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">エクスポート形式</label>
                    <div className="grid grid-cols-3 gap-3">
                      {formatOptions.map(format => (
                        <motion.label
                          key={format.value}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`flex items-center p-3 border rounded-md cursor-pointer transition-colors ${
                            exportFormat === format.value
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          <input
                            type="radio"
                            checked={exportFormat === format.value}
                            onChange={() => setExportFormat(format.value)}
                            className="mr-3"
                          />
                          <div>
                            <div className="flex items-center">
                              <span className="mr-2">{format.icon}</span>
                              <span className="font-medium text-sm">{format.label}</span>
                            </div>
                            <div className="text-xs text-gray-500">{format.description}</div>
                          </div>
                        </motion.label>
                      ))}
                    </div>
                  </div>

                  {/* Export Items Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">エクスポート項目</label>
                    <div className="space-y-2">
                      {[
                        { key: 'basic', label: '基本情報（氏名、部署、役職、入社年等）' },
                        { key: 'strengthsfinder', label: 'ストレングスファインダー結果' },
                        { key: 'ffs', label: 'FFS理論5因子データ' },
                        { key: 'activity', label: '活動履歴（最終ログイン、プロフィール更新等）' }
                      ].map(item => (
                        <motion.label
                          key={item.key}
                          whileHover={{ scale: 1.01 }}
                          className="flex items-center p-2 rounded hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={exportItems[item.key]}
                            onChange={() => handleExportItemToggle(item.key)}
                            className="mr-2 h-4 w-4 text-blue-600 rounded"
                          />
                          <span className="text-sm">{item.label}</span>
                        </motion.label>
                      ))}
                    </div>
                  </div>

                  {/* Detail Level Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">詳細レベル</label>
                    <div className="space-y-2">
                      {detailOptions.map(option => (
                        <motion.label
                          key={option.value}
                          whileHover={{ scale: 1.01 }}
                          className="flex items-start p-2 rounded hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="radio"
                            checked={detailLevel === option.value}
                            onChange={() => setDetailLevel(option.value)}
                            className="mr-2 mt-1"
                          />
                          <div>
                            <div className="text-sm font-medium">{option.label}</div>
                            <div className="text-xs text-gray-500">{option.description}</div>
                          </div>
                        </motion.label>
                      ))}
                    </div>
                  </div>

                  {/* Export Preview */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gray-50 border rounded-md p-4"
                  >
                    <h4 className="text-sm font-semibold text-gray-800 mb-2">エクスポート内容プレビュー</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div>対象件数: <span className="font-semibold">{getTargetCount()}件</span></div>
                      <div>形式: <span className="font-semibold">{exportFormat.toUpperCase()}</span></div>
                      <div>予想ファイルサイズ: <span className="font-semibold">約 {calculateFileSize()} KB</span></div>
                      <div>推定生成時間: <span className="font-semibold">約 {calculateGenerationTime()} 秒</span></div>
                    </div>
                  </motion.div>

                  {/* Data Protection Notice */}
                  <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-yellow-800">データ保護について</h3>
                        <p className="mt-1 text-sm text-yellow-700">
                          エクスポートされたファイルには個人情報が含まれます。適切な管理をお願いします。
                          ファイルは7日後に自動削除されます。
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dialog Footer */}
                <div className="flex items-center justify-between p-6 border-t bg-gray-50">
                  <div className="flex space-x-2">
                    <label className="flex items-center text-sm text-gray-600">
                      <input type="checkbox" className="mr-2 h-4 w-4 text-blue-600 rounded" />
                      定期エクスポート設定
                    </label>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setShowExportDialog(false)}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      キャンセル
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={startExport}
                      className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                    >
                      エクスポート実行
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Export Progress Modal */}
      <AnimatePresence>
        {isExporting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 overflow-y-auto bg-black bg-opacity-50"
          >
            <div className="flex items-center justify-center min-h-full p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-lg shadow-xl max-w-md w-full p-6"
              >
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">ファイルを生成中...</h3>
                  <p className="text-sm text-gray-600 mb-4">しばらくお待ちください</p>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${exportProgress}%` }}
                      className="bg-blue-600 h-2 rounded-full"
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-2">{exportProgress}% 完了</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Export Complete Modal */}
      <AnimatePresence>
        {exportComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 overflow-y-auto bg-black bg-opacity-50"
          >
            <div className="flex items-center justify-center min-h-full p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-lg shadow-xl max-w-md w-full p-6"
              >
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-green-100 rounded-full"
                  >
                    <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">エクスポート完了</h3>
                  <p className="text-sm text-gray-600 mb-4">ファイルの準備ができました</p>
                  <div className="bg-gray-50 border rounded-md p-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>{getExportFileName()}</span>
                      <span className="text-gray-500">{calculateFileSize()} KB</span>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => {
                        setExportComplete(false);
                        setShowExportDialog(false);
                      }}
                      className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      閉じる
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => alert('ファイルをダウンロードしました')}
                      className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                    >
                      ダウンロード
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UC005_ExportFunctionality;