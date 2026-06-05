import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HomeLanding from './components/HomeLanding';
import Dashboard from './components/Dashboard';
import MerchantList from './components/MerchantList';
import ReceiptRegister from './components/ReceiptRegister';
import TicketExtract from './components/TicketExtract';
import MerchantSupport from './components/MerchantSupport';
import HelpCenter from './components/HelpCenter';
import UserProfile from './components/UserProfile';
import LoginModal from './components/LoginModal';

import { 
  UserState, 
  Merchant, 
  Receipt, 
  LuckyNumber, 
  initialMerchants, 
  initialReceipts, 
  initialLuckyNumbers, 
  initialWinners 
} from './types';

export default function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<string>('home');
  
  // User Authentication & Session
  const [user, setUser] = useState<UserState>({
    isLoggedIn: false,
    name: 'João Silva',
    email: 'joao.silva@email.com',
    points: 1250,
    ticketsCount: 12,
    scannedCount: 4
  });

  // Login Modal Toggle trigger
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Lists & State persistence for interactive mock
  const [merchants, setMerchants] = useState<Merchant[]>(initialMerchants);
  const [receipts, setReceipts] = useState<Receipt[]>(initialReceipts);
  const [luckyNumbers, setLuckyNumbers] = useState<LuckyNumber[]>(initialLuckyNumbers);

  const handleLoginSuccess = (loggedInUser: UserState) => {
    setUser(loggedInUser);
    setShowLoginModal(false);
    // Switch to home or dashboard on login
    setActiveTab('home');
  };

  const handleLogout = () => {
    setUser({
      isLoggedIn: false,
      name: 'João Silva',
      email: 'joao.silva@email.com',
      points: 1250,
      ticketsCount: 12,
      scannedCount: 4
    });
    setActiveTab('home');
  };

  // Add simulated note dynamically
  const handleAddNewReceipt = (merchantName: string, amount: number) => {
    // 1. Add record to receipts table
    const noteId = `rec-${receipts.length + 1}`;
    const randNoteNum = Math.floor(Math.random() * 9000) + 1000;
    
    const newReceipt: Receipt = {
      id: noteId,
      merchantName: merchantName,
      noteNumber: `Nota #${randNoteNum}`,
      date: 'Hoje, agora',
      amount: amount,
      status: 'Processado',
      category: 'Grocery'
    };
    
    setReceipts([newReceipt, ...receipts]);

    // 2. Generate lucky sweepstakes number
    const sector = Math.floor(Math.random() * 900000) + 100000;
    const ticketFormat = sector.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    
    // NFe formatted string
    const rndNfeReg = Math.floor(Math.random() * 900) + 100;
    const rndNfeMid = Math.floor(Math.random() * 900) + 100;
    const rndNfeEnd = Math.floor(Math.random() * 900) + 100;

    const newTicket: LuckyNumber = {
      id: `lucky-${luckyNumbers.length + 1}`,
      ticketNumber: ticketFormat,
      merchantName: merchantName,
      nfeNumber: `00${rndNfeReg}.${rndNfeMid}.${rndNfeEnd}`,
      issueDate: 'Hoje, agora',
      status: 'VÁLIDO',
      gameStatus: 'VÁLIDO'
    };

    setLuckyNumbers([newTicket, ...luckyNumbers]);

    // 3. Update user points and counters
    setUser(prevUser => ({
      ...prevUser,
      points: prevUser.points + Math.floor(amount * 0.1), // 10% cash back points
      ticketsCount: prevUser.ticketsCount + 1,
      scannedCount: prevUser.scannedCount + 1
    }));
  };

  // Main UI Screen dispatcher
  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'home':
        if (user.isLoggedIn) {
          return (
            <Dashboard 
              user={user} 
              recentReceipts={receipts}
              onScanClick={() => setActiveTab('register')}
              onViewTicketsClick={() => setActiveTab('tickets')}
              onHelpClick={() => setActiveTab('help-center')}
              onLojistaClick={() => setActiveTab('merchant-support')}
            />
          );
        }
        return (
          <HomeLanding 
            onStartClick={() => setShowLoginModal(true)} 
            featuredStores={merchants}
            onStoreClick={(storeId) => {
              setActiveTab('merchant-list');
            }}
            onViewAllStores={() => setActiveTab('merchant-list')}
          />
        );
      
      case 'merchant-list':
        return (
          <MerchantList 
            merchants={merchants} 
            onRegisterClick={() => {
              if (user.isLoggedIn) {
                setActiveTab('register');
              } else {
                setShowLoginModal(true);
              }
            }}
          />
        );
      
      case 'register':
        if (!user.isLoggedIn) {
          setShowLoginModal(true);
          setActiveTab('home');
          return null;
        }
        return (
          <ReceiptRegister 
            onBack={() => setActiveTab('home')}
            onAddReceipt={handleAddNewReceipt}
            recentReceipts={receipts}
          />
        );

      case 'tickets':
        if (!user.isLoggedIn) {
          setShowLoginModal(true);
          setActiveTab('home');
          return null;
        }
        return (
          <TicketExtract 
            luckyNumbers={luckyNumbers}
            onRulesClick={() => setActiveTab('help-center')}
          />
        );

      case 'merchant-support':
        return <MerchantSupport />;

      case 'help-center':
        return <HelpCenter />;

      case 'profile':
        if (!user.isLoggedIn) {
          setShowLoginModal(true);
          setActiveTab('home');
          return null;
        }
        return (
          <UserProfile 
            user={user} 
            onLogout={handleLogout}
            onHelpItemClick={(topicId) => {
              setActiveTab('help-center');
            }}
          />
        );
      
      default:
        return <Dashboard user={user} recentReceipts={receipts} onScanClick={() => setActiveTab('register')} onViewTicketsClick={() => setActiveTab('tickets')} onHelpClick={() => setActiveTab('help-center')} onLojistaClick={() => setActiveTab('merchant-support')} />;
    }
  };

  return (
    <div className="min-h-screen bg-transparent font-sans flex flex-col justify-between pb-16 md:pb-0">
      
      {/* Top Banner, AppBar, Bottom Bar and Drawers */}
      <Navigation 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={user}
        onLogout={handleLogout}
        onLogin={() => setShowLoginModal(true)}
      />

      {/* Primary Canvas Content Viewport */}
      <main className="flex-grow transition-all duration-300">
        {renderActiveScreen()}
      </main>

      {/* Login Dialog overlay */}
      {showLoginModal && (
        <LoginModal 
          onLoginSuccess={handleLoginSuccess}
          onClose={() => setShowLoginModal(false)}
        />
      )}

      {/* Footer of Municipality */}
      <footer className="relative bg-black/50 text-slate-400 text-xs py-12 px-4 md:px-16 border-t border-white/5 backdrop-blur-md">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-8 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <img 
              alt="Brasão de Louveira" 
              className="h-14 w-14 object-contain brightness-0 invert opacity-60" 
              src="https://lh3.googleusercontent.com/aida/AP1WRLte7bzHg6d4iBQ59DX3i8K18ZlCjJhWfXN7_56DDJY1lbvFF7am5gSx8-dicJTkVbVuKAjYPPw7MF6ccAsw7oDO7JEmN-DQ9RgSDdx2t_SbTakAxPR4a0ofBkCHs91AEzlKWZ-t9ElZ_8diATUzyXTRy2Fgkt_emHghMQ0pVKVFxzZXidD1Lusp--tO6Q51yt17kaAyPoan6wkAKHEhN56BVJ_dkeY4_2Xt9kmMSTjYmrAvlP1d-FY2AHY" 
            />
            <div className="space-y-1">
              <p className="font-headline font-bold text-white text-sm">Governo Municipal de Louveira</p>
              <p className="text-slate-350">Secretaria de Desenvolvimento Econômico e Planejamento Tributário</p>
              <p className="text-slate-500">© 2026 Prefeitura de Louveira - Todos os direitos reservados.</p>
            </div>
          </div>

          <div className="md:col-span-4 flex justify-center md:justify-end gap-6 text-slate-400 font-semibold">
            <a href="#politics" className="hover:text-white hover:underline transition-colors">Privacidade</a>
            <a href="#terms" className="hover:text-white hover:underline transition-colors">Regulamento</a>
            <a href="#support" className="hover:text-white hover:underline transition-colors">Suporte</a>
          </div>

        </div>
      </footer>

    </div>
  );
}

