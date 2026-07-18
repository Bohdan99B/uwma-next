# UWMA

Сайт Української асоціації підприємств у сфері управління відходами, перенесений з
`uwma.com.ua` на Next.js.

## Стек

- Next.js 16, App Router;
- React 19 і TypeScript;
- Tailwind CSS 4;
- ESLint і Prettier.

## Локальна розробка

```bash
npm run dev
```

Основні перевірки:

```bash
npm run format
npm run lint
npm run build
```

## Структура

- `src/app` — маршрути, metadata, robots і sitemap;
- `src/components/layout` — спільні header, навігація та footer;
- `src/components/sections` — секції головної сторінки;
- `src/components/shared` — картки, hero та шаблони архівних/детальних сторінок;
- `src/components/ui` — невеликі UI-примітиви;
- `src/data` — типізований контент і навігація;
- `src/config` — конфігурація сайту;
- `src/lib` — спільні утиліти;
- `src/types` — типи контенту;
- `public` — локальні логотипи, іконки та медіа.
