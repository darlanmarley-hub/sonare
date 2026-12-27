import type { InstrumentId } from '../music/types';

export type LanguageId = 'pt' | 'en' | 'es' | 'it';

export interface LanguageOption {
  id: LanguageId;
  short: string;
  label: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'pt', short: 'PT', label: 'Português' },
  { id: 'en', short: 'EN', label: 'English' },
  { id: 'es', short: 'ES', label: 'Español' },
  { id: 'it', short: 'IT', label: 'Italiano' },
];

export interface UITranslations {
  tagline: string;
  completedCount: string;
  languageLabel: string;
  instrumentLabel: string;
  printTitle: string;

  // Install cards & modal
  installPrompt: string;
  closeLabel: string;
  androidLabel: string;
  iosLabel: string;
  addToScreen: string;
  installOnAndroid: string;
  installOnIos: string;
  chromeBrowser: string;
  safariBrowser: string;
  gotIt: string;
  androidSteps: [string, string, string, string];
  iosSteps: [string, string, string, string];

  // Home tabs
  tabLessons: string;
  tabStats: string;
  tabFavorites: string;
  tabProfile: string;

  // Folders
  fullLessonTitle: string;
  fullLessonSubtitle: string;
  exercisesWord: string;
  progressLabel: string;
  lessonWord: string;

  // Stats
  statsTitle: string;
  exercisesDone: string;
  overallProgress: string;
  favoritesWord: string;
  totalCompleted: string;
  progressByLesson: string;

  // Favorites
  favoritesTitle: string;
  noFavoritesYet: string;
  noFavoritesHint: string;

  // Profile
  profileTitle: string;
  statusDisconnected: string;
  statusOfflineMode: string;
  statusOnline: string;
  statusOffline: string;
  studentNameLabel: string;
  studentNamePlaceholder: string;
  removePhoto: string;
  selectedInstrument: string;
  savedProgress: string;
  completedAndFavorites: (done: number, favs: number) => string;
  resetProgress: string;
  offlineModeTitle: string;
  offlineModeDesc: string;
  offlineDownloadingBtn: string;
  offlineUpdateBtn: string;
  offlineEnableBtn: string;
  refreshApp: string;
  signOut: string;
  signedOutLocal: string;
  signInAgain: string;
  syncedAccountLabel: string;
  lifetimePlan: string;
  annualPlan: string;
  activeUntil: (dateStr: string) => string;
  activeLifetime: string;
  statusRefunded: string;
  statusInactive: string;
  setNewPasswordTitle: string;
  newPasswordPlaceholder: string;
  saveNewPassword: string;
  signInToSyncTitle: string;
  emailPlaceholder: string;
  passwordPlaceholder: string;
  signInBtn: string;
  createAccountBtn: string;
  forgotPasswordBtn: string;
  dateLocale: string;

  // Sheet view
  practiceShort: string;
  practiceFull: string;
  bpmOn: string;
  bpmOff: string;
  notesLabel: string;
  measurePrompt: string;
  measureLabel: string;
  doneExclamation: string;
  finishLabel: string;
  wrongNoteToast: (expected: string, heard: string) => string;
  practiceActiveHint: string;
  playLabel: string;
  stopLabel: string;
  countInLabel: string;
  prevExercise: string;
  nextExercise: string;
  addToFavorites: string;
  removeFromFavorites: string;
  homeLabel: string;
}

