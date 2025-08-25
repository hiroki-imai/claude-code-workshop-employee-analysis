import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { employees, departments, strengthsFinderTraits, ffsFactors } from '../data/mockData';

const UC001_EmployeeSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedTrait, setSelectedTrait] = useState('');
  const [filteredEmployees, setFilteredEmployees] = useState(employees);
  const [isSearching, setIsSearching] = useState(false);

  const performSearch = async () => {
    setIsSearching(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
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
    setIsSearching(false);
  };

  const resetSearch = () => {
    setSearchTerm('');
    setSelectedDepartment('');
    setSelectedTrait('');
    setFilteredEmployees(employees);
  };

  useEffect(() => {
    performSearch();
  }, [searchTerm, selectedDepartment, selectedTrait]);

  const getMatchLevel = (employee) => {
    if (selectedTrait && employee.strengthsFinderTop[0] === selectedTrait) {
      return { level: 'high', text: '高マッチ', color: 'bg-green-100 text-green-800', rank: '1位' };
    } else if (selectedTrait && employee.strengthsFinderTop[1] === selectedTrait) {
      return { level: 'medium', text: '中マッチ', color: 'bg-yellow-100 text-yellow-800', rank: '2位' };
    } else if (selectedTrait && employee.strengthsFinderTop[2] === selectedTrait) {
      return { level: 'medium', text: '中マッチ', color: 'bg-yellow-100 text-yellow-800', rank: '3位' };
    } else if (selectedTrait && employee.strengthsFinderTop.includes(selectedTrait)) {
      return { level: 'low', text: '低マッチ', color: 'bg-orange-100 text-orange-800', rank: '上位外' };
    }
    return null;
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">社員一覧</h2>
        <p className="text-gray-600">社員の特性情報を検索・閲覧できます</p>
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
            disabled={isSearching}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {isSearching ? '検索中...' : '検索'}
          </button>
          <button
            onClick={resetSearch}
            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
          >
            リセット
          </button>
        </div>
      </motion.div>

      {/* Active Filters */}
      <AnimatePresence>
        {(searchTerm || selectedDepartment || selectedTrait) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4"
          >
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">適用中のフィルター:</span>
              <div className="flex space-x-2">
                {searchTerm && (
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded flex items-center">
                    氏名: {searchTerm}
                    <button
                      onClick={() => setSearchTerm('')}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {selectedDepartment && (
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded flex items-center">
                    部署: {selectedDepartment}
                    <button
                      onClick={() => setSelectedDepartment('')}
                      className="ml-1 text-green-600 hover:text-green-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {selectedTrait && (
                  <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded flex items-center">
                    資質: {selectedTrait}
                    <button
                      onClick={() => setSelectedTrait('')}
                      className="ml-1 text-purple-600 hover:text-purple-800"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
        {filteredEmployees.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">該当する社員が見つかりませんでした</h3>
            <p className="text-gray-600 mb-6">検索条件を変更してもう一度お試しください。</p>
            <button
              onClick={resetSearch}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
            >
              検索条件をリセット
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 divide-y divide-gray-200">
            <AnimatePresence>
              {filteredEmployees.map((employee, index) => {
                const matchLevel = getMatchLevel(employee);
                return (
                  <motion.div
                    key={employee.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-6 hover:bg-gray-50 cursor-pointer transition-colors duration-200 ${
                      matchLevel?.level === 'high' ? 'border-l-4 border-green-500' :
                      matchLevel?.level === 'medium' ? 'border-l-4 border-yellow-500' :
                      matchLevel?.level === 'low' ? 'border-l-4 border-orange-500' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${employee.avatar}`}>
                          <span className="text-lg font-semibold">{employee.name.split(' ')[0]}</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{employee.name}</h3>
                          <p className="text-sm text-gray-600">{employee.department} | {employee.position}</p>
                          {matchLevel && (
                            <div className="flex items-center mt-1">
                              <span className={`text-xs px-2 py-1 rounded ${matchLevel.color}`}>
                                {matchLevel.text}
                              </span>
                              <span className="text-xs text-gray-500 ml-2">
                                {selectedTrait}: {matchLevel.rank}
                              </span>
                            </div>
                          )}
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
                                  trait === selectedTrait ? 'border-2 border-green-400' : ''
                                } ${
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
                        <div className="text-right">
                          <button className="text-blue-600 hover:text-blue-800 text-sm">詳細を見る</button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </motion.div>

      {/* Pagination */}
      {filteredEmployees.length > 0 && (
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
      )}
    </div>
  );
};

export default UC001_EmployeeSearch;