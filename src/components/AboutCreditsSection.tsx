import React from 'react';

export const AboutCreditsSection: React.FC = () => {
  return (
    <section
      id="credits"
      aria-labelledby="about-credits-heading"
      className="scroll-mt-24 bg-slate-50 border-t border-slate-200 py-14"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 id="about-credits-heading" className="sr-only">
          About 및 Credits
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* About */}
          <div className="md:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="text-lg font-bold text-[#002D56] border-b border-slate-200 pb-3 mb-4">
              About
            </h3>
            <p className="text-sm text-slate-800 leading-relaxed">
              후기 : bloom energy 기업 설명회는 수업용 가상 제품
            </p>
          </div>

          {/* Credits */}
          <div className="md:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="text-lg font-bold text-[#002D56] border-b border-slate-200 pb-3 mb-4">
              Credits
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-800 leading-relaxed">
              <li>내가 한 일 : 기획 , 문구 , 수정 방향</li>
              <li>AI 가 한 일 : Google AI Studio(Gemini) : 구조와 코드, tripo : 3D 모델링</li>
              <li>
                이미지 출처: Bloom Energy Official Media Kit &amp; Technology White Paper / U.S. Department of Energy (DOE)
              </li>
              <li>글꼴 : Noto Sans KR (SIL Open Font License)</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
