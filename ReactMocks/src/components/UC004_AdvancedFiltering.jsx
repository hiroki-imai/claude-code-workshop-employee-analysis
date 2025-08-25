import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { employees, departments, strengthsFinderTraits, ffsFactors, savedSearches } from '../data/mockData';

const UC004_AdvancedFiltering = () => {
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedTrait, setSelectedTrait] = useState('');
  const [selectedTraits, setSelectedTraits] = useState([]);
  const [selectedDepartments, setSelectedDepartments] = useState([]);
  const [ffsRanges, setFfsRanges] = useState({
    concentration: [0, 10],
    acceptance: [0, 10],
    discrimination: [0, 10],
    diffusion: [0, 10],
    preservation: [0, 10]
  });
  const [joinYearRange, setJoinYearRange] = useState(['', '']);
  const [ageRange, setAgeRange] = useState(['', '']);
  const [selectedPosition, setSelectedPosition] = useState('');
  const [lastLoginFilter, setLastLoginFilter] = useState('');
  const [logicalOperator, setLogicalOperator] = useState('AND');
  const [filteredEmployees, setFilteredEmployees] = useState(employees);
  const [isSearching, setIsSearching] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [saveSearchName, setSaveSearchName] = useState('');

  const performSearch = async () => {
    setIsSearching(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    let filtered = employees;

    // Basic filters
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

    // Advanced filters
    if (selectedTraits.length > 0) {
      filtered = filtered.filter(emp => {
        if (logicalOperator === 'AND') {
          return selectedTraits.every(trait => emp.strengthsFinderTop.includes(trait));
        } else {
          return selectedTraits.some(trait => emp.strengthsFinderTop.includes(trait));
        }
      });
    }

    if (selectedDepartments.length > 0) {
      filtered = filtered.filter(emp => selectedDepartments.includes(emp.department));
    }

    if (joinYearRange[0] || joinYearRange[1]) {
      filtered = filtered.filter(emp => {
        const year = emp.joinYear;
        const start = joinYearRange[0] ? parseInt(joinYearRange[0]) : 0;
        const end = joinYearRange[1] ? parseInt(joinYearRange[1]) : 9999;
        return year >= start && year <= end;
      });
    }

    if (ageRange[0] || ageRange[1]) {
      filtered = filtered.filter(emp => {
        const age = emp.age;
        const start = ageRange[0] ? parseInt(ageRange[0]) : 0;
        const end = ageRange[1] ? parseInt(ageRange[1]) : 999;
        return age >= start && age <= end;
      });
    }

    // FFS ranges
    filtered = filtered.filter(emp => {
      return Object.keys(ffsRanges).every(key => {
        const score = emp.ffsScores[key];
        return score >= ffsRanges[key][0] && score <= ffsRanges[key][1];
      });
    });

    setFilteredEmployees(filtered);
    setIsSearching(false);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedDepartment('');
    setSelectedTrait('');
    setSelectedTraits([]);
    setSelectedDepartments([]);
    setFfsRanges({
      concentration: [0, 10],
      acceptance: [0, 10],
      discrimination: [0, 10],
      diffusion: [0, 10],
      preservation: [0, 10]
    });
    setJoinYearRange(['', '']);
    setAgeRange(['', '']);
    setSelectedPosition('');
    setLastLoginFilter('');
    setLogicalOperator('AND');
    setFilteredEmployees(employees);
  };

  const handleTraitToggle = (trait) => {
    setSelectedTraits(prev =>
      prev.includes(trait)
        ? prev.filter(t => t !== trait)
        : [...prev, trait]
    );
  };

  const handleFFSRangeChange = (factor, index, value) => {
    setFfsRanges(prev => ({
      ...prev,
      [factor]: prev[factor].map((val, i) => i === index ? parseInt(value) : val)
    }));
  };

  const loadSavedSearch = (search) => {
    const { conditions } = search;
    if (conditions.department) {
      setSelectedDepartment(conditions.department);
    }
    if (conditions.traits) {
      setSelectedTraits(conditions.traits);
    }
    alert(`検索条件「${search.name}」を読み込みました`);
  };

  const saveCurrentSearch = () => {
    if (saveSearchName.trim()) {
      alert(`検索条件「${saveSearchName}」を保存しました`);
      setSaveSearchName('');
      setShowSaveDialog(false);
    }
  };

  const calculateMatchScore = (employee) => {
    let score = 100;
    
    // Reduce score based on trait matching
    if (selectedTrait && !employee.strengthsFinderTop.includes(selectedTrait)) {
      score -= 20;
    }
    
    // Random variation for demo
    return Math.max(60, score - Math.random() * 20);
  };

  const activeFiltersCount = [
    searchTerm,
    selectedDepartment,
    selectedTrait,
    selectedTraits.length > 0,
    selectedDepartments.length > 0,
    joinYearRange[0] || joinYearRange[1],
    ageRange[0] || ageRange[1],
    selectedPosition,
    lastLoginFilter
  ].filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">社員一覧</h2>
        <p className="text-gray-600">高度な検索機能で詳細な条件を指定できます</p>
      </div>

      {/* Search Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow p-6 mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">検索条件</h3>
          <div className="flex items-center space-x-4">
            {activeFiltersCount > 0 && (
              <span className="text-sm text-blue-600 font-medium">
                {activeFiltersCount}個の条件が適用中
              </span>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAdvancedSearch(!showAdvancedSearch)}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              {showAdvancedSearch ? '基本検索に戻る' : '高度な検索'}
            </motion.button>
          </div>
        </div>

        {/* Basic Search */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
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

        {/* Advanced Search Panel */}
        <AnimatePresence>
          {showAdvancedSearch && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-gray-200 pt-6 mt-6"
            >
              <h4 className="text-md font-semibold text-gray-900 mb-4">詳細検索条件</h4>
              
              {/* Saved Searches */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">保存された検索条件</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {savedSearches.map(search => (
                    <motion.button
                      key={search.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => loadSavedSearch(search)}
                      className="text-left p-3 border border-gray-200 rounded-md hover:bg-gray-50 hover:border-blue-300 transition-colors"
                    >
                      <div className="font-medium text-sm">{search.name}</div>
                      <div className="text-xs text-gray-500">{search.count}件の結果</div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Basic Information Filters */}
              <div className="mb-6">
                <h5 className="text-sm font-semibold text-gray-800 mb-3">基本情報</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">役職</label>
                    <select
                      value={selectedPosition}
                      onChange={(e) => setSelectedPosition(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">全ての役職</option>
                      <option value="manager">管理職</option>
                      <option value="leader">リーダー</option>
                      <option value="senior">シニア</option>
                      <option value="junior">ジュニア</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">入社年</label>
                    <div className="flex space-x-2">
                      <input
                        type="number"
                        placeholder="2020"
                        value={joinYearRange[0]}
                        onChange={(e) => setJoinYearRange([e.target.value, joinYearRange[1]])}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="flex items-center text-gray-500">〜</span>
                      <input
                        type="number"
                        placeholder="2025"
                        value={joinYearRange[1]}
                        onChange={(e) => setJoinYearRange([joinYearRange[0], e.target.value])}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">年齢</label>
                    <div className="flex space-x-2">
                      <input
                        type="number"
                        placeholder="25"
                        value={ageRange[0]}
                        onChange={(e) => setAgeRange([e.target.value, ageRange[1]])}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="flex items-center text-gray-500">〜</span>
                      <input
                        type="number"
                        placeholder="45"
                        value={ageRange[1]}
                        onChange={(e) => setAgeRange([ageRange[0], e.target.value])}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">最終ログイン</label>
                    <select
                      value={lastLoginFilter}
                      onChange={(e) => setLastLoginFilter(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">指定なし</option>
                      <option value="1day">1日以内</option>
                      <option value="1week">1週間以内</option>
                      <option value="1month">1ヶ月以内</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* StrengthsFinder Filters */}
              <div className="mb-6">
                <h5 className="text-sm font-semibold text-gray-800 mb-3">ストレングスファインダー資質</h5>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">資質選択（複数選択可）</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                    {strengthsFinderTraits.slice(0, 12).map(trait => (
                      <motion.label
                        key={trait}
                        whileHover={{ scale: 1.02 }}
                        className={`flex items-center space-x-2 p-2 rounded border cursor-pointer transition-colors ${
                          selectedTraits.includes(trait) 
                            ? 'bg-blue-50 border-blue-300' 
                            : 'border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selectedTraits.includes(trait)}
                          onChange={() => handleTraitToggle(trait)}
                          className="rounded"
                        />
                        <span className="text-sm">{trait}</span>
                      </motion.label>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">条件の組み合わせ</label>
                    <div className="flex space-x-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          checked={logicalOperator === 'AND'}
                          onChange={() => setLogicalOperator('AND')}
                          className="mr-2"
                        />
                        <span className="text-sm">AND（すべて含む）</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          checked={logicalOperator === 'OR'}
                          onChange={() => setLogicalOperator('OR')}
                          className="mr-2"
                        />
                        <span className="text-sm">OR（いずれか含む）</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* FFS Theory Filters */}
              <div className="mb-6">
                <h5 className="text-sm font-semibold text-gray-800 mb-3">FFS理論5因子</h5>
                <div className="space-y-4">
                  {ffsFactors.map(factor => (
                    <div key={factor.key} className="flex items-center space-x-4">
                      <label className="w-20 text-sm font-medium text-gray-700">
                        {factor.label}
                      </label>
                      <div className="flex-1">
                        <input
                          type="range"
                          min="0"
                          max="10"
                          value={ffsRanges[factor.key][0]}
                          onChange={(e) => handleFFSRangeChange(factor.key, 0, e.target.value)}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                          <span>0</span>
                          <span>5</span>
                          <span>10</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          min="0"
                          max="10"
                          value={ffsRanges[factor.key][0]}
                          onChange={(e) => handleFFSRangeChange(factor.key, 0, e.target.value)}
                          className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
                        />
                        <span className="text-gray-500">〜</span>
                        <input
                          type="number"
                          min="0"
                          max="10"
                          value={ffsRanges[factor.key][1]}
                          onChange={(e) => handleFFSRangeChange(factor.key, 1, e.target.value)}
                          className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Search Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={performSearch}
                    disabled={isSearching}
                    className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                  >
                    {isSearching ? '検索中...' : '詳細検索実行'}
                  </motion.button>
                  <button
                    onClick={resetFilters}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  >
                    条件クリア
                  </button>
                </div>
                <button
                  onClick={() => setShowSaveDialog(true)}
                  className="text-green-600 hover:text-green-800 text-sm font-medium"
                >
                  この検索条件を保存
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Basic Search Action */}
        {!showAdvancedSearch && (
          <div className="flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={performSearch}
              disabled={isSearching}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {isSearching ? '検索中...' : '検索'}
            </motion.button>
            <button
              onClick={resetFilters}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
            >
              リセット
            </button>
          </div>
        )}
      </motion.div>

      {/* Active Filters Display */}
      <AnimatePresence>
        {activeFiltersCount > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-lg shadow p-4 mb-6"
          >
            <h4 className="text-sm font-semibold text-gray-800 mb-2">適用中の条件</h4>
            <div className="flex flex-wrap gap-2">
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
              {selectedTraits.map(trait => (
                <span key={trait} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded flex items-center">
                  資質: {trait}
                  <button
                    onClick={() => handleTraitToggle(trait)}
                    className="ml-1 text-green-600 hover:text-green-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Results */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-lg shadow p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">検索結果</h3>
          <span className="text-sm text-gray-600">{filteredEmployees.length}件見つかりました</span>
        </div>

        {isSearching ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">検索中...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {filteredEmployees.map((employee, index) => {
                const matchScore = Math.round(calculateMatchScore(employee));
                return (
                  <motion.div
                    key={employee.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1 }}
                    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${employee.avatar}`}>
                          <span className="text-sm font-semibold">{employee.name.split(' ')[0]}</span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{employee.name}</h4>
                          <p className="text-sm text-gray-600">{employee.department} | {employee.position}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-xs">
                          <span className={`px-2 py-1 rounded ${
                            matchScore >= 90 ? 'bg-green-100 text-green-800' :
                            matchScore >= 80 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-orange-100 text-orange-800'
                          }`}>
                            マッチ度: {matchScore}%
                          </span>
                        </div>
                        <div className="flex space-x-1">
                          {employee.strengthsFinderTop.slice(0, 2).map((trait, i) => (
                            <span
                              key={trait}
                              className={`text-xs px-2 py-1 rounded ${
                                selectedTraits.includes(trait) ? 'border-2 border-blue-400' : ''
                              } ${
                                i === 0 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                              }`}
                            >
                              {trait}
                            </span>
                          ))}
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

      {/* Save Search Dialog */}
      <AnimatePresence>
        {showSaveDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50"
            onClick={() => setShowSaveDialog(false)}
          >
            <div className="flex items-center justify-center min-h-full p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-lg shadow-xl max-w-md w-full p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">検索条件を保存</h3>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    検索条件名
                  </label>
                  <input
                    type="text"
                    value={saveSearchName}
                    onChange={(e) => setSaveSearchName(e.target.value)}
                    placeholder="例: 営業部の責任感が強い社員"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowSaveDialog(false)}
                    className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    キャンセル
                  </button>
                  <button
                    onClick={saveCurrentSearch}
                    className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                  >
                    保存
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UC004_AdvancedFiltering;