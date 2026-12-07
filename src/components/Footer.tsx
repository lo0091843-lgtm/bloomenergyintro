import React from 'react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  return (
    <footer className="bg-[#001A33] text-slate-200 py-16 border-t border-white/15 text-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('home')}
                className="text-2xl font-bold tracking-tighter text-white flex items-center cursor-pointer"
              >
                BLOOM<span className="text-[#8CC63F]">.</span>
              </button>
              <span className="px-2 py-0.5 rounded bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-bold">
                공식 사이트 아님
              </span>
            </div>
            <p className="text-slate-100 text-xs leading-relaxed max-w-sm">
              블룸 에너지(Bloom Energy)의 고체산화물(SOFC/SOEC) 기술 원리와 분산 발전 구조를 3D 모델 및 시뮬레이터로 알기 쉽게 정리한 비공식 소개 페이지입니다.
            </p>
            <div className="text-xs text-slate-200 space-y-1">
              <p>안내: 본 페이지는 기업 공식 채널이 아니며, 화면 내 시뮬레이터·상담 양식은 데모용입니다.</p>
              <p>공식 홈페이지: <span className="text-white font-semibold">bloomenergy.com</span></p>
            </div>
          </div>

          {/* Quick Links: Platform */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              기술 소개
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-200">
              <li>
                <button
                  onClick={() => onNavigate('technology')}
                  className="hover:text-[#8CC63F] transition-colors cursor-pointer text-left"
                >
                  SOFC 전기화학 발전 원리
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('technology')}
                  className="hover:text-[#8CC63F] transition-colors cursor-pointer text-left"
                >
                  SOEC 고온 수전해 수소 생산
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('technology')}
                  className="hover:text-[#8CC63F] transition-colors cursor-pointer text-left"
                >
                  블룸 에너지 서버 모듈 구조
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('sustainability')}
                  className="hover:text-[#8CC63F] transition-colors cursor-pointer text-left"
                >
                  무수(Waterless) 냉각 기술
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links: Solutions */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              맞춤 솔루션
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-200">
              <li>
                <button
                  onClick={() => onNavigate('solutions')}
                  className="hover:text-[#8CC63F] transition-colors cursor-pointer text-left"
                >
                  AI &amp; 하이퍼스케일 데이터센터
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('solutions')}
                  className="hover:text-[#8CC63F] transition-colors cursor-pointer text-left"
                >
                  반도체 &amp; 첨단 제조(Fab)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('solutions')}
                  className="hover:text-[#8CC63F] transition-colors cursor-pointer text-left"
                >
                  맞춤형 에너지 계산기 (데모)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('company')}
                  className="hover:text-[#8CC63F] transition-colors cursor-pointer text-left"
                >
                  포춘 100 글로벌 도입 사례
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links: Resources & Legal */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              자료 및 안내
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-200">
              <li>
                <button
                  onClick={() => onNavigate('whitepapers')}
                  className="hover:text-[#8CC63F] transition-colors cursor-pointer text-left"
                >
                  기술 백서 요약 라이브러리
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('sustainability')}
                  className="hover:text-[#8CC63F] transition-colors cursor-pointer text-left"
                >
                  ESG 지속가능성 정리
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenConsultation}
                  className="hover:text-[#8CC63F] transition-colors cursor-pointer text-left"
                >
                  도입 시뮬레이션 문의 (데모)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('company')}
                  className="hover:text-[#8CC63F] transition-colors cursor-pointer text-left"
                >
                  NASA 화성 프로젝트 연혁
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-200 gap-4">
          <p>
            <strong className="text-[#8CC63F]">공식 사이트 아님</strong> · Bloom Energy 공개 자료 기반 비공식 기술 소개 데모 프로젝트
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-slate-200">
            <span>주요 출처: Bloom Energy 제품 데이터시트</span>
            <span>·</span>
            <span>SEC Form 10-K / ESG 보고서</span>
            <span>·</span>
            <span>INL SOEC 실증 자료</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