export const TRANSLATIONS: Record<LanguageId, UITranslations> = {
  pt: {
    tagline: 'Sua prática. Sua evolução. Sua música',
    completedCount: 'concluídos',
    languageLabel: 'Idioma',
    instrumentLabel: 'Instrumento',
    printTitle: 'Imprimir ou salvar PDF',

    installPrompt: 'Instale o Sonare na tela inicial do celular:',
    closeLabel: 'Fechar',
    androidLabel: 'Android',
    iosLabel: 'iPhone',
    addToScreen: 'Adicionar à tela',
    installOnAndroid: 'Instalar no Android',
    installOnIos: 'Instalar no iPhone',
    chromeBrowser: 'Navegador Google Chrome',
    safariBrowser: 'Navegador Safari',
    gotIt: 'Entendi',
    androidSteps: [
      'Abra o Sonare no Google Chrome.',
      'Toque nos 3 pontinhos (⋮) no canto superior direito.',
      'Toque em Adicionar à tela inicial ou Instalar aplicativo.',
      'Confirme tocando em Instalar.',
    ],
    iosSteps: [
      'Abra o Sonare no navegador Safari.',
      'Toque no ícone Compartilhar (↑) na barra inferior ou superior.',
      'Role a lista para baixo e toque em Adicionar à Tela de Início.',
      'Toque em Adicionar no canto superior direito.',
    ],

    tabLessons: 'Lições',
    tabStats: 'Estatísticas',
    tabFavorites: 'Favoritos',
    tabProfile: 'Perfil',

    fullLessonTitle: 'Folha Completa da Lição',
    fullLessonSubtitle: 'Todos os exercícios na mesma folha',
    exercisesWord: 'exercícios',
    progressLabel: 'Progresso',
    lessonWord: 'Lição',

    statsTitle: 'Estatísticas de Estudo',
    exercisesDone: 'Exercícios feitos',
    overallProgress: 'Progresso geral',
    favoritesWord: 'Favoritos',
    totalCompleted: 'Concluídos total',
    progressByLesson: 'Progresso por Lição',

    favoritesTitle: 'Favoritos',
    noFavoritesYet: 'Nenhum exercício favoritado ainda.',
    noFavoritesHint:
      'Abra qualquer exercício e toque no coração abaixo da casinha Home para salvar aqui.',

    profileTitle: 'Perfil',
    statusDisconnected: 'Desconectado',
    statusOfflineMode: 'Modo Offline',
    statusOnline: 'Conta online',
    statusOffline: 'Offline',
    studentNameLabel: 'Nome do estudante',
    studentNamePlaceholder: 'Seu nome',
    removePhoto: 'Remover foto',
    selectedInstrument: 'Instrumento selecionado',
    savedProgress: 'Progresso salvo',
    completedAndFavorites: (done, favs) => `${done} concluídos • ${favs} favoritos`,
    resetProgress: 'Zerar progresso',
    offlineModeTitle: 'Modo Offline',
    offlineModeDesc:
      'Baixe as partituras e os sons dos instrumentos para estudar sem internet.',
    offlineDownloadingBtn: 'Baixando para uso offline...',
    offlineUpdateBtn: 'Atualizar arquivos e sons offline',
    offlineEnableBtn: 'Deixar app disponível offline',
    refreshApp: 'Atualizar App',
    signOut: 'Sair da conta',
    signedOutLocal: 'Você saiu da conta local.',
    signInAgain: 'Entrar novamente',
    syncedAccountLabel: 'Conta sincronizada (múltiplos acessos)',
    lifetimePlan: 'Plano Vitalício',
    annualPlan: 'Assinatura Anual',
    activeUntil: (dateStr) => `Ativo até ${dateStr}`,
    activeLifetime: 'Ativo (Vitalício)',
    statusRefunded: 'Reembolsado',
    statusInactive: 'Inativo',
    setNewPasswordTitle: 'Definir nova senha',
    newPasswordPlaceholder: 'Nova senha (mín. 6 caracteres)',
    saveNewPassword: 'Salvar nova senha',
    signInToSyncTitle: 'Entrar para sincronizar na nuvem',
    emailPlaceholder: 'E-mail',
    passwordPlaceholder: 'Senha',
    signInBtn: 'Entrar',
    createAccountBtn: 'Criar conta',
    forgotPasswordBtn: 'Esqueci minha senha',
    dateLocale: 'pt-BR',

    practiceShort: 'Prática',
    practiceFull: 'Prática Real',
    bpmOn: 'BPM',
    bpmOff: 'BPM off',
    notesLabel: 'Notas',
    measurePrompt: 'Toque no compasso',
    measureLabel: 'Compasso',
    doneExclamation: 'Praticado!',
    finishLabel: 'Concluir',
    wrongNoteToast: (expected, heard) => `Nota errada! Esperado: ${expected} • Ouvido: ${heard}`,
    practiceActiveHint:
      'Prática Real ativa: som das notas mutado • análise ao vivo sem gravação.',
    playLabel: 'Tocar',
    stopLabel: 'Parar',
    countInLabel: 'Contando',
    prevExercise: 'Exercício anterior',
    nextExercise: 'Próximo exercício',
    addToFavorites: 'Adicionar aos favoritos',
    removeFromFavorites: 'Remover dos favoritos',
    homeLabel: 'Voltar para lições',
  },

  en: {
    tagline: 'Your practice. Your progress. Your music',
    completedCount: 'completed',
    languageLabel: 'Language',
    instrumentLabel: 'Instrument',
    printTitle: 'Print or save PDF',

    installPrompt: 'Install Sonare on your phone home screen:',
    closeLabel: 'Close',
    androidLabel: 'Android',
    iosLabel: 'iPhone',
    addToScreen: 'Add to home screen',
    installOnAndroid: 'Install on Android',
    installOnIos: 'Install on iPhone',
    chromeBrowser: 'Google Chrome Browser',
    safariBrowser: 'Safari Browser',
    gotIt: 'Got it',
    androidSteps: [
      'Open Sonare in Google Chrome.',
      'Tap the 3 dots (⋮) in the top right corner.',
      'Tap Add to Home screen or Install app.',
      'Confirm by tapping Install.',
    ],
    iosSteps: [
      'Open Sonare in the Safari browser.',
      'Tap the Share icon (↑) in the bottom or top bar.',
      'Scroll down and tap Add to Home Screen.',
      'Tap Add in the top right corner.',
    ],

    tabLessons: 'Lessons',
    tabStats: 'Statistics',
    tabFavorites: 'Favorites',
    tabProfile: 'Profile',

    fullLessonTitle: 'Full Lesson Sheet',
    fullLessonSubtitle: 'All exercises on a single sheet',
    exercisesWord: 'exercises',
    progressLabel: 'Progress',
    lessonWord: 'Lesson',

    statsTitle: 'Study Statistics',
    exercisesDone: 'Exercises done',
    overallProgress: 'Overall progress',
    favoritesWord: 'Favorites',
    totalCompleted: 'Total completed',
    progressByLesson: 'Progress by Lesson',

    favoritesTitle: 'Favorites',
    noFavoritesYet: 'No favorite exercises yet.',
    noFavoritesHint:
      'Open any exercise and tap the heart icon below the Home button to save it here.',

    profileTitle: 'Profile',
    statusDisconnected: 'Signed out',
    statusOfflineMode: 'Offline Mode',
    statusOnline: 'Account online',
    statusOffline: 'Offline',
    studentNameLabel: 'Student name',
    studentNamePlaceholder: 'Your name',
    removePhoto: 'Remove photo',
    selectedInstrument: 'Selected instrument',
    savedProgress: 'Saved progress',
    completedAndFavorites: (done, favs) => `${done} completed • ${favs} favorites`,
    resetProgress: 'Reset progress',
    offlineModeTitle: 'Offline Mode',
    offlineModeDesc:
      'Download sheet music and instrument sounds to practice without internet.',
    offlineDownloadingBtn: 'Downloading for offline use...',
    offlineUpdateBtn: 'Update offline files & sounds',
    offlineEnableBtn: 'Make app available offline',
    refreshApp: 'Refresh App',
    signOut: 'Sign out',
    signedOutLocal: 'You signed out of the local account.',
    signInAgain: 'Sign in again',
    syncedAccountLabel: 'Synced account (multi-device access)',
    lifetimePlan: 'Lifetime Plan',
    annualPlan: 'Annual Subscription',
    activeUntil: (dateStr) => `Active until ${dateStr}`,
    activeLifetime: 'Active (Lifetime)',
    statusRefunded: 'Refunded',
    statusInactive: 'Inactive',
    setNewPasswordTitle: 'Set new password',
    newPasswordPlaceholder: 'New password (min. 6 characters)',
    saveNewPassword: 'Save new password',
    signInToSyncTitle: 'Sign in to sync to the cloud',
    emailPlaceholder: 'Email',
    passwordPlaceholder: 'Password',
    signInBtn: 'Sign in',
    createAccountBtn: 'Create account',
    forgotPasswordBtn: 'Forgot my password',
    dateLocale: 'en-US',

    practiceShort: 'Practice',
    practiceFull: 'Live Practice',
    bpmOn: 'BPM',
    bpmOff: 'BPM off',
    notesLabel: 'Notes',
    measurePrompt: 'Tap a measure',
    measureLabel: 'Measure',
    doneExclamation: 'Practiced!',
    finishLabel: 'Complete',
    wrongNoteToast: (expected, heard) => `Wrong note! Expected: ${expected} • Heard: ${heard}`,
    practiceActiveHint:
      'Live Practice active: note playback muted • live microphone analysis without recording.',
    playLabel: 'Play',
    stopLabel: 'Stop',
    countInLabel: 'Count-in',
    prevExercise: 'Previous exercise',
    nextExercise: 'Next exercise',
    addToFavorites: 'Add to favorites',
    removeFromFavorites: 'Remove from favorites',
    homeLabel: 'Back to lessons',
  },

  es: {
    tagline: 'Tu práctica. Tu evolución. Tu música',
    completedCount: 'completados',
    languageLabel: 'Idioma',
    instrumentLabel: 'Instrumento',
    printTitle: 'Imprimir o guardar PDF',

    installPrompt: 'Instala Sonare en la pantalla de inicio de tu celular:',
    closeLabel: 'Cerrar',
    androidLabel: 'Android',
    iosLabel: 'iPhone',
    addToScreen: 'Añadir a inicio',
    installOnAndroid: 'Instalar en Android',
    installOnIos: 'Instalar en iPhone',
    chromeBrowser: 'Navegador Google Chrome',
    safariBrowser: 'Navegador Safari',
    gotIt: 'Entendido',
    androidSteps: [
      'Abre Sonare en Google Chrome.',
      'Toca los 3 puntos (⋮) en la esquina superior derecha.',
      'Toca Añadir a pantalla de inicio o Instalar aplicación.',
      'Confirma tocando Instalar.',
    ],
    iosSteps: [
      'Abre Sonare en el navegador Safari.',
      'Toca el icono Compartir (↑) en la barra inferior o superior.',
      'Desplázate hacia abajo y toca Añadir a pantalla de inicio.',
      'Toca Añadir en la esquina superior derecha.',
    ],

    tabLessons: 'Lecciones',
    tabStats: 'Estadísticas',
    tabFavorites: 'Favoritos',
    tabProfile: 'Perfil',

    fullLessonTitle: 'Hoja Completa de la Lección',
    fullLessonSubtitle: 'Todos los ejercicios en la misma hoja',
    exercisesWord: 'ejercicios',
    progressLabel: 'Progreso',
    lessonWord: 'Lección',

    statsTitle: 'Estadísticas de Estudio',
    exercisesDone: 'Ejercicios hechos',
    overallProgress: 'Progreso general',
    favoritesWord: 'Favoritos',
    totalCompleted: 'Total completados',
    progressByLesson: 'Progreso por Lección',

    favoritesTitle: 'Favoritos',
    noFavoritesYet: 'Aún no hay ejercicios favoritos.',
    noFavoritesHint:
      'Abre cualquier ejercicio y toca el corazón debajo del botón Inicio para guardarlo aquí.',

    profileTitle: 'Perfil',
    statusDisconnected: 'Desconectado',
    statusOfflineMode: 'Modo Sin Conexión',
    statusOnline: 'Cuenta en línea',
    statusOffline: 'Sin conexión',
    studentNameLabel: 'Nombre del estudiante',
    studentNamePlaceholder: 'Tu nombre',
    removePhoto: 'Eliminar foto',
    selectedInstrument: 'Instrumento seleccionado',
    savedProgress: 'Progreso guardado',
    completedAndFavorites: (done, favs) => `${done} completados • ${favs} favoritos`,
    resetProgress: 'Reiniciar progreso',
    offlineModeTitle: 'Modo Sin Conexión',
    offlineModeDesc:
      'Descarga las partituras y los sonidos de los instrumentos para estudiar sin internet.',
    offlineDownloadingBtn: 'Descargando para uso sin conexión...',
    offlineUpdateBtn: 'Actualizar archivos y sonidos sin conexión',
    offlineEnableBtn: 'Hacer app disponible sin conexión',
    refreshApp: 'Actualizar App',
    signOut: 'Cerrar sesión',
    signedOutLocal: 'Saliste de la cuenta local.',
    signInAgain: 'Entrar de nuevo',
    syncedAccountLabel: 'Cuenta sincronizada (múltiples accesos)',
    lifetimePlan: 'Plan Vitalicio',
    annualPlan: 'Suscripción Anual',
    activeUntil: (dateStr) => `Activo hasta ${dateStr}`,
    activeLifetime: 'Activo (Vitalicio)',
    statusRefunded: 'Reembolsado',
    statusInactive: 'Inactivo',
    setNewPasswordTitle: 'Definir nueva contraseña',
    newPasswordPlaceholder: 'Nueva contraseña (mín. 6 caracteres)',
    saveNewPassword: 'Guardar nueva contraseña',
    signInToSyncTitle: 'Inicia sesión para sincronizar en la nube',
    emailPlaceholder: 'Correo electrónico',
    passwordPlaceholder: 'Contraseña',
    signInBtn: 'Entrar',
    createAccountBtn: 'Crear cuenta',
    forgotPasswordBtn: 'Olvidé mi contraseña',
    dateLocale: 'es-ES',

    practiceShort: 'Práctica',
    practiceFull: 'Práctica Real',
    bpmOn: 'BPM',
    bpmOff: 'BPM off',
    notesLabel: 'Notas',
    measurePrompt: 'Toca el compás',
    measureLabel: 'Compás',
    doneExclamation: '¡Practicado!',
    finishLabel: 'Completar',
    wrongNoteToast: (expected, heard) => `¡Nota incorrecta! Esperado: ${expected} • Oído: ${heard}`,
    practiceActiveHint:
      'Práctica Real activa: sonido de notas silenciado • análisis en vivo sin grabación.',
    playLabel: 'Tocar',
    stopLabel: 'Detener',
    countInLabel: 'Contando',
    prevExercise: 'Ejercicio anterior',
    nextExercise: 'Siguiente ejercicio',
    addToFavorites: 'Añadir a favoritos',
    removeFromFavorites: 'Quitar de favoritos',
    homeLabel: 'Volver a lecciones',
  },

  it: {
    tagline: 'La tua pratica. La tua crescita. La tua musica',
    completedCount: 'completati',
    languageLabel: 'Lingua',
    instrumentLabel: 'Strumento',
    printTitle: 'Stampa o salva PDF',

    installPrompt: 'Installa Sonare sulla schermata Home del telefono:',
    closeLabel: 'Chiudi',
    androidLabel: 'Android',
    iosLabel: 'iPhone',
    addToScreen: 'Aggiungi a Home',
    installOnAndroid: 'Installa su Android',
    installOnIos: 'Installa su iPhone',
    chromeBrowser: 'Browser Google Chrome',
    safariBrowser: 'Browser Safari',
    gotIt: 'Ho capito',
    androidSteps: [
      'Apri Sonare su Google Chrome.',
      'Tocca i 3 puntini (⋮) in alto a destra.',
      'Tocca Aggiungi a schermata Home o Installa app.',
      'Conferma toccando Installa.',
    ],
    iosSteps: [
      'Apri Sonare nel browser Safari.',
      'Tocca l’icona Condividi (↑) nella barra in basso o in alto.',
      'Scorri verso il basso e tocca Aggiungi alla schermata Home.',
      'Tocca Aggiungi in alto a destra.',
    ],

    tabLessons: 'Lezioni',
    tabStats: 'Statistiche',
    tabFavorites: 'Preferiti',
    tabProfile: 'Profilo',

    fullLessonTitle: 'Foglio Completo della Lezione',
    fullLessonSubtitle: 'Tutti gli esercizi sullo stesso foglio',
    exercisesWord: 'esercizi',
    progressLabel: 'Progresso',
    lessonWord: 'Lezione',

    statsTitle: 'Statistiche di Studio',
    exercisesDone: 'Esercizi svolti',
    overallProgress: 'Progresso generale',
    favoritesWord: 'Preferiti',
    totalCompleted: 'Totale completati',
    progressByLesson: 'Progresso per Lezione',

    favoritesTitle: 'Preferiti',
    noFavoritesYet: 'Nessun esercizio preferito ancora.',
    noFavoritesHint:
      'Apri qualsiasi esercizio e tocca il cuore sotto il pulsante Home per salvarlo qui.',

    profileTitle: 'Profilo',
    statusDisconnected: 'Disconnesso',
    statusOfflineMode: 'Modalità Offline',
    statusOnline: 'Account online',
    statusOffline: 'Offline',
    studentNameLabel: 'Nome dello studente',
    studentNamePlaceholder: 'Il tuo nome',
    removePhoto: 'Rimuovi foto',
    selectedInstrument: 'Strumento selezionato',
    savedProgress: 'Progresso salvato',
    completedAndFavorites: (done, favs) => `${done} completati • ${favs} preferiti`,
    resetProgress: 'Azzera progresso',
    offlineModeTitle: 'Modalità Offline',
    offlineModeDesc:
      'Scarica spartiti e suoni degli strumenti per studiare senza internet.',
    offlineDownloadingBtn: 'Download per uso offline...',
    offlineUpdateBtn: 'Aggiorna file e suoni offline',
    offlineEnableBtn: 'Rendi app disponibile offline',
    refreshApp: 'Aggiorna App',
    signOut: 'Esci dall’account',
    signedOutLocal: 'Sei uscito dall’account locale.',
    signInAgain: 'Accedi di nuovo',
    syncedAccountLabel: 'Account sincronizzato (accessi multipli)',
    lifetimePlan: 'Piano a Vita',
    annualPlan: 'Abbonamento Annuale',
    activeUntil: (dateStr) => `Attivo fino al ${dateStr}`,
    activeLifetime: 'Attivo (A vita)',
    statusRefunded: 'Rimborsato',
    statusInactive: 'Inattivo',
    setNewPasswordTitle: 'Imposta nuova password',
    newPasswordPlaceholder: 'Nuova password (min. 6 caratteri)',
    saveNewPassword: 'Salva nuova password',
    signInToSyncTitle: 'Accedi per sincronizzare sul cloud',
    emailPlaceholder: 'Email',
    passwordPlaceholder: 'Password',
    signInBtn: 'Accedi',
    createAccountBtn: 'Crea account',
    forgotPasswordBtn: 'Password dimenticata',
    dateLocale: 'it-IT',

    practiceShort: 'Pratica',
    practiceFull: 'Pratica Reale',
    bpmOn: 'BPM',
    bpmOff: 'BPM off',
    notesLabel: 'Note',
    measurePrompt: 'Tocca la battuta',
    measureLabel: 'Battuta',
    doneExclamation: 'Praticato!',
    finishLabel: 'Completa',
    wrongNoteToast: (expected, heard) => `Nota errata! Attesa: ${expected} • Rilevata: ${heard}`,
    practiceActiveHint:
      'Pratica Reale attiva: audio note disattivato • analisi dal vivo senza registrazione.',
    playLabel: 'Suona',
    stopLabel: 'Ferma',
    countInLabel: 'Conteggio',
    prevExercise: 'Esercizio precedente',
    nextExercise: 'Esercizio successivo',
    addToFavorites: 'Aggiungi ai preferiti',
    removeFromFavorites: 'Rimuovi dai preferiti',
    homeLabel: 'Torna alle lezioni',
  },
};

