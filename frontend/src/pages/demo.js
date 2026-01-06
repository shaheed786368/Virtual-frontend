import React, { useState } from 'react';
import { PageLoader, ComponentLoader, MiniLoader, ProductCardSkeleton, NavbarSkeleton } from '../components/common/LoadingFallback';

const DemoPage = () => {
  const [showPageLoader, setShowPageLoader] = useState(false);
  const [showComponentLoader, setShowComponentLoader] = useState(false);
  const [showMiniLoader, setShowMiniLoader] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [showNavbarSkeleton, setShowNavbarSkeleton] = useState(false);
  const [throwError, setThrowError] = useState(false);

  // This will trigger the error boundary
  if (throwError) {
    throw new Error('This is a demo error to test ErrorBoundary!');
  }

  const simulateLoading = (setter, duration = 3000) => {
    setter(true);
    setTimeout(() => setter(false), duration);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            🎨 Lazy Loading & Fallback Demo
          </h1>
          <p className="text-gray-600 mb-6">
            Click the buttons below to see different loading states and error handling
          </p>

          {/* Control Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <button
              onClick={() => simulateLoading(setShowPageLoader)}
              className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-md"
            >
              Show Page Loader (3s)
            </button>

            <button
              onClick={() => simulateLoading(setShowComponentLoader)}
              className="bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-md"
            >
              Show Component Loader (3s)
            </button>

            <button
              onClick={() => simulateLoading(setShowMiniLoader)}
              className="bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-md"
            >
              Show Mini Loader (3s)
            </button>

            <button
              onClick={() => simulateLoading(setShowSkeleton)}
              className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-md"
            >
              Show Product Skeleton (3s)
            </button>

            <button
              onClick={() => simulateLoading(setShowNavbarSkeleton)}
              className="bg-pink-500 hover:bg-pink-600 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-md"
            >
              Show Navbar Skeleton (3s)
            </button>

            <button
              onClick={() => setThrowError(true)}
              className="bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-md"
            >
              Trigger Error Boundary
            </button>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8">
            <h3 className="font-bold text-blue-800 mb-2">📝 How to Test Lazy Loading:</h3>
            <ol className="list-decimal list-inside text-blue-700 space-y-2">
              <li>Open DevTools (F12) → Go to "Network" tab</li>
              <li>Enable "Slow 3G" throttling from the dropdown</li>
              <li>Click on different navigation links (Products, About, Contact, etc.)</li>
              <li>Watch the PageLoader appear while chunks download</li>
              <li>See individual JS chunks loading in Network tab</li>
            </ol>
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-8">
            <h3 className="font-bold text-green-800 mb-2">✅ What to Look For:</h3>
            <ul className="list-disc list-inside text-green-700 space-y-2">
              <li><strong>Network Tab:</strong> See files like "1.chunk.js", "2.chunk.js" loading on demand</li>
              <li><strong>Loading Indicator:</strong> Spinning logo appears during navigation</li>
              <li><strong>Bundle Size:</strong> Initial bundle is much smaller</li>
              <li><strong>Error Recovery:</strong> Click "Trigger Error" to see error handling</li>
            </ul>
          </div>
        </div>

        {/* Demo Areas */}
        {showPageLoader && (
          <div className="fixed inset-0 z-50">
            <PageLoader />
          </div>
        )}

        {showComponentLoader && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-xl font-bold mb-4">Component Loader Demo</h2>
            <ComponentLoader />
          </div>
        )}

        {showMiniLoader && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-xl font-bold mb-4">Mini Loader Demo</h2>
            <div className="flex items-center space-x-4">
              <button className="bg-gray-300 text-gray-600 px-4 py-2 rounded-lg flex items-center">
                <MiniLoader />
                <span className="ml-2">Loading...</span>
              </button>
            </div>
          </div>
        )}

        {showNavbarSkeleton && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 px-4">Navbar Skeleton Demo</h2>
            <NavbarSkeleton />
          </div>
        )}

        {showSkeleton && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-xl font-bold mb-4">Product Card Skeleton Demo</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ProductCardSkeleton />
              <ProductCardSkeleton />
              <ProductCardSkeleton />
            </div>
          </div>
        )}

        {/* Real-time Bundle Analysis */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            📊 Bundle Analysis (Production Build)
          </h2>
          
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h3 className="font-semibold text-gray-700 mb-2">To see actual bundle sizes:</h3>
            <div className="bg-gray-800 text-green-400 p-4 rounded font-mono text-sm">
              <div>npm run build</div>
              <div>npm install -g serve</div>
              <div>serve -s build</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-bold text-blue-800 mb-2">Before Lazy Loading</h4>
              <p className="text-3xl font-bold text-blue-600">~500KB</p>
              <p className="text-sm text-blue-700">Single large bundle</p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-bold text-green-800 mb-2">After Lazy Loading</h4>
              <p className="text-3xl font-bold text-green-600">~150KB</p>
              <p className="text-sm text-green-700">Initial + smaller chunks</p>
            </div>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
          <h3 className="font-bold text-yellow-800 mb-3 flex items-center">
            <span className="text-2xl mr-2">💡</span>
            Quick Tips
          </h3>
          <ul className="space-y-2 text-yellow-700">
            <li>• <strong>Slow Network:</strong> Use DevTools throttling to see loaders clearly</li>
            <li>• <strong>Cache:</strong> Hard refresh (Ctrl+Shift+R) to see fresh loading</li>
            <li>• <strong>Network Tab:</strong> Filter by "JS" to see chunk loading</li>
            <li>• <strong>Performance:</strong> Use Lighthouse to measure improvements</li>
            <li>• <strong>Error Testing:</strong> Click red button safely - ErrorBoundary will catch it</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DemoPage;
