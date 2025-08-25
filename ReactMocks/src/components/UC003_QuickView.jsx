import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { employees, ffsFactors } from '../data/mockData';

const UC003_QuickView = () => {
  const [quickViewData, setQuickViewData] = useState(null);
  const [quickViewPosition, setQuickViewPosition] = useState({ x: 0, y: 0 });
  const [showQuickView, setShowQuickView] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const hoverTimeoutRef = useRef(null);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMouseEnter = (employee, event) => {
    if (isMobile) return;

    clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setQuickViewData(employee);
      setQuickViewPosition({ x: event.clientX, y: event.clientY });
      setShowQuickView(true);
    }, 500);
  };

  const handleMouseLeave = () => {
    clearTimeout(hoverTimeoutRef.current);
    setShowQuickView(false);
  };

  const handleMobileClick = (employee) => {
    if (isMobile) {
      setQuickViewData(employee);
      setShowModal(true);
    }
  };

  const renderFFSChart = (ffsScores, isLarge = false) => {
    const baseWidth = isLarge ? 'w-6' : 'w-3';
    const baseHeight = isLarge ? 8 : 4;
    
    return (
      <div className={`flex items-end space-x-2 ${isLarge ? 'h-16' : 'h-8'}`}>
        {ffsFactors.map((factor) => (
          <div key={factor.key} className="flex flex-col items-center">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${ffsScores[factor.key] * baseHeight}px` }}
              transition={{ duration: 0.5, delay: Math.random() * 0.2 }}
              className={`${baseWidth} ${factor.color} rounded-sm`}
              title={factor.label}
            />
            {isLarge && (
              <span className="text-xs text-gray-500 mt-1">{factor.label.slice(0, 2)}</span>
            )}
          </div>
        ))}
      </div>
    );
  };

  const QuickViewContent = ({ employee, isModal = false }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={isModal ? '' : 'w-96'}
    >
      {/* Header */}
      <div className="flex items-center space-x-3 mb-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${employee.avatar}`}>
          <span className="text-lg font-semibold">{employee.name.split(' ')[0]}</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{employee.name}</h3>
          <p className="text-sm text-gray-600">{employee.department} | {employee.position}</p>
        </div>
      </div>

      {/* Top Traits */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">上位資質</h4>
        <div className="flex flex-wrap gap-1">
          {employee.strengthsFinderTop.map((trait, i) => (
            <motion.span
              key={trait}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`text-xs px-2 py-1 rounded ${
                i === 0 ? 'bg-green-100 text-green-800' :
                i === 1 ? 'bg-blue-100 text-blue-800' :
                'bg-purple-100 text-purple-800'
              }`}
            >
              {trait}
            </motion.span>
          ))}
        </div>
      </div>

      {/* FFS Chart */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">FFS特性</h4>
        {renderFFSChart(employee.ffsScores, true)}
      </div>

      {/* Last Login */}
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          <span className="font-medium">最終ログイン:</span> {employee.lastLogin}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => alert(`${employee.name}の詳細プロフィールを表示`)}
          className="flex-1 bg-blue-600 text-white text-sm px-3 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          詳細を見る
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => alert(`${employee.name}との相性診断を開始`)}
          className="flex-1 bg-green-600 text-white text-sm px-3 py-2 rounded-md hover:bg-green-700 transition-colors"
        >
          相性診断
        </motion.button>
      </div>
    </motion.div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">社員一覧</h2>
        <p className="text-gray-600">
          {isMobile 
            ? '社員をタップすると簡易プロフィールが表示されます' 
            : '社員の行にカーソルを合わせると簡易プロフィールが表示されます'
          }
        </p>
      </div>

      {/* Employee List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-lg shadow overflow-hidden"
      >
        <div className="grid grid-cols-1 divide-y divide-gray-200">
          {employees.map((employee, index) => (
            <motion.div
              key={employee.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 hover:bg-gray-50 cursor-pointer relative transition-colors duration-200"
              onMouseEnter={(e) => handleMouseEnter(employee, e)}
              onMouseLeave={handleMouseLeave}
              onClick={() => handleMobileClick(employee)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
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
                  <div className="text-right">
                    <button className="text-blue-600 hover:text-blue-800 text-sm">詳細を見る</button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quick View Popup (Desktop) */}
      <AnimatePresence>
        {showQuickView && !isMobile && quickViewData && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed z-50 bg-white rounded-lg shadow-xl border border-gray-200 p-6 pointer-events-none"
            style={{
              left: `${Math.min(quickViewPosition.x - 200, window.innerWidth - 400)}px`,
              top: `${Math.min(quickViewPosition.y - 100, window.innerHeight - 300)}px`,
            }}
          >
            <QuickViewContent employee={quickViewData} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick View Modal (Mobile) */}
      <AnimatePresence>
        {showModal && isMobile && quickViewData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50"
            onClick={() => setShowModal(false)}
          >
            <div className="flex items-center justify-center min-h-full p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-6"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <QuickViewContent employee={quickViewData} isModal={true} />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4"
      >
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">使い方</h3>
            <div className="mt-1 text-sm text-blue-700">
              <ul className="list-disc list-inside space-y-1">
                {isMobile ? (
                  <>
                    <li>社員の行をタップすると簡易プロフィールが表示されます</li>
                    <li>モーダル内の「詳細を見る」で詳細プロフィールに移動できます</li>
                    <li>「相性診断」で該当社員との相性診断を開始できます</li>
                  </>
                ) : (
                  <>
                    <li>社員の行にマウスカーソルを0.5秒間置くと簡易プロフィールが表示されます</li>
                    <li>ポップアップ内の「詳細を見る」で詳細プロフィールに移動できます</li>
                    <li>「相性診断」で該当社員との相性診断を開始できます</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default UC003_QuickView;