const INSTRUMENT_NAMES_I18N: Record<LanguageId, Record<InstrumentId, { name: string; short: string; transposition: string }>> = {
  pt: {
    clarinet: { name: 'Clarinete em Sib', short: 'Clarinete (Bb)', transposition: 'Em Sib (soa 2ª Maior abaixo)' },
    alto_sax: { name: 'Saxofone Alto em Mib', short: 'Sax Alto (Eb)', transposition: 'Em Mib (soa 6ª Maior abaixo)' },
    tenor_sax: { name: 'Saxofone Tenor em Sib', short: 'Sax Tenor (Bb)', transposition: 'Em Sib (soa 9ª Maior abaixo)' },
    trumpet: { name: 'Trompete em Sib', short: 'Trompete (Bb)', transposition: 'Em Sib (soa 2ª Maior abaixo)' },
    flute: { name: 'Flauta Transversal em Dó', short: 'Flauta (C)', transposition: 'Em Dó (afinação real)' },
    trombone: { name: 'Trombone em Dó', short: 'Trombone (C)', transposition: 'Em Dó (Clave de Fá)' },
    euphonium: { name: 'Bombardino em Dó', short: 'Bombardino (C)', transposition: 'Em Dó (Clave de Fá)' },
  },
  en: {
    clarinet: { name: 'Clarinet in Bb', short: 'Clarinet (Bb)', transposition: 'In Bb (sounds M2 lower)' },
    alto_sax: { name: 'Alto Saxophone in Eb', short: 'Alto Sax (Eb)', transposition: 'In Eb (sounds M6 lower)' },
    tenor_sax: { name: 'Tenor Saxophone in Bb', short: 'Tenor Sax (Bb)', transposition: 'In Bb (sounds M9 lower)' },
    trumpet: { name: 'Trumpet in Bb', short: 'Trumpet (Bb)', transposition: 'In Bb (sounds M2 lower)' },
    flute: { name: 'Concert Flute in C', short: 'Flute (C)', transposition: 'In C (concert pitch)' },
    trombone: { name: 'Trombone in C', short: 'Trombone (C)', transposition: 'In C (Bass Clef)' },
    euphonium: { name: 'Euphonium in C', short: 'Euphonium (C)', transposition: 'In C (Bass Clef)' },
  },
  es: {
    clarinet: { name: 'Clarinete en Sib', short: 'Clarinete (Bb)', transposition: 'En Sib (suena 2ª Mayor abajo)' },
    alto_sax: { name: 'Saxofón Alto en Mib', short: 'Saxo Alto (Eb)', transposition: 'En Mib (suena 6ª Mayor abajo)' },
    tenor_sax: { name: 'Saxofón Tenor en Sib', short: 'Saxo Tenor (Bb)', transposition: 'En Sib (suena 9ª Mayor abajo)' },
    trumpet: { name: 'Trompeta en Sib', short: 'Trompeta (Bb)', transposition: 'En Sib (suena 2ª Mayor abajo)' },
    flute: { name: 'Flauta Traversa en Do', short: 'Flauta (C)', transposition: 'En Do (afinación real)' },
    trombone: { name: 'Trombón en Do', short: 'Trombón (C)', transposition: 'En Do (Clave de Fa)' },
    euphonium: { name: 'Bombardino en Do', short: 'Bombardino (C)', transposition: 'En Do (Clave de Fa)' },
  },
  it: {
    clarinet: { name: 'Clarinetto in Sib', short: 'Clarinetto (Bb)', transposition: 'In Sib (suona 2ª Magg. sotto)' },
    alto_sax: { name: 'Sax Contralto in Mib', short: 'Sax Alto (Eb)', transposition: 'In Mib (suona 6ª Magg. sotto)' },
    tenor_sax: { name: 'Sax Tenore in Sib', short: 'Sax Tenore (Bb)', transposition: 'In Sib (suona 9ª Magg. sotto)' },
    trumpet: { name: 'Tromba in Sib', short: 'Tromba (Bb)', transposition: 'In Sib (suona 2ª Magg. sotto)' },
    flute: { name: 'Flauto Traverso in Do', short: 'Flauto (C)', transposition: 'In Do (intonazione reale)' },
    trombone: { name: 'Trombone in Do', short: 'Trombone (C)', transposition: 'In Do (Chiave di Basso)' },
    euphonium: { name: 'Eufonio in Do', short: 'Eufonio (C)', transposition: 'In Do (Chiave di Basso)' },
  },
};

