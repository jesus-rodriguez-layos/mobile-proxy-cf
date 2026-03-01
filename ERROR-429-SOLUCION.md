# 🚨 Error 429: Too Many Requests

## ¿Qué significa?

El error **429 Too Many Requests** puede ocurrir por dos razones:

### 1. Límite de Cloudflare Workers (Raro)

- **Plan gratuito**: 100,000 requests/día
- **Solución**: Espera 24 horas o actualiza a plan de pago

### 2. Google bloquea el proxy (Más común) ⚠️

- Google detecta que las peticiones vienen de un proxy
- Bloquea temporalmente tu IP/Worker
- **Esto es lo más probable**

## ✅ Soluciones

### Solución 1: Usar sitios alternativos (Recomendado)

En lugar de buscar en Google, usa estos sitios que funcionan mejor con proxies:

**Buscadores alternativos:**

- `duckduckgo.com` - Funciona perfecto
- `bing.com` - Generalmente funciona
- `ecosia.org` - Buscador ecológico
- `startpage.com` - Privacidad

**Sitios que funcionan bien:**

- `wikipedia.org` - Siempre funciona
- `github.com` - Funciona bien
- `stackoverflow.com` - Funciona
- `reddit.com` - Funciona
- `twitter.com` - Funciona

### Solución 2: Esperar unos minutos

Si realmente necesitas Google:

1. Espera 5-10 minutos
2. Recarga la página
3. Google desbloqueará tu proxy

### Solución 3: Usar Google directamente (sin proxy)

Temporalmente puedes cargar Google sin proxy:

1. Abre una nueva pestaña
2. Ve a `google.com` directamente
3. Haz tu búsqueda ahí

### Solución 4: Cambiar de buscador en el código

Puedo cambiar el buscador predeterminado de Google a DuckDuckGo:

**Cambio en el código:**

```javascript
// ANTES (Google):
url = 'https://www.google.com/search?q=' + encodeURIComponent(input);

// DESPUÉS (DuckDuckGo):
url = 'https://duckduckgo.com/?q=' + encodeURIComponent(input);
```

## 🔧 Mejoras Implementadas

He actualizado el proxy con:

### ✅ Sistema de Caché

- Las páginas se cachean por 5 minutos
- Reduce peticiones repetidas
- Menos probabilidad de 429

### ✅ Headers Mejorados

- Simula mejor un navegador real
- Menos detección como bot
- Más compatibilidad

### ✅ Mensaje de Error Claro

- Muestra qué sitio causó el error
- Botón para reintentar
- Instrucciones claras

## 📊 Límites del Plan Gratuito

**Cloudflare Workers Free:**

- ✅ 100,000 requests/día
- ✅ 10ms CPU time por request
- ✅ Suficiente para uso personal

**Si llegas al límite:**

- Espera hasta el día siguiente
- O actualiza a plan de pago ($5/mes, 10 millones de requests)

## 🎯 Recomendación

**Para uso diario:**

1. Usa DuckDuckGo en lugar de Google
2. Carga sitios directos (wikipedia, github, etc.)
3. Evita hacer muchas búsquedas seguidas

**Para búsquedas en Google:**

1. Usa Google en una pestaña normal (fuera del visor)
2. O espera unos minutos entre búsquedas en el visor

## 🔄 Próximos Pasos

¿Quieres que cambie el buscador predeterminado a DuckDuckGo?

- Funciona mejor con proxies
- No bloquea peticiones
- Resultados de calidad

---

**¿Necesitas ayuda?** Dime qué sitios quieres cargar y te ayudo a encontrar la mejor solución.
