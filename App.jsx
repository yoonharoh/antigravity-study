import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import CalendarView from './components/CalendarView';
import Assignments from './components/Assignments';
import Subjects from './components/Subjects';
import StatsView from './components/StatsView';
import { User, Lock, Sparkles, UserPlus, LogIn } from 'lucide-react';

export default function App() {
  const { currentUser, login, signup, theme } = useApp();
  
  // 현재 서브탭 관리
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // 로그인 / 회원가입 상태 관리
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [authId, setAuthId] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authUsername, setAuthUsername] = useState('');
  const [authError, setAuthError] = useState('');

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');

    try {
      if (isLoginMode) {
        // 로그인 시도
        login(authId.trim(), authPassword);
      } else {
        // 회원가입 시도
        if (!authUsername.trim()) {
          setAuthError('이름을 입력해 주세요.');
          return;
        }
        signup(authId.trim(), authPassword, authUsername.trim());
        // 가입 완료 후 자동 로그인 편의 제공
        login(authId.trim(), authPassword);
      }
      // 성공 시 입력 폼 초기화
      setAuthId('');
      setAuthPassword('');
      setAuthUsername('');
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const toggleAuthMode = () => {
    setIsLoginMode(!isLoginMode);
    setAuthError('');
    setAuthId('');
    setAuthPassword('');
    setAuthUsername('');
  };

  // 1. 비로그인 상태: 로그인 / 회원가입 화면
  if (!currentUser) {
    return (
      <div style={authStyles.overlay}>
        <div className="glass-panel" style={authStyles.card}>
          <div style={authStyles.header}>
            <div style={authStyles.logoBadge}>
              <Sparkles size={24} color="#ffffff" />
            </div>
            <h2 style={authStyles.title}>
              Assignment<span className="gradient-text" style={{ fontWeight: 800 }}>Hub</span>
            </h2>
            <p style={authStyles.subtitle}>
              {isLoginMode 
                ? '학업 생산성을 극대화하는 대학생 과제 관리 시스템' 
                : '간단히 가입하고 나만의 과제 관리를 시작하세요!'}
            </p>
          </div>

          {authError && (
            <div style={authStyles.errorContainer}>
              <span>⚠️ {authError}</span>
            </div>
          )}

          <form onSubmit={handleAuthSubmit} style={authStyles.form}>
            <div style={authStyles.inputField}>
              <User size={18} style={authStyles.inputIcon} />
              <input
                type="text"
                placeholder="아이디 입력"
                value={authId}
                onChange={(e) => setAuthId(e.target.value)}
                required
              />
            </div>

            <div style={authStyles.inputField}>
              <Lock size={18} style={authStyles.inputIcon} />
              <input
                type="password"
                placeholder="비밀번호 입력"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                required
              />
            </div>

            {!isLoginMode && (
              <div style={authStyles.inputField}>
                <UserPlus size={18} style={authStyles.inputIcon} />
                <input
                  type="text"
                  placeholder="이름(닉네임) 입력"
                  value={authUsername}
                  onChange={(e) => setAuthUsername(e.target.value)}
                  required
                />
              </div>
            )}

            <button type="submit" className="btn-primary" style={authStyles.submitBtn}>
              {isLoginMode ? <LogIn size={18} /> : <UserPlus size={18} />}
              <span>{isLoginMode ? '로그인' : '회원가입 완료'}</span>
            </button>
          </form>

          <div style={authStyles.footer}>
            <button onClick={toggleAuthMode} style={authStyles.toggleBtn}>
              {isLoginMode 
                ? '아직 계정이 없으신가요? 회원가입' 
                : '이미 계정이 있으신가요? 로그인'}
            </button>
          </div>

          <div style={authStyles.onboardingAlert} className="glass-panel">
            <h5 style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--color-primary)' }}>💡 테스트 안내</h5>
            <p style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)', marginTop: '4px', lineHeight: '1.4' }}>
              서버가 필요 없는 100% 로컬 웹앱입니다. 
              원하는 정보로 즉시 회원가입 후 로그인하여 사용하실 수 있으며, 데이터는 브라우저의 저장소(LocalStorage)에 보관됩니다.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 2. 로그인 상태: 대시보드 및 서비스 화면
  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* 대시보드 뷰 */}
          <Dashboard setActiveTab={setActiveTab} />
          {/* 대시보드 하단에 종합 통계를 간략히 연동하여 편의성 증대 */}
          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '24px' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              📊 이번 학기 학습 통계 현황
            </h4>
            <StatsView />
          </div>
        </div>
      )}
      {activeTab === 'calendar' && <CalendarView />}
      {activeTab === 'assignments' && <Assignments />}
      {activeTab === 'subjects' && <Subjects />}
    </Layout>
  );
}

const authStyles = {
  overlay: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    padding: '20px',
    background: 'var(--color-bg-gradient)',
  },
  card: {
    width: '100%',
    maxWidth: '440px',
    padding: '40px 30px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  logoBadge: {
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    background: 'var(--gradient-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(168, 85, 247, 0.4)',
    marginBottom: '16px',
  },
  title: {
    fontSize: '1.8rem',
    fontWeight: 800,
    letterSpacing: '-1px',
  },
  subtitle: {
    fontSize: '0.85rem',
    color: 'var(--color-text-secondary)',
    marginTop: '6px',
    lineHeight: '1.4',
  },
  errorContainer: {
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    color: 'var(--color-danger)',
    padding: '12px',
    borderRadius: '8px',
    fontSize: '0.82rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  inputField: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '16px',
    color: 'var(--color-text-muted)',
    pointerEvents: 'none',
  },
  submitBtn: {
    justifyContent: 'center',
    padding: '13px',
    fontSize: '0.98rem',
    marginTop: '8px',
    boxShadow: '0 4px 15px rgba(168, 85, 247, 0.25)',
  },
  footer: {
    textAlign: 'center',
  },
  toggleBtn: {
    background: 'transparent',
    border: 'none',
    color: 'var(--color-primary)',
    fontSize: '0.85rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'opacity var(--transition-fast)',
    '&:hover': {
      opacity: 0.8
    }
  },
  onboardingAlert: {
    padding: '14px 16px',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid var(--color-border)',
    borderRadius: '10px',
    marginTop: '10px',
  }
};
