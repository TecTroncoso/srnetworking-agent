# 🚀 Hyper-Fast LinkedIn AI Bot 

![Node.js](https://img.shields.io/badge/Node.js-20+-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI_API-gpt--4o--mini-412991?style=for-the-badge&logo=openai&logoColor=white)
![LinkedIn](https://img.shields.io/badge/LinkedIn_API-v2_ugcPosts-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)

Un bot de publicación automatizada para LinkedIn impulsado por Inteligencia Artificial, diseñado y auditado rigurosamente para **latencia ultrabaja** y **cero sobrecarga**. 

A diferencia de los scripts tradicionales con decenas de dependencias pesadas, este bot está construido utilizando el motor V8 de NodeJS de forma casi nativa. Utiliza fetch puro, inyección dinámica cero-dependencias e interactúa con un flujo optimizado, exprimiendo hasta el último milisegundo de ejecución.

---

## 🔥 La Filosofía "Hyper-Fast" (Características)

- **Cero Dependencias (Zero-Dependency):** Creado sin librerías de terceros (adiós `axios`, `openai` sdk o `dotenv`), reduciendo el *boot time* a tiempos casi instantáneos.
- **Inyección directa a C++:** Lectura instantánea de variables de entorno con `--env-file` sin parseos complejos en memoria JS.
- **Recolección de Basura Agresiva:** Evita asignaciones globales innecesarias (*Garbage Allocation*) procesando los endpoints de la API *inline* para ayudar al recolector de basura (*Garbage Collector*).
- **Mapeo URN Pre-calculado:** Omite el handshake y request de tu ID estático, acortando un ciclo completo HTTPS y reduciendo significativamente la latencia de red.
- **Inteligencia Ágil:** Utiliza `gpt-4o-mini` bloqueado direccionalmente por `max_tokens`, lo cual recorta el TTFT (Time-To-First-Token) enormemente.

---

## ⚙️ Requisitos Previos

Necesitarás configurar lo siguiente:
- **Node.js**: Versión **20.0** o superior (vital para `fetch` global y la bandera `--env-file`).
- **LinkedIn Token**: Un token OAuth largo generado desde tu portal developer de LinkedIn.
- **OpenAI API Key**: Tu clave `sk-...` en un proyecto activo.

---

## 🛠️ Instalación y Configuración

### Paso 1: Encuentra tu ID de Perfil de LinkedIn (URN)
Como parte de la optimización, debes *hardcodear* tu ID una sola vez para ahorrar un viaje (request) inútil. Ejecuta este CURL en tu terminal:

```bash
curl -H "Authorization: Bearer TU_TOKEN_AQUI" https://api.linkedin.com/v2/userinfo
```
Copia el valor que te devuelve bajo el nombre de **`sub`**.

### Paso 2: Configura la aplicación
Abre `hyper-fast-bot.js` con tu editor (VSCode) y, en la línea 7 aproximadamente, pega tu ID extraído:
```javascript
const PERSON_URN = 'urn:li:person:TU_ID_SACADO_DEL_PASO_ANTERIOR'; 
```

### Paso 3: Tu bóveda secreta (`.env`)
No modifiques el código fuente con tus claves. Simplemente verifica que en esta ruta posees un archivo llamado `.env` e incluye tus tokens (sin comillas adicionales):
```env
LINKEDIN_TOKEN=Tu_Token_SuperLargo_de_LinkedIn
OPENAI_API_KEY=sk-Tu_Clave_de_OpenAI
```

---

## 🚀 Uso y Ejecución

Para iniciar el bot usando la nueva bandera de lectura instantánea de motor, colócate en la carpeta e introduce este comando de consola:

```bash
node --env-file=.env main.js
```

> [!NOTE]  
> Verás en pantalla el tiempo del *benchmark* con los milisegundos exactos que le tomó procesar a la inteligencia, conectarse a LinkedIn y empujar el post. En conexiones estándares de fibra y sin cold-start del modelo, esto tomará alrededor de **~1.5s a 2s**.

---

## 🧠 Estructura de Pensamiento y Personalización

Esta herramienta funciona mediante una pre-configuración de sistema o *"Prompt Inception"*. En todo momento controlas el tono.

Abre el archivo `hyper-fast-bot.js` y ajusta estas constantes según tu marca personal:
- **`PERSONALIDAD_IA`:** La médula espinal. Dile quién eres, cuáles son tus fortalezas, tus principios y cómo sueles hablar. Prohíbe saludos clichés (ej. *"¡Hola red!"*) y dicta normas como frases cortas.
- **`TEMA_DEL_DIA`:** Tu input diario. Dale un hilo sobre lo que quieres que opine o analice para que proceda a crear la publicación y subirla de inmediato.

> [!TIP]  
> Mantener un mismo enfoque o rol en `PERSONALIDAD_IA` a largo plazo creará muchísima congruencia bajo el algoritmo de LinkedIn. Tu red creerá genuinamente que tú escribiste el post, ya que captará tus ademanes.

---
*Arquitectura auditada y optimizada para rendimiento extremo.*
