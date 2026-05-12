import { TaskContextProvider } from './contexts/TaskContext/TaskContextProvider';
import { MessagesContainer } from './components/MessagesContainer';
import { MainRouter } from './components/MainRouter';
import { AuthContextProvider } from './contexts/AuthContext/AuthContextProvider';
import './styles/theme.css';
import './styles/global.css';

export function App() {
    return (
        <AuthContextProvider>
            <TaskContextProvider>
                <MessagesContainer>
                    <MainRouter />
                </MessagesContainer>
            </TaskContextProvider>
        </AuthContextProvider>
    );
}
