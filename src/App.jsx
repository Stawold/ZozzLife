// =====================================================================
//  ZOZZ LIFE — App root
// =====================================================================

import { useState } from 'react';
import { useGameStore } from './store/gameStore';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import ActionsScreen from './screens/ActionsScreen';
import CustomizationScreen from './screens/CustomizationScreen';

export default function App() {
  const { state, dispatchAction, updatePlayer, toggleGodMode } = useGameStore();
  const [screen, setScreen] = useState(() => {
    // If player has a name, go straight to dashboard
    return state.player.name ? 'dashboard' : 'login';
  });

  function handleLogin({ name, seed, god_mode }) {
    updatePlayer({ name, seed, god_mode: god_mode || false });
    setScreen('dashboard');
  }

  function handleDispatch(action) {
    dispatchAction(action);
    // Stay on actions screen; player sees feedback in log on dashboard
  }

  if (screen === 'login') {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (screen === 'actions') {
    return (
      <ActionsScreen
        state={state}
        onDispatch={handleDispatch}
        onBack={() => setScreen('dashboard')}
        onToggleGodMode={toggleGodMode}
      />
    );
  }

  if (screen === 'customize') {
    return (
      <CustomizationScreen
        state={state}
        onBack={() => setScreen('dashboard')}
        onUpdatePlayer={updatePlayer}
      />
    );
  }

  // dashboard (default)
  return (
    <DashboardScreen
      state={state}
      onNavigate={setScreen}
      onDispatch={handleDispatch}
      onToggleGodMode={toggleGodMode}
    />
  );
}
