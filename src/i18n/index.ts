import es from './locales/es.json'
import en from './locales/en.json'
import ru from './locales/ru.json'

export type Language = 'es' | 'en' | 'ru'
export const languages: Language[] = ['es', 'en', 'ru']
export const dictionaries = { es, en, ru } as const
export type Dictionary = typeof es
