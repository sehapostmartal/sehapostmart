"use client";

import { useState, FormEvent } from 'react';
import { Bot } from 'lucide-react';

export default function AiConsultationPage() {
  const [issue, setIssue] = useState('');
  const [showRecommendation, setShowRecommendation] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setShowRecommendation(false); // Hide old recommendation while generating new one

    // Simulate API call with a 2.5-second delay
    setTimeout(() => {
      setShowRecommendation(true); // Show the new recommendation
      setIsLoading(false);
    }, 2500);
  };

  return (
    <main className="container mx-auto px-4 py-12" style={{ fontFamily: 'Tajawal, sans-serif' }}>
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">الطبيب الرقمي الذكي</h1>
        <h2 className="text-2xl text-green-600 font-semibold mb-4">احصل على استشارة مجانية من خبير في طب الأعشاب بخبرة 30 عامًا</h2>
        <p className="text-md text-gray-500 mb-8">
            هذه الأداة مدعومة بالذكاء الاصطناعي ومصممة لتقديم معلومات أولية بناءً على خبرة واسعة في طب الأعشاب. لا تعتبر هذه الاستشارة بديلاً عن التشخيص الطبي المتخصص.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-2xl space-y-6 border border-gray-200">
          <div>
            <label htmlFor="issue" className="block text-lg font-medium text-gray-700 mb-2">
              صف حالتك الصحية هنا بالتفصيل
            </label>
            <textarea
              id="issue"
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              rows={10}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 sm:text-lg"
              placeholder="على سبيل المثال: أعاني من صداع مستمر، وأشعر بالإرهاق الدائم خلال اليوم..."
              required
            />
          </div>
          
          <div className="text-center pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full inline-flex justify-center items-center py-4 px-8 border border-transparent shadow-sm text-xl font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 transition-all duration-300"
            >
              {isLoading ? '...جاري التحليل' : 'ابدأ الاستشارة الآن'}
            </button>
          </div>
        </form>
      </div>

      {showRecommendation && (
        <div className="max-w-3xl mx-auto mt-12 animate-fade-in">
          <div className="bg-green-50 p-8 rounded-lg shadow-2xl border-r-4 border-green-500">
            <div className="flex items-center mb-6">
              <Bot className="h-8 w-8 text-green-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-800">توصية الخبير الرقمي</h2>
            </div>
            <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
              
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">التحليل المبدئي</h3>
                <p>بناءً على وصفك، يبدو أنك تعاني من أعراض قد ترتبط بالإرهاق وقلة النوم، مما يؤثر على مستويات الطاقة والتركيز.</p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">توصيات الأعشاب والمكملات</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>فطر الريشي (جانوديرما):</strong> يُعرف بقدرته على دعم جهاز المناعة ومساعدة الجسم على التكيف مع الإجهاد، مما قد يساهم في تحسين جودة نومك ورفع مستويات الطاقة بشكل عام. (مقترح من منتجات DXN)</li>
                  <li><strong>البابونج:</strong> يساعد على الاسترخاء وتهدئة الأعصاب.</li>
                  <li><strong>اليانسون:</strong> يساهم في تحسين جودة النوم وتخفيف التوتر.</li>
                </ul>
              </div>

              <div className="border-t pt-4 mt-6">
                <h3 className="text-lg font-bold text-red-700 mb-2">إخلاء المسؤولية</h3>
                <p className="text-sm text-red-600 font-semibold">هذه توصية معلوماتية من نظام ذكاء اصطناعي ولا تغني عن استشارة الطبيب المختص. يرجى مراجعة طبيبك قبل البدء في أي نظام علاجي جديد.</p>
              </div>

            </div>
          </div>
        </div>
      )}
    </main>
  );
}
