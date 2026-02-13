
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import SnagList from './components/SnagList';
import Profile from './components/Profile';
import IssueForm from './components/IssueForm';
import Auth from './components/Auth';
import { generateBuildingData } from './services/mockData';
import { Floor, Issue, IssueStatus, User, UserLevel } from './types';

type AppTab = 'dashboard' | 'snaglist' | 'approvals' | 'profile';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<AppTab>('snaglist');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [buildingData, setBuildingData] = useState<Floor[]>([]);
  const [issues, setIssues] = useState<Issue[]>([
    {
      id: 'iss-01',
      title: 'Infiltração teto banho 01',
      description: 'Mancha de umidade visível no forro de gesso. Provável vazamento na prumada do andar superior.',
      location: { floor: 12, unit: '1201', room: 'Banho 01' },
      status: IssueStatus.OPEN,
      createdAt: '12/10/2023',
      createdBy: 'João Silva (Supervisor)',
      assignedTo: 'Mário Encanador',
      photoUrl: 'https://picsum.photos/seed/leak/400/300'
    },
    {
      id: 'iss-02',
      title: 'Pintura descascando na varanda',
      description: 'Falta de aderência da tinta na mureta externa da varanda.',
      location: { floor: 5, unit: '501', room: 'Varanda' },
      status: IssueStatus.RESOLVED,
      createdAt: '10/10/2023',
      createdBy: 'Pedro Alvares (Pintura)',
      assignedTo: 'Carlos Pintor',
      photoUrl: 'https://picsum.photos/seed/paint/400/300'
    },
    {
        id: 'iss-03',
        title: 'Disjuntor desarmando',
        description: 'Circuito de tomadas da cozinha desarmando ao ligar microondas.',
        location: { floor: 20, unit: '2001', room: 'Cozinha' },
        status: IssueStatus.OPEN,
        createdAt: '14/10/2023',
        createdBy: 'Carlos Elétrica',
        assignedTo: 'Roberto Eletricista',
        photoUrl: 'https://picsum.photos/seed/electric/400/300'
      }
  ]);

  useEffect(() => {
    setBuildingData(generateBuildingData());
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    // Direciona para Snag List ao entrar
    setActiveTab('snaglist');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  const handleUpdateIssueStatus = (id: string, newStatus: IssueStatus) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === id) {
        return { 
            ...issue, 
            status: newStatus,
            resolvedAt: newStatus === IssueStatus.RESOLVED ? new Date().toLocaleDateString() : issue.resolvedAt,
            approvedAt: newStatus === IssueStatus.APPROVED ? new Date().toLocaleDateString() : issue.approvedAt
        };
      }
      return issue;
    }));
  };

  const handleCreateIssue = (data: any) => {
    if (!currentUser) return;
    
    let inferredFloor = parseInt(data.unit);
    if (data.unit.length >= 3) {
        inferredFloor = Math.floor(parseInt(data.unit) / 100);
    }

    const newIssue: Issue = {
      id: `iss-${Date.now()}`,
      title: data.title,
      description: data.description,
      location: { floor: inferredFloor, unit: data.unit, room: data.room },
      status: IssueStatus.OPEN,
      createdAt: new Date().toLocaleDateString(),
      createdBy: `${currentUser.name} (${currentUser.role})`,
      assignedTo: data.assignedTo || 'Não definido',
    };
    setIssues([newIssue, ...issues]);
    setIsFormOpen(false);
  };

  if (!isAuthenticated || !currentUser) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Layout 
      user={currentUser}
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      onLogout={handleLogout}
    >
      {activeTab === 'snaglist' && (
        <SnagList 
          user={currentUser}
          issues={issues} 
          onAddIssue={() => setIsFormOpen(true)} 
          onUpdateStatus={handleUpdateIssueStatus}
        />
      )}

      {activeTab === 'dashboard' && <Dashboard floors={buildingData} />}

      {activeTab === 'approvals' && (
        <SnagList 
          user={currentUser}
          issues={issues} 
          onAddIssue={() => {}} 
          onUpdateStatus={handleUpdateIssueStatus}
          filterStatus={IssueStatus.RESOLVED}
        />
      )}

      {activeTab === 'profile' && (
        <Profile user={currentUser} onLogout={handleLogout} />
      )}

      {isFormOpen && (
        <IssueForm 
          onClose={() => setIsFormOpen(false)} 
          onSubmit={handleCreateIssue} 
        />
      )}
    </Layout>
  );
};

export default App;
