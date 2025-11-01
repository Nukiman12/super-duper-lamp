import { useState, useEffect } from 'react';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { Capacitor } from '@capacitor/core';

function CapacitorDemo() {
  const [appInfo, setAppInfo] = useState<{ name: string; version: string; build: string } | null>(null);
  const [isNative, setIsNative] = useState(false);

  useEffect(() => {
    // Проверяем, запущено ли приложение на нативной платформе
    setIsNative(Capacitor.isNativePlatform());

    if (Capacitor.isNativePlatform()) {
      // Получаем информацию о приложении
      CapApp.getInfo().then(info => {
        setAppInfo(info);
      });

      // Скрываем splash screen после загрузки
      SplashScreen.hide();

      // Настраиваем status bar
      if (Capacitor.getPlatform() === 'android') {
        StatusBar.setStyle({ style: Style.Dark });
        StatusBar.setBackgroundColor({ color: '#242424' });
      }

      // Обработчик кнопки "назад" на Android
      CapApp.addListener('backButton', ({ canGoBack }) => {
        if (!canGoBack) {
          CapApp.exitApp();
        } else {
          window.history.back();
        }
      });
    }

    return () => {
      if (Capacitor.isNativePlatform()) {
        CapApp.removeAllListeners();
      }
    };
  }, []);

  if (!isNative) {
    return (
      <div style={{ padding: '20px', backgroundColor: '#f0f0f0', borderRadius: '8px', marginTop: '20px' }}>
        <h3>🌐 Веб-режим</h3>
        <p>Приложение запущено в браузере. Capacitor API доступно только на мобильных устройствах.</p>
        <p>Для тестирования нативных функций:</p>
        <ol style={{ textAlign: 'left', display: 'inline-block' }}>
          <li>Соберите проект: <code>npm run cap:sync</code></li>
          <li>Откройте в Android Studio: <code>npm run cap:open:android</code></li>
          <li>Запустите на устройстве или эмуляторе</li>
        </ol>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', backgroundColor: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
      <h3>📱 Нативный режим</h3>
      <p>✅ Приложение запущено на {Capacitor.getPlatform()}</p>
      {appInfo && (
        <div style={{ textAlign: 'left', display: 'inline-block', marginTop: '10px' }}>
          <p><strong>Название:</strong> {appInfo.name}</p>
          <p><strong>Версия:</strong> {appInfo.version}</p>
          <p><strong>Сборка:</strong> {appInfo.build}</p>
        </div>
      )}
    </div>
  );
}

export default CapacitorDemo;



