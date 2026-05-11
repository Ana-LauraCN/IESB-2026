import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

import { DefaultInput } from '../../components/DefaultInput';
import { useAuthContext } from '../../contexts/AuthContext/useAuthContext';
import { showMessage } from '../../adapters/showMessage';

import styles from './styles.module.css';

export function Login() {
    const navigate = useNavigate();
    const { login } = useAuthContext();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!username.trim()) {
            showMessage.warn('Informe o usuário');
            return;
        }

        if (!password) {
            showMessage.warn('Informe a senha');
            return;
        }

        if (login(username, password)) {
            showMessage.success('Bem-vindo!');
            navigate('/home');
        } else {
            showMessage.error('Usuário ou senha inválidos');
        }
    }

    return (
        <div className={styles.container}>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.header}>
                    <h1>Bem-vindo</h1>
                    <p>Faça login para continuar</p>
                </div>

                <div className={styles.inputs}>
                    <DefaultInput
                        id="login-user"
                        labelText="Usuário"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <DefaultInput
                        id="login-pass"
                        labelText="Senha"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button type="submit" className={styles.primaryButton}>
                    Entrar
                </button>

                <div className={styles.actions}>
                    <button
                        type="button"
                        className={styles.secondaryButton}
                        onClick={() => showMessage.info('Recuperação em breve')}
                    >
                        Esqueci a senha
                    </button>

                    <button
                        type="button"
                        className={styles.secondaryButton}
                        onClick={() => showMessage.info('Cadastro em breve')}
                    >
                        Criar conta
                    </button>
                </div>
            </form>
        </div>
    );
}