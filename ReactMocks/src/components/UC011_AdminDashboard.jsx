import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { employees, departments, strengthsFinderTraits } from '../data/mockData';

const UC011_AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [auditLogs, setAuditLogs] = useState([
    { id: 1, timestamp: '2025-07-11 10:30:00', user: '管理者', action: '社員データ更新', target: '田中 花子', details: 'プロフィール情報更新' },
    { id: 2, timestamp: '2025-07-11 10:15:00', user: '田中 太郎', action: 'プロフィール閲覧', target: '佐藤 次郎', details: '個人プロフィール画面アクセス' },
    { id: 3, timestamp: '2025-07-11 09:45:00', user: '管理者', action: 'AI解説生成', target: 'システム', details: '取扱説明書生成実行' },
    { id: 4, timestamp: '2025-07-11 09:30:00', user: '山田 美咲', action: '相性診断実行', target: '複数社員', details: '2名の社員で相性診断実行' },
    { id: 5, timestamp: '2025-07-11 09:00:00', user: '管理者', action: 'システム設定変更', target: 'AI設定', details: 'プロンプトテンプレート更新' }
  ]);

  const menuItems = [
    { id: 'dashboard', label: 'ダッシュボード', icon: '📊' },
    { id: 'employees', label: '社員管理', icon: '👥' },
    { id: 'master', label: 'マスタ管理', icon: '🔧' },
    { id: 'ai', label: 'AI設定', icon: '🤖' },
    { id: 'audit', label: '監査ログ', icon: '📋' },
    { id: 'system', label: 'システム設定', icon: '⚙️' },
    { id: 'reports', label: 'レポート', icon: '📈' }
  ];

  const systemStats = {
    totalEmployees: employees.length,
    completedProfiles: Math.floor(employees.length * 0.8),
    aiGenerations: 147,
    activeAlerts: 3
  };

  const handleEmployeeEdit = (employee) => {
    setEditingEmployee({ ...employee });
  };

  const handleEmployeeUpdate = () => {
    alert('社員情報を更新しました');
    setEditingEmployee(null);
  };

  const handleEmployeeDelete = (employeeId) => {
    if (confirm('この社員を削除しますか？')) {
      alert('社員を削除しました');
    }
  };

  const handleAddEmployee = () => {
    alert('新しい社員を追加しました');
    setShowAddModal(false);
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-lg shadow p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">登録社員数</p>
              <p className="text-3xl font-bold text-blue-600">{systemStats.totalEmployees}</p>
            </div>
            <div className="text-4xl">👥</div>
          </div>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-lg shadow p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">プロフィール完了率</p>
              <p className="text-3xl font-bold text-green-600">{Math.round(systemStats.completedProfiles / systemStats.totalEmployees * 100)}%</p>
            </div>
            <div className="text-4xl">✅</div>
          </div>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-lg shadow p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">AI生成数</p>
              <p className="text-3xl font-bold text-purple-600">{systemStats.aiGenerations}</p>
            </div>
            <div className="text-4xl">🤖</div>
          </div>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-lg shadow p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">アラート</p>
              <p className="text-3xl font-bold text-red-600">{systemStats.activeAlerts}</p>
            </div>
            <div className="text-4xl">🚨</div>
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">最近のアクティビティ</h3>
        <div className="space-y-3">
          {auditLogs.slice(0, 5).map(log => (
            <div key={log.id} className="flex items-center justify-between py-2 border-b border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{log.action}</p>
                  <p className="text-xs text-gray-500">{log.user} • {log.timestamp}</p>
                </div>
              </div>
              <span className="text-xs text-gray-500">{log.target}</span>
            </div>
          ))}
        </div>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">システム状態</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">データベース</span>
              <span className="text-sm font-medium text-green-600">正常</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">AI サービス</span>
              <span className="text-sm font-medium text-green-600">正常</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">ベクトル検索</span>
              <span className="text-sm font-medium text-yellow-600">警告</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">ファイルストレージ</span>
              <span className="text-sm font-medium text-green-600">正常</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">アラート一覧</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-2 bg-yellow-50 rounded">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-yellow-800">ベクトル検索の応答速度が低下</span>
            </div>
            <div className="flex items-center space-x-3 p-2 bg-blue-50 rounded">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-blue-800">データベースの定期メンテナンス予定</span>
            </div>
            <div className="flex items-center space-x-3 p-2 bg-red-50 rounded">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-sm text-red-800">AI APIの利用制限に近づいています</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderEmployeeManagement = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">社員管理</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          社員追加
        </motion.button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                社員情報
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                部署・役職
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                入社年
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                最終ログイン
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                操作
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {employees.map(employee => (
              <tr key={employee.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${employee.avatar}`}>
                      <span className="text-sm font-bold text-white">
                        {employee.name.split(' ')[0]}
                      </span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                      <div className="text-sm text-gray-500">{employee.age}歳</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{employee.department}</div>
                  <div className="text-sm text-gray-500">{employee.position}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {employee.joinYear}年
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {employee.lastLogin}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEmployeeEdit(employee)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      編集
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEmployeeDelete(employee.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      削除
                    </motion.button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderMasterManagement = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">マスタデータ管理</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-md font-semibold text-gray-900 mb-4">ストレングスファインダー資質</h4>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {strengthsFinderTraits.map((trait, index) => (
              <div key={trait} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                <span className="text-sm text-gray-700">{trait}</span>
                <button className="text-xs text-blue-600 hover:text-blue-800">編集</button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-md font-semibold text-gray-900 mb-4">部署マスタ</h4>
          <div className="space-y-2">
            {departments.filter(dept => dept.value !== '').map(dept => (
              <div key={dept.value} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                <span className="text-sm text-gray-700">{dept.label}</span>
                <button className="text-xs text-blue-600 hover:text-blue-800">編集</button>
              </div>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            新しい部署を追加
          </motion.button>
        </div>
      </div>
    </div>
  );

  const renderAISettings = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">AI設定管理</h3>
      
      <div className="bg-white rounded-lg shadow p-6">
        <h4 className="text-md font-semibold text-gray-900 mb-4">プロンプトテンプレート</h4>
        <div className="space-y-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <h5 className="font-medium text-gray-900 mb-2">個人特性解説</h5>
            <textarea
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows="3"
              defaultValue="以下の特性データを基に、この社員の性格特徴と効果的な接し方を分析してください..."
            />
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <h5 className="font-medium text-gray-900 mb-2">相性診断</h5>
            <textarea
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows="3"
              defaultValue="2名の社員の特性データを比較し、相性や協働のアドバイスを提供してください..."
            />
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <h5 className="font-medium text-gray-900 mb-2">チームビルディング</h5>
            <textarea
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows="3"
              defaultValue="チームメンバーの特性データを分析し、強みと改善点を提示してください..."
            />
          </div>
        </div>
        
        <div className="mt-6 flex justify-end">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => alert('AI設定を更新しました')}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            設定を保存
          </motion.button>
        </div>
      </div>
    </div>
  );

  const renderAuditLogs = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">監査ログ</h3>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                日時
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ユーザー
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                操作
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                対象
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                詳細
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {auditLogs.map(log => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {log.timestamp}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {log.user}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {log.action}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {log.target}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {log.details}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white rounded-lg shadow mr-6">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">管理者メニュー</h2>
            <nav className="space-y-2">
              {menuItems.map(item => (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full text-left px-4 py-2 rounded-md transition-colors ${
                    activeTab === item.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                </motion.button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'dashboard' && renderDashboard()}
              {activeTab === 'employees' && renderEmployeeManagement()}
              {activeTab === 'master' && renderMasterManagement()}
              {activeTab === 'ai' && renderAISettings()}
              {activeTab === 'audit' && renderAuditLogs()}
              {activeTab === 'system' && (
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">システム設定</h3>
                  <p className="text-gray-600">システム設定機能は開発中です。</p>
                </div>
              )}
              {activeTab === 'reports' && (
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">レポート</h3>
                  <p className="text-gray-600">レポート機能は開発中です。</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Add Employee Modal */}
      <AnimatePresence>
        {showAddModal && (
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
              <h3 className="text-lg font-semibold text-gray-900 mb-4">新しい社員を追加</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">氏名</label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="山田 太郎"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">部署</label>
                  <select className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option value="">部署を選択...</option>
                    {departments.filter(dept => dept.value !== '').map(dept => (
                      <option key={dept.value} value={dept.value}>{dept.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">役職</label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="主任"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2 mt-6">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  キャンセル
                </button>
                <button
                  onClick={handleAddEmployee}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  追加
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UC011_AdminDashboard;