export function getInstrumentI18n(
  id: InstrumentId,
  lang: LanguageId
): { name: string; short: string; transposition: string } {
  return INSTRUMENT_NAMES_I18N[lang][id] ?? INSTRUMENT_NAMES_I18N.pt[id];
}

const LESSON_TITLES_I18N: Record<'en' | 'es' | 'it', Record<string, string>> = {
  en: {
    lesson1: 'Whole Notes & Whole Rests',
    lesson2: 'Half Notes & Half Rests',
    lesson3: 'Expanding the Range',
    lesson4: 'Quarter Notes',
    lesson5: 'Quarter Notes & Rests',
    lesson6: 'Key of F Major (1 Flat)',
    lesson7: 'Ties & Dotted Half Notes',
    lesson8: '3/4 Time Signature',
    lesson9: 'Eighth Notes',
    lesson10: 'Eighth Notes in 2/4 & 3/4',
    lesson11: 'Eighth Notes & C Major Scale',
    lesson12: 'Technique Development',
    lesson13: 'Key of G Major (1 Sharp)',
    lesson14: 'Dotted Quarter Notes',
    lesson15: 'Dotted Quarter Notes (4/4, 3/4 & 2/4)',
    lesson16: 'Expression Slurs',
    lesson17: 'Key of Bb Major (2 Flats)',
    lesson18: 'Eighth Rests',
    lesson19: 'Eighth Rests & Accents',
    lesson20: 'Alla Breve (2/2 Cut Time)',
    lesson21: 'Alla Breve: Staccato & Accents',
    lesson22: 'Alla Breve: Patterns & March',
    lesson23: 'Key of D Major (2 Sharps)',
    lesson24: '6/8 Time Rhythms',
    lesson25: '6/8 Time (Part 2)',
    lesson26: 'Sixteenth Notes in 6/8',
    lesson27: 'Technical Review in 6/8',
    lesson28: 'Key of Eb Major & Chromatic Scale',
    lesson29: 'Sixteenth Notes in 2/4',
    lesson30: 'Sixteenth Notes (Part 2)',
    lesson31: 'Sixteenth Notes (Part 3)',
    lesson32: 'Key of A Major',
    lesson33: 'Dotted Eighth + Sixteenth Note',
    lesson34: 'Dotted Eighth + Sixteenth (Part 2)',
    lesson35: 'Additional Rhythms in Alla Breve (2/2)',
    lesson36: 'Technical Review (Eb & A Major)',
    lesson37: 'Key of Ab Major',
    lesson38: 'Syncopation',
    lesson39: 'Syncopation (Part 2)',
    lesson40: 'Key of Db Major',
    lesson41: 'Chromatic Studies',
    lesson42: 'Chromatic Studies (Part 2)',
    lesson43: 'Triplets (3-Note Groupings)',
    lesson44: 'Building Major & Minor Scales',
    majorScalesRef: 'Major Scales Reference (12 Keys)',
    minorScalesRef: 'Common Minor Scales & Chromatic',
    chordStudies: 'Chord Studies (Tonic & Dominant 7th)',
  },
  es: {
    lesson1: 'Redondas y Silencios',
    lesson2: 'Blancas y Silencios de Blanca',
    lesson3: 'Ampliando el Registro',
    lesson4: 'Negras',
    lesson5: 'Negras y Silencios',
    lesson6: 'Tonalidad de Fa Mayor (1 Bemol)',
    lesson7: 'Ligadura y Blanca con Puntillo',
    lesson8: 'Compás 3/4 (Ternario)',
    lesson9: 'Corcheas',
    lesson10: 'Corcheas en 2/4 y 3/4',
    lesson11: 'Corcheas y Escala de Do Mayor',
    lesson12: 'Desarrollo de Técnica',
    lesson13: 'Tonalidad de Sol Mayor (1 Sostenido)',
    lesson14: 'Negras con Puntillo',
    lesson15: 'Negras con Puntillo (4/4, 3/4 y 2/4)',
    lesson16: 'Ligaduras de Expresión (Slurs)',
    lesson17: 'Tonalidad de Sib Mayor (2 Bemoles)',
    lesson18: 'Silencios de Corchea',
    lesson19: 'Silencios de Corchea y Acentos',
    lesson20: 'Alla Breve (Compás 2/2)',
    lesson21: 'Alla Breve: Staccato y Acentos',
    lesson22: 'Alla Breve: Patrones y Marcha',
    lesson23: 'Tonalidad de Re Mayor (2 Sostenidos)',
    lesson24: 'Ritmos en Compás 6/8',
    lesson25: 'Compás 6/8 (Parte 2)',
    lesson26: 'Semicorcheas en 6/8',
    lesson27: 'Revisión Técnica en 6/8',
    lesson28: 'Tonalidad de Mib Mayor y Escala Cromática',
    lesson29: 'Semicorcheas en 2/4',
    lesson30: 'Semicorcheas (Parte 2)',
    lesson31: 'Semicorcheas (Parte 3)',
    lesson32: 'Tonalidad de La Mayor',
    lesson33: 'Corchea con Puntillo + Semicorchea',
    lesson34: 'Corchea con Puntillo + Semicorchea (Parte 2)',
    lesson35: 'Ritmos Adicionales en Alla Breve (2/2)',
    lesson36: 'Revisión Técnica (Mib y La Mayor)',
    lesson37: 'Tonalidad de Lab Mayor',
    lesson38: 'Síncopa',
    lesson39: 'Síncopa (Parte 2)',
    lesson40: 'Tonalidad de Reb Mayor',
    lesson41: 'Estudios Cromáticos',
    lesson42: 'Estudios Cromáticos (Parte 2)',
    lesson43: 'Tresillos',
    lesson44: 'Construcción de Escalas Mayores y Menores',
    majorScalesRef: 'Escalas Mayores de Referencia (12 Tonos)',
    minorScalesRef: 'Escalas Menores Comunes y Cromática',
    chordStudies: 'Estudios de Acordes (Tónica y Dominante 7ª)',
  },
  it: {
    lesson1: 'Semibrevi e Pause',
    lesson2: 'Minime e Pause di Minima',
    lesson3: 'Ampliamento dell’Estensione',
    lesson4: 'Semiminime',
    lesson5: 'Semiminime e Pause',
    lesson6: 'Tonalità di Fa Maggiore (1 Bemolle)',
    lesson7: 'Legatura e Minima col Punto',
    lesson8: 'Tempo 3/4 (Ternario)',
    lesson9: 'Crome',
    lesson10: 'Crome in 2/4 e 3/4',
    lesson11: 'Crome e Scala di Do Maggiore',
    lesson12: 'Sviluppo della Tecnica',
    lesson13: 'Tonalità di Sol Maggiore (1 Diesis)',
    lesson14: 'Semiminime col Punto',
    lesson15: 'Semiminime col Punto (4/4, 3/4 e 2/4)',
    lesson16: 'Legature di Portamento (Slurs)',
    lesson17: 'Tonalità di Sib Maggiore (2 Bemolli)',
    lesson18: 'Pause di Croma',
    lesson19: 'Pause di Croma e Accenti',
    lesson20: 'Alla Breve (Tempo 2/2)',
    lesson21: 'Alla Breve: Staccato e Accenti',
    lesson22: 'Alla Breve: Pattern e Marcia',
    lesson23: 'Tonalità di Re Maggiore (2 Diesis)',
    lesson24: 'Ritmi in Tempo 6/8',
    lesson25: 'Tempo 6/8 (Parte 2)',
    lesson26: 'Semicrome in 6/8',
    lesson27: 'Ripasso Tecnico in 6/8',
    lesson28: 'Tonalità di Mib Maggiore e Scala Cromatica',
    lesson29: 'Semicrome in 2/4',
    lesson30: 'Semicrome (Parte 2)',
    lesson31: 'Semicrome (Parte 3)',
    lesson32: 'Tonalità di La Maggiore',
    lesson33: 'Croma col Punto + Semicroma',
    lesson34: 'Croma col Punto + Semicroma (Parte 2)',
    lesson35: 'Ritmi Aggiuntivi in Alla Breve (2/2)',
    lesson36: 'Ripasso Tecnico (Mib e La Maggiore)',
    lesson37: 'Tonalità di Lab Maggiore',
    lesson38: 'Sincope',
    lesson39: 'Sincope (Parte 2)',
    lesson40: 'Tonalità di Reb Maggiore',
    lesson41: 'Studi Cromatici',
    lesson42: 'Studi Cromatici (Parte 2)',
    lesson43: 'Terzine',
    lesson44: 'Costruzione di Scale Maggiori e Minori',
    majorScalesRef: 'Scale Maggiori di Riferimento (12 Tonalità)',
    minorScalesRef: 'Scale Minori Comuni e Cromatica',
    chordStudies: 'Studi di Accordi (Tonica e Dominante 7ª)',
  },
};

