import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { employees } from '../data/mockData';

const UC007_ReportGeneration = () => {
  const [selectedEmployee, setSelectedEmployee] = useState(employees[0]);
  const [step, setStep] = useState(1); // 1: options, 2: progress, 3: result
  const [progress, setProgress] = useState(0);
  const [options, setOptions] = useState({
    detailLevel: 'standard',
    screenDisplay: true,
    pdfOutput: false,
    targetAudience: 'colleague'
  });

  const progressSteps = [
    { name: 'データ収集', status: 'completed' },
    { name: '特性分析', status: 'completed' },
    { name: 'AI解説生成', status: 'processing' },
    { name: 'レポート構成', status: 'waiting' },
    { name: 'PDF生成', status: 'waiting' }
  ];

  const startGeneration = () => {
    setStep(2);
    setProgress(0);
    simulateProgress();
  };

  const simulateProgress = () => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setStep(3);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 800);
  };

  const cancelGeneration = () => {
    setStep(1);
    setProgress(0);
    alert('生成を中止しました');
  };

  const downloadPDF = () => {
    alert('PDFファイルをダウンロードします');
  };

  const regenerateReport = () => {
    if (confirm('取扱説明書を再生成しますか？')) {
      setStep(2);
      setProgress(0);
      simulateProgress();
    }
  };

  const getDetailLevelDescription = (level) => {
    switch (level) {
      case 'standard':
        return '主要特性の概要と基本的なアドバイス（5-10分で生成）';
      case 'detailed':
        return '包括的な分析と具体的な活用方法（10-15分で生成）';
      case 'complete':
        return '全データと詳細解説、実践的提案（15-20分で生成）';
      default:
        return '';
    }
  };

  const getTargetAudienceLabel = (audience) => {
    switch (audience) {
      case 'colleague':
        return '同僚向け';
      case 'manager':
        return 'マネージャー向け';
      case 'self':
        return '本人向け';
      default:
        return '';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
            プロフィールに戻る
          </motion.button>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">取扱説明書生成</h1>
      </div>

      {/* Target Employee */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow p-6 mb-6"
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-4">対象社員</h2>
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${selectedEmployee.avatar}`}>
            <span className="text-lg font-bold text-white">
              {selectedEmployee.name.split(' ')[0]}
            </span>
          </div>
          <div>
            <h3 className="font-medium text-gray-900">{selectedEmployee.name}</h3>
            <p className="text-sm text-gray-600">{selectedEmployee.department} / {selectedEmployee.position}</p>
          </div>
        </div>
      </motion.div>

      {/* Generation Options */}
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="options"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-lg shadow p-6 mb-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">生成オプション</h2>
            <div className="space-y-6">
              {/* Detail Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">詳細レベル</label>
                <div className="space-y-2">
                  {[
                    { value: 'standard', label: '標準版' },
                    { value: 'detailed', label: '詳細版' },
                    { value: 'complete', label: '完全版' }
                  ].map((level) => (
                    <motion.label
                      key={level.value}
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="detailLevel"
                        value={level.value}
                        checked={options.detailLevel === level.value}
                        onChange={(e) => setOptions({ ...options, detailLevel: e.target.value })}
                        className="mr-3"
                      />
                      <div>
                        <span className="font-medium">{level.label}</span>
                        <p className="text-sm text-gray-600">{getDetailLevelDescription(level.value)}</p>
                      </div>
                    </motion.label>
                  ))}
                </div>
              </div>

              {/* Output Format */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">出力形式</label>
                <div className="space-y-2">
                  <motion.label
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={options.screenDisplay}
                      onChange={(e) => setOptions({ ...options, screenDisplay: e.target.checked })}
                      className="mr-3"
                    />
                    <span>画面表示</span>
                  </motion.label>
                  <motion.label
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={options.pdfOutput}
                      onChange={(e) => setOptions({ ...options, pdfOutput: e.target.checked })}
                      className="mr-3"
                    />
                    <span>PDFダウンロード</span>
                  </motion.label>
                </div>
              </div>

              {/* Target Audience */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">対象読者</label>
                <select
                  value={options.targetAudience}
                  onChange={(e) => setOptions({ ...options, targetAudience: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="colleague">同僚向け</option>
                  <option value="manager">マネージャー向け</option>
                  <option value="self">本人向け</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(0)}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  キャンセル
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGeneration}
                  disabled={!options.screenDisplay && !options.pdfOutput}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  生成開始
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Progress Screen */}
        {step === 2 && (
          <motion.div
            key="progress"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-white rounded-lg shadow p-6 mb-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">取扱説明書を生成中...</h2>
            <div className="space-y-4">
              {progressSteps.map((step, index) => (
                <div key={step.name} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{step.name}</span>
                  <span className={`text-sm font-medium ${
                    progress >= (index + 1) * 20 
                      ? 'text-green-600' 
                      : progress >= index * 20 
                      ? 'text-blue-600' 
                      : 'text-gray-400'
                  }`}>
                    {progress >= (index + 1) * 20 
                      ? '完了' 
                      : progress >= index * 20 
                      ? '処理中...' 
                      : '待機中'}
                  </span>
                </div>
              ))}
              
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">進捗状況</span>
                  <span className="text-sm text-gray-600">{progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  />
                </div>
              </div>
              
              <div className="flex justify-center mt-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={cancelGeneration}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  生成中止
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Generated Report */}
        {step === 3 && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                {selectedEmployee.name}の取扱説明書
              </h2>
              <div className="flex space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={downloadPDF}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  PDF出力
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={regenerateReport}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  再生成
                </motion.button>
              </div>
            </div>
            
            <div className="space-y-8">
              {/* Executive Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="border-l-4 border-blue-500 pl-4"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">エグゼクティブサマリー</h3>
                <p className="text-gray-700 leading-relaxed">
                  {selectedEmployee.name}さんは責任感が強く、チームの調和を重視するリーダーシップタイプです。
                  個人の特性を理解し、それぞれに適した接し方を心がける協調性があります。
                  目標達成に向けて継続的に取り組む姿勢を持ち、安定した成果を出すことができます。
                </p>
              </motion.div>

              {/* Individual Traits Analysis */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">個人特性分析</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">ストレングスファインダー</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {selectedEmployee.strengthsFinderTop.map((trait, index) => (
                        <li key={trait}>• <strong>{trait}</strong>: {
                          index === 0 ? '約束を守り、信頼される行動' :
                          index === 1 ? '目標に向かって継続的に努力' :
                          index === 2 ? '対立を避け、合意形成を重視' :
                          '特性に応じた行動特性'
                        }</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">FFS理論分析</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• <strong>保全性（{selectedEmployee.ffsScores.preservation}.0）</strong>: 安定性と継続性を重視</li>
                      <li>• <strong>凝縮性（{selectedEmployee.ffsScores.concentration}.0）</strong>: 集中力と完成度の高さ</li>
                      <li>• <strong>受容性（{selectedEmployee.ffsScores.acceptance}.0）</strong>: 他者への理解と共感</li>
                      <li>• <strong>拡散性（{selectedEmployee.ffsScores.diffusion}.0）</strong>: アイデアと創造性</li>
                      <li>• <strong>弁別性（{selectedEmployee.ffsScores.discrimination}.0）</strong>: 分析的思考の特徴</li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              {/* Communication Guide */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">コミュニケーション・ガイド</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-green-800 mb-2">✓ 効果的なアプローチ</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• 具体的で明確な期待値を伝える</li>
                      <li>• 決定前に十分な検討時間を提供</li>
                      <li>• チーム全体の調和を重視した提案</li>
                      <li>• 段階的な目標設定で達成感を醸成</li>
                      <li>• 個人の意見を尊重し、傾聴する</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-red-800 mb-2">✗ 避けるべき対応</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• 急激な変化や即断即決の要求</li>
                      <li>• 攻撃的な言葉や対立的な姿勢</li>
                      <li>• 個人の価値観を軽視する発言</li>
                      <li>• 曖昧な指示や責任の所在不明</li>
                      <li>• チーム分裂を招く議論</li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              {/* Management Guide */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">マネジメント・ガイド</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-2">動機づけのポイント</h4>
                    <p className="text-sm text-blue-800">
                      明確な目標設定と進捗の可視化により、達成感を提供することが重要です。
                      チームメンバーとしての貢献度を評価し、責任感に応える環境を整えましょう。
                    </p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-medium text-green-900 mb-2">成長支援方法</h4>
                    <p className="text-sm text-green-800">
                      定期的な1on1ミーティングで個別サポートを提供し、各メンバーの特性を活かした
                      役割分担を行うことで、リーダーシップスキルの向上を図れます。
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Team Collaboration */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">チーム協働のヒント</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li>• <strong>調整役として活用</strong>: 異なる意見の橋渡し役に適任</li>
                    <li>• <strong>メンター役の推奨</strong>: 新人や若手の指導に向いている</li>
                    <li>• <strong>プロジェクト管理</strong>: 継続的な進捗管理と品質維持が得意</li>
                    <li>• <strong>顧客対応</strong>: 個別のニーズに応じた柔軟な対応ができる</li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UC007_ReportGeneration;