import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { employees, strengthsFinderTraits, ffsFactors } from '../data/mockData';

const UC010_SimilaritySearch = () => {
  const [searchType, setSearchType] = useState('employee'); // employee, traits, team
  const [baseEmployee, setBaseEmployee] = useState(null);
  const [selectedTraits, setSelectedTraits] = useState([]);
  const [idealProfile, setIdealProfile] = useState({
    concentration: 5,
    acceptance: 5,
    discrimination: 5,
    diffusion: 5,
    preservation: 5
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleTraitToggle = (trait) => {
    setSelectedTraits(prev => 
      prev.includes(trait) 
        ? prev.filter(t => t !== trait)
        : [...prev, trait]
    );
  };

  const handleProfileChange = (factor, value) => {
    setIdealProfile(prev => ({
      ...prev,
      [factor]: parseInt(value)
    }));
  };

  const performSearch = () => {
    if (searchType === 'employee' && !baseEmployee) {
      alert('基準となる社員を選択してください');
      return;
    }
    if (searchType === 'traits' && selectedTraits.length === 0) {
      alert('検索する資質を選択してください');
      return;
    }

    setIsSearching(true);
    setTimeout(() => {
      const mockResults = generateMockResults();
      setSearchResults(mockResults);
      setIsSearching(false);
    }, 1500);
  };

  const generateMockResults = () => {
    const results = employees.map(emp => ({
      ...emp,
      similarity: Math.floor(Math.random() * 40) + 60, // 60-100%
      matchType: Math.random() > 0.6 ? 'similar' : 'complementary',
      keyMatches: emp.strengthsFinderTop.slice(0, 2)
    }));

    // Remove base employee from results if searching by employee
    if (searchType === 'employee' && baseEmployee) {
      return results.filter(emp => emp.id !== baseEmployee.id)
        .sort((a, b) => b.similarity - a.similarity);
    }

    return results.sort((a, b) => b.similarity - a.similarity);
  };

  const getMatchTypeLabel = (type) => {
    switch (type) {
      case 'similar':
        return { label: '類似', color: 'text-blue-600', bg: 'bg-blue-100' };
      case 'complementary':
        return { label: '補完', color: 'text-green-600', bg: 'bg-green-100' };
      default:
        return { label: 'その他', color: 'text-gray-600', bg: 'bg-gray-100' };
    }
  };

  const getSimilarityColor = (similarity) => {
    if (similarity >= 90) return 'text-green-600';
    if (similarity >= 80) return 'text-blue-600';
    if (similarity >= 70) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const reset = () => {
    setBaseEmployee(null);
    setSelectedTraits([]);
    setIdealProfile({
      concentration: 5,
      acceptance: 5,
      discrimination: 5,
      diffusion: 5,
      preservation: 5
    });
    setSearchResults([]);
    setIsSearching(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">類似・補完関係社員検索</h2>
        <p className="text-gray-600">特性の類似性や補完関係に基づいて最適な人材を検索します</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Search Configuration */}
        <div className="lg:col-span-1 space-y-6">
          {/* Search Type Selection */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">検索タイプ</h3>
            <div className="space-y-3">
              <motion.label
                whileHover={{ scale: 1.02 }}
                className="flex items-center cursor-pointer"
              >
                <input
                  type="radio"
                  name="searchType"
                  value="employee"
                  checked={searchType === 'employee'}
                  onChange={(e) => setSearchType(e.target.value)}
                  className="mr-3"
                />
                <div>
                  <span className="font-medium">社員ベース</span>
                  <p className="text-sm text-gray-600">特定の社員と類似・補完関係の人材を検索</p>
                </div>
              </motion.label>
              <motion.label
                whileHover={{ scale: 1.02 }}
                className="flex items-center cursor-pointer"
              >
                <input
                  type="radio"
                  name="searchType"
                  value="traits"
                  checked={searchType === 'traits'}
                  onChange={(e) => setSearchType(e.target.value)}
                  className="mr-3"
                />
                <div>
                  <span className="font-medium">特性ベース</span>
                  <p className="text-sm text-gray-600">特定の資質を持つ人材を検索</p>
                </div>
              </motion.label>
              <motion.label
                whileHover={{ scale: 1.02 }}
                className="flex items-center cursor-pointer"
              >
                <input
                  type="radio"
                  name="searchType"
                  value="team"
                  checked={searchType === 'team'}
                  onChange={(e) => setSearchType(e.target.value)}
                  className="mr-3"
                />
                <div>
                  <span className="font-medium">チーム補完</span>
                  <p className="text-sm text-gray-600">理想的なプロファイルに基づく検索</p>
                </div>
              </motion.label>
            </div>
          </div>

          {/* Employee-based Search */}
          {searchType === 'employee' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">基準社員選択</h3>
              <select
                value={baseEmployee?.id || ''}
                onChange={(e) => setBaseEmployee(employees.find(emp => emp.id === parseInt(e.target.value)))}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">社員を選択...</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}（{emp.department}）
                  </option>
                ))}
              </select>
              
              {baseEmployee && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${baseEmployee.avatar}`}>
                      <span className="text-sm font-bold text-white">
                        {baseEmployee.name.split(' ')[0]}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{baseEmployee.name}</h4>
                      <p className="text-sm text-gray-600">{baseEmployee.department}</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs text-gray-500 mb-1">上位資質</p>
                    <div className="flex flex-wrap gap-1">
                      {baseEmployee.strengthsFinderTop.slice(0, 3).map(trait => (
                        <span key={trait} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* Traits-based Search */}
          {searchType === 'traits' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                資質選択 ({selectedTraits.length}個選択)
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {strengthsFinderTraits.map(trait => (
                  <motion.label
                    key={trait}
                    whileHover={{ scale: 1.02 }}
                    className={`flex items-center p-2 rounded cursor-pointer transition-colors ${
                      selectedTraits.includes(trait) 
                        ? 'bg-blue-50 border border-blue-200' 
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedTraits.includes(trait)}
                      onChange={() => handleTraitToggle(trait)}
                      className="mr-3"
                    />
                    <span className="text-sm">{trait}</span>
                  </motion.label>
                ))}
              </div>
            </div>
          )}

          {/* Team Complement Search */}
          {searchType === 'team' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">理想プロファイル</h3>
              <div className="space-y-4">
                {ffsFactors.map(factor => (
                  <div key={factor.key}>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-gray-700">
                        {factor.label}
                      </label>
                      <span className="text-sm text-gray-600">
                        {idealProfile[factor.key]}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={idealProfile[factor.key]}
                      onChange={(e) => handleProfileChange(factor.key, e.target.value)}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Search Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={performSearch}
            disabled={isSearching}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {isSearching ? '検索中...' : '検索実行'}
          </motion.button>

          {searchResults.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={reset}
              className="w-full px-6 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              検索条件リセット
            </motion.button>
          )}
        </div>

        {/* Search Results */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">検索結果</h3>
            
            {isSearching ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-2 text-gray-600">検索中...</p>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">検索条件を設定して検索を実行してください</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-sm text-gray-600 mb-4">
                  {searchResults.length}件の結果が見つかりました
                </div>
                
                <AnimatePresence>
                  {searchResults.map((employee, index) => (
                    <motion.div
                      key={employee.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${employee.avatar}`}>
                            <span className="text-lg font-bold text-white">
                              {employee.name.split(' ')[0]}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{employee.name}</h4>
                            <p className="text-sm text-gray-600">{employee.department} | {employee.position}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className={`text-lg font-semibold ${getSimilarityColor(employee.similarity)}`}>
                              {employee.similarity}%
                            </div>
                            <div className={`text-xs px-2 py-1 rounded ${getMatchTypeLabel(employee.matchType).bg} ${getMatchTypeLabel(employee.matchType).color}`}>
                              {getMatchTypeLabel(employee.matchType).label}
                            </div>
                          </div>
                          
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => alert(`${employee.name}の詳細プロフィールを表示`)}
                            className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                          >
                            詳細
                          </motion.button>
                        </div>
                      </div>
                      
                      <div className="mt-3 flex items-center justify-between">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">マッチング資質</p>
                          <div className="flex space-x-1">
                            {employee.keyMatches.map(trait => (
                              <span key={trait} className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                                {trait}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-xs text-gray-500">推奨シナリオ</p>
                          <p className="text-xs text-gray-700">
                            {employee.matchType === 'similar' ? 'メンタリング・協働' : 'チーム補完・新規プロジェクト'}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UC010_SimilaritySearch;