export function translateLessonTitle(
  lessonId: string,
  defaultTitle: string,
  lang: LanguageId
): string {
  if (lang === 'pt') return defaultTitle;
  return LESSON_TITLES_I18N[lang][lessonId] ?? defaultTitle;
}

export function translateStepLabel(label: string, lang: LanguageId): string {
  if (lang === 'pt') return label;
  if (lang === 'en') {
    return label
      .replace(/\(Padrão\)/g, '(Standard)')
      .replace(/Variação/g, 'Variation')
      .replace(/Folha Completa/g, 'Full Sheet')
      .replace(/\(Dó\)/g, '(C)')
      .replace(/\(Sib\)/g, '(Bb)')
      .replace(/\(Fá\)/g, '(F)')
      .replace(/\(Sol\)/g, '(G)')
      .replace(/\(Ré\)/g, '(D)')
      .replace(/\(Mib\)/g, '(Eb)')
      .replace(/\(Lá\)/g, '(A)')
      .replace(/\(Láb\)/g, '(Ab)')
      .replace(/\(Réb\)/g, '(Db)');
  }
  if (lang === 'es') {
    return label
      .replace(/\(Padrão\)/g, '(Estándar)')
      .replace(/Variação/g, 'Variación')
      .replace(/Folha Completa/g, 'Hoja Completa')
      .replace(/\(Dó\)/g, '(Do)')
      .replace(/\(Fá\)/g, '(Fa)')
      .replace(/\(Ré\)/g, '(Re)')
      .replace(/\(Lá\)/g, '(La)')
      .replace(/\(Láb\)/g, '(Lab)')
      .replace(/\(Réb\)/g, '(Reb)');
  }
  return label
    .replace(/\(Padrão\)/g, '(Standard)')
    .replace(/Variação/g, 'Variazione')
    .replace(/Folha Completa/g, 'Foglio Completo')
    .replace(/\(Dó\)/g, '(Do)')
    .replace(/\(Fá\)/g, '(Fa)')
    .replace(/\(Ré\)/g, '(Re)')
    .replace(/\(Lá\)/g, '(La)')
    .replace(/\(Láb\)/g, '(Lab)')
    .replace(/\(Réb\)/g, '(Reb)');
}

