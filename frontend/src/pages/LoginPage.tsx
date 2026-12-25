import { useEffect } from 'react';
import { Box, Container, Paper, Typography } from '@mui/material';
import { I18n } from 'aws-amplify/utils';
import { Authenticator, translations } from '@aws-amplify/ui-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/auth';
import '@aws-amplify/ui-react/styles.css';

I18n.putVocabularies(translations);
I18n.setLanguage('ja');

const LoginPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    console.log('🔄 LoginPage: Authentication state changed:', isAuthenticated);
    if (isAuthenticated) {
      console.log('🎯 LoginPage: User is authenticated, redirecting to /');
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
      }}
    >
      <Container maxWidth="sm" className="bistro-login" disableGutters>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 4 },
              bgcolor: 'transparent',
              borderRadius: 3,
              textAlign: 'center',
            }}
          >
            <div className="wine-cover">
              <h1 className="bistro-brand">SF<br />BAR<i>!</i></h1>
            </div>
            <Typography variant="body1" color="text.secondary" sx={{ my: 2, fontSize: 14 }}>
              ログインしてご注文を開始してください
            </Typography>
            
            <Authenticator
              hideSignUp={true}
              formFields={{
                signIn: {
                  username: {
                    label: 'メールアドレス',
                    placeholder: 'メールアドレス',
                  },
                  password: {
                    placeholder: 'パスワード',
                  },
                },
              }}
            />
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default LoginPage;