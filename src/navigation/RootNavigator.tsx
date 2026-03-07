import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthStack } from './AuthStack';
import MainTabs from './MainTabs';
import SplashScreen from '../features/auth/screens/SplashScreen';
import { getToken, getUser } from '../storage/secureStorage';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { setSession } from '../features/auth/authSlice';

export default function RootNavigator() {
  const dispatch  = useAppDispatch();
  const token     = useAppSelector((s) => s.auth.token);
  const [bootReady, setBootReady]   = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    let alive = true;
    const bootstrap = async () => {
      try {
        const savedToken = await getToken();
        const savedUser  = await getUser();
        if (alive && savedToken && savedUser) {
          dispatch(setSession({ token: savedToken, user: savedUser }));
        }
      } finally {
        if (alive) setBootReady(true);
      }
    };
    bootstrap();
    return () => { alive = false; };
  }, [dispatch]);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <NavigationContainer>
      {!bootReady || showSplash
        ? <SplashScreen navigation={{ replace: () => {} }} />
        : token
          ? <MainTabs />
          : <AuthStack initialRouteName="Welcome" />
      }
    </NavigationContainer>
  );
}
