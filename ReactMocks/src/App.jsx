import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import UC001_EmployeeSearch from './components/UC001_EmployeeSearch';
import UC002_MultipleSelection from './components/UC002_MultipleSelection';
import UC003_QuickView from './components/UC003_QuickView';
import UC004_AdvancedFiltering from './components/UC004_AdvancedFiltering';
import UC005_ExportFunctionality from './components/UC005_ExportFunctionality';
import UC006_EmployeeProfile from './components/UC006_EmployeeProfile';
import UC007_ReportGeneration from './components/UC007_ReportGeneration';
import UC008_CompatibilityDiagnosis from './components/UC008_CompatibilityDiagnosis';
import UC009_TeamBuilding from './components/UC009_TeamBuilding';
import UC010_SimilaritySearch from './components/UC010_SimilaritySearch';
import UC011_AdminDashboard from './components/UC011_AdminDashboard';

const App = () => {
  const [activeUseCase, setActiveUseCase] = useState('UC001');

  const useCases = [
    {
      id: 'UC001',
      title: 'UC001: 社員検索',
      description: '基本的な社員検索機能',
      component: UC001_EmployeeSearch,
      icon: '🔍'
    },
    {
      id: 'UC002',
      title: 'UC002: 複数選択',
      description: 'チーム分析のための複数社員選択',
      component: UC002_MultipleSelection,
      icon: '✅'
    },
    {
      id: 'UC003',
      title: 'UC003: クイックビュー',
      description: 'ホバー・タップによる簡易プロフィール表示',
      component: UC003_QuickView,
      icon: '👁️'
    },
    {
      id: 'UC004',
      title: 'UC004: 高度な検索',
      description: '詳細条件による高度な検索機能',
      component: UC004_AdvancedFiltering,
      icon: '🔎'
    },
    {
      id: 'UC005',
      title: 'UC005: エクスポート',
      description: '検索結果のエクスポート機能',
      component: UC005_ExportFunctionality,
      icon: '📊'
    },
    {
      id: 'UC006',
      title: 'UC006: 社員プロフィール',
      description: '個別社員の詳細プロフィール表示',
      component: UC006_EmployeeProfile,
      icon: '👤'
    },
    {
      id: 'UC007',
      title: 'UC007: 取扱説明書生成',
      description: 'AI による社員取扱説明書の生成',
      component: UC007_ReportGeneration,
      icon: '📄'
    },
    {
      id: 'UC008',
      title: 'UC008: 相性診断',
      description: '2名の社員の相性分析',
      component: UC008_CompatibilityDiagnosis,
      icon: '💕'
    },
    {
      id: 'UC009',
      title: 'UC009: チームビルディング',
      description: 'チーム構成の最適化提案',
      component: UC009_TeamBuilding,
      icon: '🏗️'
    },
    {
      id: 'UC010',
      title: 'UC010: 類似検索',
      description: '類似・補完関係社員の検索',
      component: UC010_SimilaritySearch,
      icon: '🔄'
    },
    {
      id: 'UC011',
      title: 'UC011: 管理者機能',
      description: 'システム管理・監視機能',
      component: UC011_AdminDashboard,
      icon: '⚙️'
    }
  ];

  const ActiveComponent = useCases.find(uc => uc.id === activeUseCase)?.component;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">
                社員特性分析システム - React Mock
              </h1>
            </div>
            <div className="text-sm text-gray-500">
              従業員: 5人 | 部署: 6部署 | 全11ユースケース実装済み
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto py-3">
            {useCases.map((useCase) => (
              <motion.button
                key={useCase.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveUseCase(useCase.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                  activeUseCase === useCase.id
                    ? 'bg-blue-100 text-blue-700 border border-blue-200'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <span className="text-lg">{useCase.icon}</span>
                <div className="text-left">
                  <div className="font-medium">{useCase.title}</div>
                  <div className="text-xs text-gray-500">{useCase.description}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeUseCase}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {ActiveComponent && <ActiveComponent />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">システム概要</h3>
              <p className="text-sm text-gray-600">
                ストレングスファインダー34資質とFFS理論5因子を活用した
                従業員の特性分析・マッチングシステムのReactモックアプリケーション
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">技術仕様</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>React 18 + Framer Motion</li>
                <li>TailwindCSS</li>
                <li>Webpack + Babel</li>
                <li>レスポンシブデザイン対応</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">ユースケース</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>UC001: 基本検索機能</li>
                <li>UC002: 複数選択・チーム分析</li>
                <li>UC003: クイックビュー</li>
                <li>UC004: 高度な検索</li>
                <li>UC005: データエクスポート</li>
                <li>UC006: 社員プロフィール</li>
                <li>UC007: 取扱説明書生成</li>
                <li>UC008: 相性診断</li>
                <li>UC009: チームビルディング</li>
                <li>UC010: 類似検索</li>
                <li>UC011: 管理者機能</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-center text-sm text-gray-500">
              © 2025 社員特性分析システム - React Interactive Mock
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;