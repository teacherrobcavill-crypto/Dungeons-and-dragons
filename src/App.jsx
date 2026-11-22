import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import ErrorBoundary from './components/common/ErrorBoundary';
import LandingPage from './pages/LandingPage';
import CharacterCreator from './pages/CharacterCreator';
import AdventureSelection from './pages/AdventureSelection';
import GameInterface from './pages/GameInterface';
import NotFound from './pages/NotFound';

const DevBestiaryShowcase = import.meta.env.DEV
    ? lazy(() => import('./tactical-diorama/dev/BestiaryShowcase'))
    : null;

const DevSceneInspector = import.meta.env.DEV
    ? lazy(() => import('./tactical-diorama/dev/SceneInspector'))
    : null;

const hasDevFlag = (name) =>
    Boolean(
        import.meta.env.DEV &&
            typeof window !== 'undefined' &&
            new URLSearchParams(window.location.search).get(name) === '1'
    );

const isDevBestiaryMode = () => hasDevFlag('bestiary');
const isDevSceneInspectorMode = () => hasDevFlag('scenes');

const normalizeBasePath = (value) => {
    if (!value || value === '/') return '';
    return value.endsWith('/') ? value.slice(0, -1) : value;
};

const routerBaseName = normalizeBasePath(import.meta.env.VITE_ROUTER_BASENAME || import.meta.env.BASE_URL);

// Component to initialize dark mode based on saved settings
function DarkModeInitializer({ children }) {
    const { state } = useGame();

    useEffect(() => {
        if (state.settings.darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [state.settings.darkMode]);

    return children;
}

function AdventureRoute() {
    const { state } = useGame();
    const hasCharacterBasics = Boolean(state.character.race && state.character.class);

    if (!hasCharacterBasics) {
        return <Navigate to="/create" replace />;
    }

    return <AdventureSelection />;
}

function GameRoute() {
    const { state } = useGame();

    if (!state.gameStarted || !state.adventure) {
        return <Navigate to="/adventure" replace />;
    }

    return <GameInterface />;
}

function App() {
    if (DevSceneInspector && isDevSceneInspectorMode()) {
        return (
            <ErrorBoundary>
                <Suspense
                    fallback={
                        <div className="h-screen w-screen bg-[#06070a] text-amber-200 flex items-center justify-center font-mono text-sm">
                            Loading 3D Scene Inspector…
                        </div>
                    }
                >
                    <DevSceneInspector />
                </Suspense>
            </ErrorBoundary>
        );
    }

    if (DevBestiaryShowcase && isDevBestiaryMode()) {
        return (
            <ErrorBoundary>
                <Suspense
                    fallback={
                        <div className="h-screen w-screen bg-[#06070a] text-amber-200 flex items-center justify-center font-mono text-sm">
                            Loading 3D Monster Bestiary…
                        </div>
                    }
                >
                    <DevBestiaryShowcase />
                </Suspense>
            </ErrorBoundary>
        );
    }

    return (
        <ErrorBoundary>
            <GameProvider>
                <DarkModeInitializer>
                    <Router basename={routerBaseName}>
                        <Routes>
                            <Route path="/" element={<LandingPage />} />
                            <Route path="/create" element={<CharacterCreator />} />
                            <Route path="/adventure" element={<AdventureRoute />} />
                            <Route path="/game" element={<GameRoute />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </Router>
                </DarkModeInitializer>
            </GameProvider>
        </ErrorBoundary>
    );
}

export default App;
