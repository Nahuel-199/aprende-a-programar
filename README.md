# Aprendé a programar

Plataforma de cursos interactivos para aprender a programar desde cero, en español.
Hoy incluye el curso de **Python** (16 clases, desde instalar todo hasta una introducción a la Programación Orientada a Objetos). JavaScript y TypeScript figuran como "Próximamente".

- Escenas 3D, simuladores y quizzes en cada clase.
- Un editor de Python que corre en el navegador, con ejercicios que se corrigen solos.
- **Se puede usar sin cuenta**: el avance se guarda en el navegador.
- **Con "Guardar mi progreso" (Google)**, el avance se sube a la nube y se sincroniza entre la compu y el celular.

Hecho con **Next.js 16**, **React 19**, **TypeScript** y **Firebase** (Authentication + Firestore).

---

## Cómo está armado

```
src/
├── app/
│   ├── layout.tsx              # fuentes, estilos, metadatos (vista previa de LinkedIn), sesión
│   ├── page.tsx                # portada: elegir lenguaje
│   ├── python/page.tsx         # el curso de Python (las 16 clases)
│   ├── python/[clase]/page.tsx # links para compartir una clase: /python/clase-4
│   ├── privacidad/page.tsx     # qué datos se guardan
│   ├── legacy.css              # estilos del curso
│   └── globals.css             # estilos de la app (sesión, encabezado)
├── components/
│   ├── AuthProvider.tsx        # sesión con Google y sincronización al iniciar
│   ├── AuthButton.tsx          # "Guardar mi progreso" / nombre + "Salir"
│   ├── Home.tsx, LanguageCard.tsx
│   └── PythonCourse.tsx        # monta las clases y arranca el motor del curso
├── lib/
│   ├── firebase.ts             # conexión con Firebase
│   ├── sync.ts                 # une el progreso local con el de la nube y lo mantiene al día
│   ├── languages.ts            # los lenguajes de la portada
│   ├── python-lessons.ts       # lista de clases y actividades (para el % de avance)
│   └── local-progress.ts
└── legacy/python-course.html   # el contenido de las 16 clases
public/
├── python/engine.js            # el motor interactivo del curso (3D, editor, ejercicios)
├── og.png                      # imagen de vista previa (1200×630)
└── favicon.svg
firestore.rules                 # reglas de seguridad de la base de datos
```

**Cómo se guarda el progreso.** El curso guarda todo en `localStorage` (claves `curso-py-*`). Si hay sesión iniciada, `src/lib/sync.ts` detecta cada cambio y, un segundo y medio después, lo sube al documento `users/{uid}` de Firestore. Al iniciar sesión, une lo local con lo de la nube:

- Las actividades completadas **se suman** (si la hiciste en cualquier dispositivo, cuenta).
- La última clase, el código de los ejercicios y los archivos: **gana el dispositivo usado más recientemente**.

Al cerrar sesión se borra el progreso de ese navegador (sigue guardado en la cuenta).

**Las clases.** Las 16 clases (`src/legacy/python-course.html` + `public/python/engine.js`) vienen de la primera versión del curso y se montan tal cual dentro de Next.js. Así funciona todo lo que ya estaba probado (escenas 3D, simuladores, editor). El siguiente paso natural es pasarlas, de a una, a componentes de React.

---

## 1. Probarlo en tu compu

Necesitás **Node.js 24** o más nuevo.

```bash
npm install
npm run dev
```

Abrí http://localhost:3000. Sin configurar Firebase funciona igual, solo con guardado local (el botón de Google no aparece).

---

## 2. Crear el proyecto de Firebase (gratis)

1. Entrá a [console.firebase.google.com](https://console.firebase.google.com) y creá un proyecto (Google Analytics no hace falta).
2. **Registrá una app web**: en la página del proyecto, tocá el ícono `</>`, ponele un nombre y registrala. Te muestra un bloque `firebaseConfig`: dejalo a mano, son los datos del paso 4.
3. **Activá el inicio de sesión con Google**: menú **Authentication → Comenzar → Método de acceso → Google → Habilitar**, elegí el email de soporte y guardá.
4. **Creá la base de datos**: menú **Firestore Database → Crear base de datos**. Elegí una ubicación cercana (por ejemplo, São Paulo) y el **modo de producción**.
5. **Pegá las reglas de seguridad**: en Firestore, pestaña **Reglas**, reemplazá todo por el contenido de `firestore.rules` y tocá **Publicar**. Así cada persona solo puede leer y escribir su propio progreso.

Para probar en tu compu, copiá `.env.example` como `.env.local` y completalo con los datos de `firebaseConfig`.

---

## 3. Publicarlo en Vercel

1. Subí el proyecto a un repositorio de GitHub:

   ```bash
   git init
   git add .
   git commit -m "Aprendé a programar: versión con cuentas"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/aprende-a-programar.git
   git push -u origin main
   ```

2. En [vercel.com](https://vercel.com): **Add New → Project** e importá el repositorio. Vercel detecta Next.js solo.
3. Antes de tocar Deploy, abrí **Environment Variables** y cargá estas variables con los datos de `firebaseConfig`:

   | Variable | Dato de firebaseConfig |
   |---|---|
   | `NEXT_PUBLIC_FIREBASE_API_KEY` | `apiKey` |
   | `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | `authDomain` |
   | `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | `projectId` |
   | `NEXT_PUBLIC_FIREBASE_APP_ID` | `appId` |
   | `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | `storageBucket` (opcional) |
   | `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` (opcional) |
   | `NEXT_PUBLIC_CONTACT_EMAIL` | tu email de contacto, para la página de privacidad |

4. Tocá **Deploy**.
5. **Autorizá tu dominio en Firebase** (si no, el login con Google falla): en Firebase, **Authentication → Configuración → Dominios autorizados → Agregar dominio** y poné el dominio que te dio Vercel, por ejemplo `aprende-a-programar.vercel.app`.

Si cambiás una variable en Vercel después, hacé **Redeploy** para que tome el cambio.

> Estos datos de Firebase no son secretos: viajan al navegador en cualquier app web de Firebase. Lo que protege los datos son las reglas de `firestore.rules`.

---

## 4. Compartir en LinkedIn

La vista previa (título, descripción e imagen `og.png`) se arma sola con el dominio de producción de Vercel. Antes de publicar el post, pegá tu link en el **Post Inspector** de LinkedIn (linkedin.com/post-inspector) para que lea la versión nueva. Hacelo de nuevo cada vez que cambies la imagen o el título.

Si usás un dominio propio, cargá también `NEXT_PUBLIC_SITE_URL=https://tu-dominio.com` en Vercel.

---

## Sumar un lenguaje nuevo

1. Agregalo en `src/lib/languages.ts` (con `available: false` mientras lo preparás).
2. Creá su ruta, por ejemplo `src/app/javascript/page.tsx`.
3. Cuando esté listo, pasá `available` a `true` y completá `href`.
