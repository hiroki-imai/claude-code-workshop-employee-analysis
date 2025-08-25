import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { employees, departments, strengthsFinderTraits, ffsFactors } from '../data/mockData';

const UC002_MultipleSelection = () => {
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedTrait, setSelectedTrait] = useState('');
  const [filteredEmployees, setFilteredEmployees] = useState(employees);

  const handleEmployeeToggle = (employeeId) => {
    setSelectedEmployees(prev => {
      const newSelected = prev.includes(employeeId)
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId];
      
      // Update select all checkbox
      setSelectAll(newSelected.length === filteredEmployees.length);
      
      return newSelected;
    });
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedEmployees([]);
      setSelectAll(false);
    } else {
      setSelectedEmployees(filteredEmployees.map(emp => emp.id));
      setSelectAll(true);
    }
  };

  const handleClearSelection = () => {
    setSelectedEmployees([]);
    setSelectAll(false);
  };

  const performSearch = () => {
    let filtered = employees;

    if (searchTerm) {
      filtered = filtered.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedDepartment) {
      filtered = filtered.filter(emp => emp.department === selectedDepartment);
    }

    if (selectedTrait) {
      filtered = filtered.filter(emp =>
        emp.strengthsFinderTop.includes(selectedTrait)
      );
    }

    setFilteredEmployees(filtered);
    
    // Update selection state based on filtered results
    const filteredIds = filtered.map(emp => emp.id);
    setSelectedEmployees(prev => prev.filter(id => filteredIds.includes(id)));
    setSelectAll(false);
  };

  const handleTeamAnalysis = () => {
    // E3: チームビルディング診断機能エラーのシミュレーション
    const isSystemDown = Math.random() < 0.1; // 10%の確率でシステムエラー
    if (isSystemDown) {
      alert('チーム診断機能が一時的に利用できません。時間を置いて再試行してください。');
      return;
    }

    // E4: 権限不足による分析制限のシミュレーション
    const unauthorizedEmployees = selectedEmployees.filter(id => {
      const employee = employees.find(emp => emp.id === id);
      return employee && employee.department === '人事部' && employee.position === '課長';
    });

    if (unauthorizedEmployees.length > 0) {
      const unauthorizedNames = unauthorizedEmployees.map(id => {
        const employee = employees.find(emp => emp.id === id);
        return employee ? employee.name : '';
      }).join(', ');
      alert(`権限のない社員が選択されています: ${unauthorizedNames}\n該当社員の選択を解除してください。`);
      return;
    }

    alert(`選択された${selectedEmployees.length}名の社員でチーム分析を開始します。`);
  };

  const renderFFSChart = (ffsScores) => {
    return (
      <div className="flex space-x-1">
        {ffsFactors.map((factor) => (
          <div
            key={factor.key}
            className={`w-3 rounded-sm ${factor.color}`}
            style={{ height: `${ffsScores[factor.key] * 4}px` }}
            title={factor.label}
          />
        ))}
      </div>
    );
  };

  const getValidationMessage = () => {
    if (selectedEmployees.length < 2) {
      return {
        type: 'warning',
        message: 'チーム分析には2名以上の選択が必要です',
        detail: `現在${selectedEmployees.length}人が選択されています。あと${Math.max(0, 2 - selectedEmployees.length)}人以上選択してください。`
      };
    }
    if (selectedEmployees.length > 20) {
      return {
        type: 'error',
        message: '選択人数が上限を超えています',
        detail: `チーム分析は20名以下で実行してください。現在${selectedEmployees.length}人が選択されています。`
      };
    }
    return null;
  };

  React.useEffect(() => {
    performSearch();
  }, [searchTerm, selectedDepartment, selectedTrait]);

  const validationMessage = getValidationMessage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">社員一覧</h2>
        <p className="text-gray-600">チーム分析する社員を選択してください</p>
      </div>

      {/* Search & Filter Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow p-6 mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">氏名検索</label>
            <input
              type="text"
              placeholder="氏名を入力..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">部署</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {departments.map(dept => (
                <option key={dept.value} value={dept.value}>{dept.label}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">資質検索</label>
            <select
              value={selectedTrait}
              onChange={(e) => setSelectedTrait(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">資質を選択...</option>
              {strengthsFinderTraits.map(trait => (
                <option key={trait} value={trait}>{trait}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="mt-4 flex space-x-2">
          <button
            onClick={performSearch}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            検索
          </button>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedDepartment('');
              setSelectedTrait('');
            }}
            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
          >
            リセット
          </button>
        </div>
      </motion.div>

      {/* Selection Controls */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow p-4 mb-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={selectAll}
                onChange={handleSelectAll}
                className="mr-2 h-4 w-4 text-blue-600 rounded"
              />
              <span className="text-sm font-medium text-gray-700">すべて選択</span>
            </label>
            <motion.span
              key={selectedEmployees.length}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="text-sm text-gray-600"
            >
              選択中: <span className="font-semibold text-blue-600">{selectedEmployees.length}</span>人
            </motion.span>
          </div>
          <div className="flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleTeamAnalysis}
              disabled={selectedEmployees.length < 2 || selectedEmployees.length > 20}
              className={`px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                selectedEmployees.length < 2 || selectedEmployees.length > 20
                  ? 'opacity-50 cursor-not-allowed bg-gray-400 text-white'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              選択した社員でチーム診断
            </motion.button>
            <button
              onClick={handleClearSelection}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
            >
              選択解除
            </button>
          </div>
        </div>
      </motion.div>

      {/* Results Summary */}
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          検索結果: <span className="font-semibold">{filteredEmployees.length}人</span> 見つかりました
        </p>
      </div>

      {/* Employee List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-lg shadow overflow-hidden"
      >
        <div className="grid grid-cols-1 divide-y divide-gray-200">
          <AnimatePresence>
            {filteredEmployees.map((employee, index) => {
              const isSelected = selectedEmployees.includes(employee.id);
              return (
                <motion.div
                  key={employee.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 hover:bg-gray-50 cursor-pointer transition-all duration-200 ${
                    isSelected ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                  }`}
                  onClick={() => handleEmployeeToggle(employee.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <motion.input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleEmployeeToggle(employee.id)}
                        className="h-4 w-4 text-blue-600 rounded"
                        animate={isSelected ? { scale: [1, 1.2, 1] } : {}}
                        transition={{ duration: 0.2 }}
                      />
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${employee.avatar}`}>
                        <span className="text-lg font-semibold">{employee.name.split(' ')[0]}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{employee.name}</h3>
                        <p className="text-sm text-gray-600">{employee.department} | {employee.position}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">上位資質</p>
                        <div className="flex space-x-1">
                          {employee.strengthsFinderTop.map((trait, i) => (
                            <span
                              key={trait}
                              className={`text-xs px-2 py-1 rounded ${
                                i === 0 ? 'bg-green-100 text-green-800' :
                                i === 1 ? 'bg-blue-100 text-blue-800' :
                                'bg-purple-100 text-purple-800'
                              }`}
                            >
                              {trait}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">FFS特性</p>
                        {renderFFSChart(employee.ffsScores)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Validation Messages */}
      <AnimatePresence>
        {validationMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-4"
          >
            <div className={`border rounded-md p-4 ${
              validationMessage.type === 'warning' 
                ? 'bg-yellow-50 border-yellow-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className={`h-5 w-5 ${
                    validationMessage.type === 'warning' 
                      ? 'text-yellow-400' 
                      : 'text-red-400'
                  }`} viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className={`text-sm font-medium ${
                    validationMessage.type === 'warning' 
                      ? 'text-yellow-800' 
                      : 'text-red-800'
                  }`}>
                    {validationMessage.message}
                  </h3>
                  <p className={`mt-1 text-sm ${
                    validationMessage.type === 'warning' 
                      ? 'text-yellow-700' 
                      : 'text-red-700'
                  }`}>
                    {validationMessage.detail}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm text-gray-700">
          <span>1-{filteredEmployees.length}件を表示中（全{filteredEmployees.length}件）</span>
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50" disabled>
            前へ
          </button>
          <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">1</button>
          <button className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50" disabled>
            次へ
          </button>
        </div>
      </div>
    </div>
  );
};

export default UC002_MultipleSelection;