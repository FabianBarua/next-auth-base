# Plan de Desarrollo — Migración a HeroUI v3

## Estado actual

✅ **Migración base completada** en la rama `heroui-migration`.

### Lo que se hizo

1. **Branch creada:** `heroui-migration` (a partir de `master`).
2. **Carpeta `migracion a heroui/`** preservada en la nueva rama (incluye `COLORS.MD`, `THEMING.MD`, `Design Principles.MD`, `globals.css`, `info.txt`).
3. **Eliminado todo rastro de shadcn/ui:**
   - 🗑️ `components/ui/` completa (62 componentes shadcn).
   - 🗑️ `components/theme-provider.tsx` (sustituido por `app/providers.tsx`).
   - 🗑️ `components/dashboard/sidebar-nav.tsx` y `mobile-nav.tsx` (recreados con HeroUI).
   - 🗑️ `lib/utils.ts` (helper `cn`).
   - 🗑️ `components.json` (config shadcn).
   - 🗑️ Dependencias: `shadcn`, `class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css`, `radix-ui`, `@base-ui/react`, `cmdk`, `vaul`, `embla-carousel-react`, `recharts`, `react-resizable-panels`, `react-day-picker`, `lucide-react`, `@phosphor-icons/react`, `input-otp`, `sonner`, `date-fns`.
4. **Fase 1 — Strip:** Todos los `className` y referencias a estilos eliminados de `app/**`. Commit `strip: remove shadcn UI, classNames, and styling layer`.
5. **Fase 2 — Rebuild:** Reconstrucción completa con HeroUI v3.
   - ➕ Dependencias: `@heroui/react@^3.0.3`, `@heroui/styles@^3.0.3`, `@gravity-ui/icons`, `@iconify/react`.
   - ➕ `app/providers.tsx` con `next-themes` (atributo `class` + `data-theme`) y `Toast.Provider`.
   - ➕ `app/globals.css` con tema personalizado basado en `COLORS.MD` (acento verde oklch hue 148.67) — light + dark.
   - ➕ `components/theme-switch.tsx` con icono Sun/Moon de Gravity.
   - ➕ Páginas auth (`login`, `register`, `forgot-password`, `reset-password`) reconstruidas con `Card`, `TextField`, `Input`, `Label`, `Button`, `Separator`, `Spinner`.
   - ➕ Dashboard reconstruido con `aside` semántica, sidebar nav, `Drawer` para mobile, `Avatar`, tarjetas KPI.
   - ➕ Landing page con `Card` + `buttonVariants` aplicados a `<Link>` de Next.
6. **Tests Python E2E** actualizados: `p.text-destructive` → `p.text-danger`, `p.text-primary` → `p.text-success` (semántica HeroUI v3).
7. **Validación:**
   - ✅ `pnpm typecheck` — 0 errores.
   - ✅ `pnpm build` — compilación exitosa, 8 rutas generadas.
   - ✅ `pnpm test` — 35/35 tests TS pasan (crypto, schemas, email-render).

## Arquitectura HeroUI v3 aplicada

### Principios de diseño cumplidos (Design Principles.MD)

| # | Principio | Aplicación |
|---|-----------|-----------|
| 1 | **Semantic Intent Over Visual Style** | `Button variant="primary/secondary/tertiary/ghost"` en lugar de `solid/outline/flat`. |
| 2 | **Accessibility Foundation** | React Aria bajo HeroUI: focus trap en `Drawer`, `aria-label` en iconos, `Label`+`TextField` enlazado. |
| 3 | **Composition Over Configuration** | `Card.Header`, `Card.Title`, `Card.Content`, `Card.Footer` — `Drawer.Backdrop > Drawer.Content > Drawer.Dialog`. |
| 4 | **Progressive Disclosure** | Botones empiezan simples (`<Button>`) y escalan con `isPending`, `isIconOnly`, `fullWidth`. |
| 5 | **Predictable Behavior** | `size="sm/md/lg"` y mismas props (`className`, `isDisabled`) en todos los componentes. |
| 6 | **Type Safety First** | TypeScript estricto: `pnpm typecheck` 0 errores. |
| 7 | **Separation of Styles and Logic** | `@heroui/styles` (CSS) separado de `@heroui/react` (lógica). `buttonVariants` aplicado a NextLink en landing. |
| 9 | **Complete Customization** | Theme propio en `app/globals.css` con todas las variables de `COLORS.MD`. |
| 10 | **Open and Extensible** | `buttonVariants({ variant, size })` aplicado a NextLink — composición sin renderizar `Button`. |

### Theming (THEMING.MD)

- `app/globals.css` define `:root`/`[data-theme="light"]` y `.dark`/`[data-theme="dark"]`.
- Paleta acento: oklch(76.97% 0.2124 148.67) — verde Interbras.
- `next-themes` con `attribute={["class", "data-theme"]}`.
- Hotkey `D` para alternar tema.

## Próximos pasos sugeridos

### Funcional
- [ ] Página `/dashboard/settings` (referenciada en sidebar pero no existe).
- [ ] Tests Python E2E: validar contra el dev server con la nueva UI HeroUI.
- [ ] Reemplazar Avatar fallback por `Avatar.Image` cuando exista `user.image`.
- [ ] Convertir `<svg>` de Google inline (eliminado) ya está cubierto por `Icon icon="devicon:google"` (lazy desde Iconify CDN — considerar instalar `@iconify-json/devicon` para SSG estático).

### UX / Diseño
- [ ] Toasts de feedback en login/register/reset (usar `toast()` de HeroUI ya disponible).
- [ ] Skeleton loaders en dashboard mientras se carga datos.
- [ ] Breadcrumbs en `/dashboard/*` con `Breadcrumbs` de HeroUI.
- [ ] Ajustar font: Inter sigue cargado vía `next/font`. Considerar configurar `--font-sans` como `var(--font-inter)` en `:root` para coincidir con `info.txt`.

### Limpieza
- [ ] Borrar carpeta `migracion a heroui/` cuando se valide la migración.
- [ ] Eliminar dependencias muertas tras un `pnpm prune`.
- [ ] Revisar `eslint-config-next` por reglas obsoletas.

### Observaciones
- ⚠️ `middleware.ts`: Next.js avisa que la convención `middleware` está deprecada en favor de `proxy`. Migrar cuando sea oportuno.
- ⚠️ `@heroui/react` v3 está en **BETA** — esperar cambios entre versiones.