/**
 * Translates a Portuguese note annotation (e.g. "Dó4", "Fá#4", "Sib4", "Ré♮4")
 * into the selected language's musical notation:
 * - pt: Dó, Ré, Mi, Fá, Sol, Lá, Si
 * - en: C, D, E, F, G, A, B
 * - es / it: Do, Re, Mi, Fa, Sol, La, Si
 */
export function translateNoteLabel(label: string, lang: LanguageId): string {
  if (lang === 'pt' || !label) return label;
  if (lang === 'en') {
    return label
      .replace(/Sol/g, 'G')
      .replace(/Dó|Do/g, 'C')
      .replace(/Ré|Re/g, 'D')
      .replace(/Mi/g, 'E')
      .replace(/Fá|Fa/g, 'F')
      .replace(/Lá|La/g, 'A')
      .replace(/Si/g, 'B');
  }
  // Spanish and Italian use Do, Re, Mi, Fa, Sol, La, Si without Portuguese accents
  return label
    .replace(/Dó/g, 'Do')
    .replace(/Ré/g, 'Re')
    .replace(/Fá/g, 'Fa')
    .replace(/Lá/g, 'La');
}

export interface AuthTranslations {
  checkingSession: string;
  welcomeTitle: string;
  firstAccessLead: string;
  firstAccessOrMissing: string;
  validateButton: string;
  accessAccountTitle: string;
  accessAccountSubtitle: string;
  emailPlaceholder: string;
  passwordPlaceholder: string;
  showPassword: string;
  hidePassword: string;
  signInButton: string;
  forgotPasswordLink: string;
  alreadyHaveLogin: string;
  validateBoxDesc: string;
  purchaseEmailPlaceholder: string;
  validateEmailButton: string;
  backToLogin: string;
  recoveryTitle: string;
  recoveryDesc: string;
  recoveryEmailPlaceholder: string;
  sendRecoveryEmail: string;
  resetPasswordTitle: string;
  resetPasswordDesc: string;
  newPasswordPlaceholder: string;
  repeatPasswordPlaceholder: string;
  passwordsMismatch: string;
  saveNewPassword: string;
  kickedTitle: string;
  kickedDesc: string;
  reconnectHere: string;
  signOutThisAccount: string;
  refundedTitle: string;
  inactiveTitle: string;
  refundedDesc: string;
  inactiveDesc: string;
  signOutButton: string;
}

