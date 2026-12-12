import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CompareView } from './components/CompareView';
import { DashboardView } from './components/DashboardView';
import { Footer } from './components/Footer';
import { MapView } from './components/MapView';
import { Navbar } from './components/Navbar';
import { QuizView } from './components/QuizView';
import { ReportsView } from './components/ReportsView';
import { TipsView } from './components/TipsView';
import { TRANSLATIONS } from './i18n/translations';
import {
  fetchAirQualityByCoords,
  fetchCityAirQuality,
  getPresetCities,
} from './services/airQualityService';
import type { AlertConfig, CityAirData, Language, PageId } from './types/air';
import { checkAqiThresholdExceeded } from './utils/aqi';

const STORAGE_KEYS = {
  language: 'airaware_lang',
  theme: 'airaware_theme',
  alertConfig: 'airaware_alerts',
};

function readInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.language);
    if (saved === 'en' || saved === 'hi' || saved === 'mr') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function readInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore
  }
  return 'light';
}

function readInitialAlertConfig(): AlertConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.alertConfig);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AlertConfig>;
      return {
        enabled: parsed.enabled ?? true,
        threshold: typeof parsed.threshold === 'number' ? parsed.threshold : 100,
        browserNotifications: parsed.browserNotifications ?? false,
      };
    }
  } catch {
    // ignore
  }
  return { enabled: true, threshold: 100, browserNotifications: false };
}

export default function App() {
  const [presetCities] = useState<CityAirData[]>(() => getPresetCities());
  const [activeCity, setActiveCity] = useState<CityAirData>(() => getPresetCities()[0]);
  const [activePage, setActivePage] = useState<PageId>('home');
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [theme, setTheme] = useState<'light' | 'dark'>(readInitialTheme);
  const [alertConfig, setAlertConfig] = useState<AlertConfig>(readInitialAlertConfig);
  const [isLoading, setIsLoading] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [browserPermission, setBrowserPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() => (typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported'));

  const lastNotifiedRef = useRef<string | null>(null);
  const t = TRANSLATIONS[language];

  // Sync dark class & document language
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEYS.language, language);
    } catch {
      // ignore
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.alertConfig, JSON.stringify(alertConfig));
    } catch {
      // ignore
    }
  }, [alertConfig]);

  // Trigger browser notification when AQI exceeds threshold
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('Notification' in window) ||
      Notification.permission !== 'granted' ||
      !alertConfig.browserNotifications
    ) {
      return;
    }

    const exceeded = checkAqiThresholdExceeded(
      activeCity.aqi,
      alertConfig.threshold,
      alertConfig.enabled
    );
    const sig = `${activeCity.id}-${activeCity.aqi}-${alertConfig.threshold}`;
    if (exceeded && lastNotifiedRef.current !== sig) {
      lastNotifiedRef.current = sig;
      try {
        new Notification(`${t.appName}: ${t.alerts.activeWarningTitle}`, {
          body: `${activeCity.name} AQI is ${activeCity.aqi} (Threshold: ${alertConfig.threshold})`,
        });
      } catch {
        // Ignore environments that block Notification constructor
      }
    }
  }, [activeCity, alertConfig, t]);

  const handleSearchCity = async (query: string) => {
    setIsLoading(true);
    setStatusMessage(null);
    try {
      const result = await fetchCityAirQuality(query);
      setActiveCity(result);
    } catch {
      setStatusMessage(t.search.notFound);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDetectLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setStatusMessage(t.search.locationError);
      return;
    }
    setIsDetecting(true);
    setStatusMessage(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const result = await fetchAirQualityByCoords(
            pos.coords.latitude,
            pos.coords.longitude
          );
          setActiveCity(result);
        } catch {
          setStatusMessage(t.search.locationError);
        } finally {
          setIsDetecting(false);
        }
      },
      () => {
        setStatusMessage(t.search.locationError);
        setIsDetecting(false);
      },
      { timeout: 6000 }
    );
  };

  const handleRequestBrowserNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setBrowserPermission('unsupported');
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      setBrowserPermission(perm);
      if (perm === 'granted') {
        setAlertConfig((prev) => ({ ...prev, browserNotifications: true }));
      }
    } catch {
      // ignore
    }
  };

  const handleSelectCityFromMap = (city: CityAirData) => {
    setActiveCity(city);
    setActivePage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F9F8] text-slate-900 transition-colors duration-150 dark:bg-[#0B1312] dark:text-slate-100">
      <Navbar
        activePage={activePage}
        onNavigate={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        language={language}
        onChangeLanguage={setLanguage}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        t={t}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <DashboardView
                city={activeCity}
                allCities={presetCities}
                isLoading={isLoading}
                statusMessage={statusMessage}
                onSearchCity={handleSearchCity}
                onSelectPresetCity={(c) => {
                  setStatusMessage(null);
                  setActiveCity(c);
                }}
                onDetectLocation={handleDetectLocation}
                isDetecting={isDetecting}
                alertConfig={alertConfig}
                onUpdateAlertConfig={(next) =>
                  setAlertConfig((prev) => ({ ...prev, ...next }))
                }
                onRequestBrowserNotifications={handleRequestBrowserNotifications}
                browserPermission={browserPermission}
                t={t}
                theme={theme}
              />
            )}

            {activePage === 'compare' && (
              <CompareView cities={presetCities} t={t} theme={theme} />
            )}

            {activePage === 'map' && (
              <MapView
                cities={presetCities}
                activeCity={activeCity}
                onSelectDashboardCity={handleSelectCityFromMap}
                t={t}
              />
            )}

            {activePage === 'quiz' && <QuizView key={language} t={t} />}

            {activePage === 'reports' && (
              <ReportsView city={activeCity} t={t} theme={theme} />
            )}

            {activePage === 'tips' && <TipsView t={t} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        t={t}
        onNavigate={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
