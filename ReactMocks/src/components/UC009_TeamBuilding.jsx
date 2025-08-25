import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { employees, departments } from '../data/mockData';

const UC009_TeamBuilding = () => {
  const [step, setStep] = useState(1); // 1: setup, 2: analysis, 3: results
  const [teamSetupMethod, setTeamSetupMethod] = useState('manual');
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [teamScore, setTeamScore] = useState(0);

  const handleMemberToggle = (employeeId) => {
    setSelectedMembers(prev => {
      const newSelected = prev.includes(employeeId)
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId];
      
      return newSelected.length <= 20 ? newSelected : prev;
    });
  };

  const handleDepartmentSetup = () => {
    if (selectedDepartment) {
      const deptMembers = employees.filter(emp => emp.department === selectedDepartment);
      setSelectedMembers(deptMembers.map(emp => emp.id));
    }
  };

  const startAnalysis = () => {
    if (selectedMembers.length < 2) {
      alert('チーム分析には2名以上のメンバーが必要です');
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
          setTeamScore(Math.floor(Math.random() * 30) + 70); // 70-100
          setTimeout(() => {
            setStep(3);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 600);
  };

  const getTeamMembers = () => {
    return employees.filter(emp => selectedMembers.includes(emp.id));
  };

  const getStrengthsDistribution = () => {
    const teamMembers = getTeamMembers();
    const categories = {
      '実行力': ['責任感', '達成欲', '信念', '公平性', '慎重さ', '規律性', '目標志向', 'アレンジ', '回復志向'],
      '影響力': ['活発性', '指令性', 'コミュニケーション', '競争性', '最上志向', '自己確信', '自我', '社交性'],
      '人間関係構築力': ['適応性', '共感性', '調和性', '包含', '個別化', 'ポジティブ', '親密性'],
      '戦略的思考力': ['分析思考', '原点思考', '未来志向', '着想', '収集心', '内省', '学習欲', '戦略性']
    };
    
    const distribution = {};
    Object.keys(categories).forEach(category => {
      distribution[category] = 0;
      teamMembers.forEach(member => {
        member.strengthsFinderTop.forEach(strength => {
          if (categories[category].includes(strength)) {
            distribution[category]++;
          }
        });
      });
    });
    
    return distribution;
  };

  const getTeamScoreLevel = (score) => {
    if (score >= 90) return { level: '優秀', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 80) return { level: '良好', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (score >= 70) return { level: '平均', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { level: '改善要', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const reset = () => {
    setStep(1);
    setSelectedMembers([]);
    setSelectedDepartment('');
    setAnalysisProgress(0);
    setTeamScore(0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">チームビルディング診断</h2>
        <p className="text-gray-600">チーム構成を分析し、最適化のための提案を行います</p>
      </div>

      <AnimatePresence mode="wait">
        {/* Team Setup */}
        {step === 1 && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Setup Method Selection */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">チーム構成方法</h3>
              <div className="space-y-3">
                <motion.label
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center cursor-pointer"
                >
                  <input
                    type="radio"
                    name="setupMethod"
                    value="manual"
                    checked={teamSetupMethod === 'manual'}
                    onChange={(e) => setTeamSetupMethod(e.target.value)}
                    className="mr-3"
                  />
                  <div>
                    <span className="font-medium">手動選択</span>
                    <p className="text-sm text-gray-600">個別に社員を選択してチームを構成</p>
                  </div>
                </motion.label>
                <motion.label
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center cursor-pointer"
                >
                  <input
                    type="radio"
                    name="setupMethod"
                    value="department"
                    checked={teamSetupMethod === 'department'}
                    onChange={(e) => setTeamSetupMethod(e.target.value)}
                    className="mr-3"
                  />
                  <div>
                    <span className="font-medium">部署選択</span>
                    <p className="text-sm text-gray-600">既存の部署をチームとして分析</p>
                  </div>
                </motion.label>
                <motion.label
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center cursor-pointer"
                >
                  <input
                    type="radio"
                    name="setupMethod"
                    value="project"
                    checked={teamSetupMethod === 'project'}
                    onChange={(e) => setTeamSetupMethod(e.target.value)}
                    className="mr-3"
                  />
                  <div>
                    <span className="font-medium">プロジェクト選択</span>
                    <p className="text-sm text-gray-600">既存のプロジェクトチームを分析</p>
                  </div>
                </motion.label>
              </div>
            </div>

            {/* Team Member Selection */}
            {teamSetupMethod === 'manual' && (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">メンバー選択</h3>
                  <span className="text-sm text-gray-600">
                    選択中: {selectedMembers.length}名 (最大20名)
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {employees.map(employee => (
                    <motion.div
                      key={employee.id}
                      whileHover={{ scale: 1.02 }}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedMembers.includes(employee.id)
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleMemberToggle(employee.id)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${employee.avatar}`}>
                          <span className="text-sm font-bold text-white">
                            {employee.name.split(' ')[0]}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{employee.name}</h4>
                          <p className="text-sm text-gray-600">{employee.department}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Department Selection */}
            {teamSetupMethod === 'department' && (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">部署選択</h3>
                <div className="space-y-4">
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">部署を選択...</option>
                    {departments.filter(dept => dept.value !== '').map(dept => (
                      <option key={dept.value} value={dept.value}>{dept.label}</option>
                    ))}
                  </select>
                  
                  <div className="flex justify-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleDepartmentSetup}
                      disabled={!selectedDepartment}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                    >
                      部署メンバーを設定
                    </motion.button>
                  </div>
                </div>
              </div>
            )}

            {/* Project Selection */}
            {teamSetupMethod === 'project' && (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">プロジェクト選択</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: '新商品開発プロジェクト', members: 8, status: '進行中' },
                    { name: 'システム刷新プロジェクト', members: 12, status: '計画中' },
                    { name: '業務効率化プロジェクト', members: 6, status: '完了' },
                    { name: '顧客満足度向上プロジェクト', members: 10, status: '進行中' }
                  ].map((project, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 cursor-pointer"
                      onClick={() => {
                        setSelectedMembers(employees.slice(0, project.members).map(emp => emp.id));
                      }}
                    >
                      <h4 className="font-medium text-gray-900">{project.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        {project.members}名 • {project.status}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Selected Members Preview */}
            {selectedMembers.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  選択されたメンバー ({selectedMembers.length}名)
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {getTeamMembers().map(member => (
                    <div
                      key={member.id}
                      className="flex items-center space-x-2 bg-blue-50 px-3 py-1 rounded-full"
                    >
                      <span className="text-sm font-medium text-blue-900">{member.name}</span>
                      <button
                        onClick={() => handleMemberToggle(member.id)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={startAnalysis}
                    className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    チーム分析を開始
                  </motion.button>
                </div>
              </div>
            )}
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
            <h3 className="text-lg font-semibold text-gray-900 mb-4">チーム分析中...</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">メンバー特性収集</span>
                <span className="text-sm font-medium text-green-600">完了</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">資質分布分析</span>
                <span className="text-sm font-medium text-blue-600">処理中...</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">チーム力算出</span>
                <span className="text-sm font-medium text-gray-400">待機中</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">最適化提案生成</span>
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
            {/* Team Score */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">チーム力スコア</h3>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="text-4xl font-bold text-blue-600 mb-2"
                >
                  {teamScore}
                </motion.div>
                <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${getTeamScoreLevel(teamScore).bg} ${getTeamScoreLevel(teamScore).color}`}>
                  {getTeamScoreLevel(teamScore).level}
                </div>
              </div>
            </div>

            {/* Strengths Distribution */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">資質分布</h3>
              <div className="space-y-4">
                {Object.entries(getStrengthsDistribution()).map(([category, count]) => (
                  <div key={category} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{category}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${Math.min(count * 10, 100)}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 w-8">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Team Analysis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">チームの強み</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">高い責任感と信頼性</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">優れたコミュニケーション能力</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">バランスの取れた特性分布</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">継続的な学習意欲</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">改善エリア</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">戦略的思考力の強化</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">イノベーション創出力</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">意思決定スピード</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    <span className="text-sm text-gray-700">リスクテイキング能力</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">最適化提案</h3>
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">推奨メンバー追加</h4>
                  <p className="text-sm text-blue-800 mb-2">
                    戦略的思考力を補強するため、以下のような特性を持つメンバーの追加を推奨します：
                  </p>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• 「着想」「戦略性」「未来志向」の資質を持つ人材</li>
                    <li>• 分析的思考と創造性を兼ね備えた人材</li>
                  </ul>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">役割分担最適化</h4>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>• リーダー役: 「指令性」「責任感」の高いメンバー</li>
                    <li>• アイデア創出: 「着想」「学習欲」の高いメンバー</li>
                    <li>• 調整役: 「調和性」「包含」の高いメンバー</li>
                    <li>• 品質管理: 「慎重さ」「規律性」の高いメンバー</li>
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
                新しいチーム分析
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

export default UC009_TeamBuilding;