export const AUTH_TRANSLATIONS: Record<LanguageId, AuthTranslations> = {
  pt: {
    checkingSession: 'Verificando sessão...',
    welcomeTitle: 'Bem-vindo ao aplicativo web Sonare',
    firstAccessLead: 'Primeiro acesso',
    firstAccessOrMissing: 'ou não encontrou o e-mail?',
    validateButton: 'Valide seu acesso aqui',
    accessAccountTitle: 'Acesse sua conta',
    accessAccountSubtitle: 'Faça login para acessar',
    emailPlaceholder: 'E-mail',
    passwordPlaceholder: 'Senha',
    showPassword: 'Ver senha',
    hidePassword: 'Ocultar senha',
    signInButton: 'Entrar',
    forgotPasswordLink: 'Esqueceu a senha?',
    alreadyHaveLogin: 'Já possui login e senha? Faça login',
    validateBoxDesc:
      'Informe o e-mail usado na compra para receber o link de criação de senha e entrar.',
    purchaseEmailPlaceholder: 'E-mail usado na compra',
    validateEmailButton: 'Validar e-mail de compra',
    backToLogin: 'Voltar para o login',
    recoveryTitle: 'Recuperação de senha',
    recoveryDesc: 'Informe o e-mail da sua conta para receber o link de redefinição.',
    recoveryEmailPlaceholder: 'Digite o e-mail da sua conta',
    sendRecoveryEmail: 'Enviar e-mail de recuperação',
    resetPasswordTitle: 'Redefinir senha',
    resetPasswordDesc: 'Crie sua nova senha para acessar o aplicativo.',
    newPasswordPlaceholder: 'Nova senha (mín. 6 caracteres)',
    repeatPasswordPlaceholder: 'Repita a nova senha',
    passwordsMismatch: 'As senhas não coincidem. Digite a mesma senha nos dois campos.',
    saveNewPassword: 'Salvar nova senha',
    kickedTitle: 'Sessão encerrada neste dispositivo',
    kickedDesc:
      'Você conectou em outro dispositivo. Clique abaixo para reconectar aqui sem precisar digitar seu login e senha novamente.',
    reconnectHere: 'Reconectar neste dispositivo',
    signOutThisAccount: 'Sair desta conta',
    refundedTitle: 'Acesso reembolsado',
    inactiveTitle: 'Assinatura inativa',
    refundedDesc: 'Esta conta teve o acesso encerrado automaticamente após reembolso.',
    inactiveDesc: 'Sua assinatura anual expirou ou foi cancelada.',
    signOutButton: 'Sair da conta',
  },
  en: {
    checkingSession: 'Checking session...',
    welcomeTitle: 'Welcome to the Sonare web app',
    firstAccessLead: 'First access',
    firstAccessOrMissing: 'or couldn’t find the email?',
    validateButton: 'Validate your access here',
    accessAccountTitle: 'Sign in to your account',
    accessAccountSubtitle: 'Log in to continue',
    emailPlaceholder: 'Email',
    passwordPlaceholder: 'Password',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    signInButton: 'Sign in',
    forgotPasswordLink: 'Forgot your password?',
    alreadyHaveLogin: 'Already have a login and password? Sign in',
    validateBoxDesc:
      'Enter the email used for your purchase to receive the password setup link and enter.',
    purchaseEmailPlaceholder: 'Purchase email',
    validateEmailButton: 'Validate purchase email',
    backToLogin: 'Back to login',
    recoveryTitle: 'Password recovery',
    recoveryDesc: 'Enter your account email to receive the password reset link.',
    recoveryEmailPlaceholder: 'Enter your account email',
    sendRecoveryEmail: 'Send recovery email',
    resetPasswordTitle: 'Reset password',
    resetPasswordDesc: 'Create your new password to access the app.',
    newPasswordPlaceholder: 'New password (min. 6 characters)',
    repeatPasswordPlaceholder: 'Repeat new password',
    passwordsMismatch: 'Passwords do not match. Enter the same password in both fields.',
    saveNewPassword: 'Save new password',
    kickedTitle: 'Session ended on this device',
    kickedDesc:
      'You signed in on another device. Click below to reconnect here without re-entering your email and password.',
    reconnectHere: 'Reconnect on this device',
    signOutThisAccount: 'Sign out of this account',
    refundedTitle: 'Access refunded',
    inactiveTitle: 'Inactive subscription',
    refundedDesc: 'This account was automatically deactivated after a refund.',
    inactiveDesc: 'Your annual subscription has expired or was canceled.',
    signOutButton: 'Sign out',
  },
  es: {
    checkingSession: 'Verificando sesión...',
    welcomeTitle: 'Bienvenido a la aplicación web Sonare',
    firstAccessLead: 'Primer acceso',
    firstAccessOrMissing: '¿o no encontraste el correo?',
    validateButton: 'Valida tu acceso aquí',
    accessAccountTitle: 'Accede a tu cuenta',
    accessAccountSubtitle: 'Inicia sesión para entrar',
    emailPlaceholder: 'Correo electrónico',
    passwordPlaceholder: 'Contraseña',
    showPassword: 'Ver contraseña',
    hidePassword: 'Ocultar contraseña',
    signInButton: 'Entrar',
    forgotPasswordLink: '¿Olvidaste tu contraseña?',
    alreadyHaveLogin: '¿Ya tienes usuario y contraseña? Inicia sesión',
    validateBoxDesc:
      'Ingresa el correo usado en la compra para recibir el enlace de creación de contraseña y entrar.',
    purchaseEmailPlaceholder: 'Correo usado en la compra',
    validateEmailButton: 'Validar correo de compra',
    backToLogin: 'Volver al inicio de sesión',
    recoveryTitle: 'Recuperación de contraseña',
    recoveryDesc: 'Ingresa el correo de tu cuenta para recibir el enlace de restablecimiento.',
    recoveryEmailPlaceholder: 'Escribe el correo de tu cuenta',
    sendRecoveryEmail: 'Enviar correo de recuperación',
    resetPasswordTitle: 'Restablecer contraseña',
    resetPasswordDesc: 'Crea tu nueva contraseña para acceder a la aplicación.',
    newPasswordPlaceholder: 'Nueva contraseña (mín. 6 caracteres)',
    repeatPasswordPlaceholder: 'Repite la nueva contraseña',
    passwordsMismatch: 'Las contraseñas no coinciden. Escribe la misma contraseña en ambos campos.',
    saveNewPassword: 'Guardar nueva contraseña',
    kickedTitle: 'Sesión cerrada en este dispositivo',
    kickedDesc:
      'Iniciaste sesión en otro dispositivo. Haz clic abajo para reconectar aquí sin volver a escribir tu correo y contraseña.',
    reconnectHere: 'Reconectar en este dispositivo',
    signOutThisAccount: 'Salir de esta cuenta',
    refundedTitle: 'Acceso reembolsado',
    inactiveTitle: 'Suscripción inactiva',
    refundedDesc: 'Esta cuenta se desactivó automáticamente tras un reembolso.',
    inactiveDesc: 'Tu suscripción anual expiró o fue cancelada.',
    signOutButton: 'Cerrar sesión',
  },
  it: {
    checkingSession: 'Verifica sessione...',
    welcomeTitle: 'Benvenuto nell’app web Sonare',
    firstAccessLead: 'Primo accesso',
    firstAccessOrMissing: 'o non trovi l’email?',
    validateButton: 'Convalida il tuo accesso qui',
    accessAccountTitle: 'Accedi al tuo account',
    accessAccountSubtitle: 'Effettua il login per accedere',
    emailPlaceholder: 'Email',
    passwordPlaceholder: 'Password',
    showPassword: 'Mostra password',
    hidePassword: 'Nascondi password',
    signInButton: 'Accedi',
    forgotPasswordLink: 'Password dimenticata?',
    alreadyHaveLogin: 'Hai già email e password? Accedi',
    validateBoxDesc:
      'Inserisci l’email usata per l’acquisto per ricevere il link di creazione della password ed entrare.',
    purchaseEmailPlaceholder: 'Email usata per l’acquisto',
    validateEmailButton: 'Convalida email di acquisto',
    backToLogin: 'Torna al login',
    recoveryTitle: 'Recupero password',
    recoveryDesc: 'Inserisci l’email del tuo account per ricevere il link di ripristino.',
    recoveryEmailPlaceholder: 'Inserisci l’email del tuo account',
    sendRecoveryEmail: 'Invia email di recupero',
    resetPasswordTitle: 'Reimposta password',
    resetPasswordDesc: 'Crea la tua nuova password per accedere all’app.',
    newPasswordPlaceholder: 'Nuova password (min. 6 caratteri)',
    repeatPasswordPlaceholder: 'Ripeti la nuova password',
    passwordsMismatch: 'Le password non coincidono. Inserisci la stessa password in entrambi i campi.',
    saveNewPassword: 'Salva nuova password',
    kickedTitle: 'Sessione terminata su questo dispositivo',
    kickedDesc:
      'Hai effettuato l’accesso su un altro dispositivo. Clicca qui sotto per riconnetterti senza reinserire email e password.',
    reconnectHere: 'Riconnetti su questo dispositivo',
    signOutThisAccount: 'Esci da questo account',
    refundedTitle: 'Accesso rimborsato',
    inactiveTitle: 'Abbonamento inattivo',
    refundedDesc: 'Questo account è stato disattivato automaticamente dopo il rimborso.',
    inactiveDesc: 'Il tuo abbonamento annuale è scaduto o è stato annullato.',
    signOutButton: 'Esci dall’account',
  },
};
